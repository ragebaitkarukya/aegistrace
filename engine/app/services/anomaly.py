"""
Rule-based anomaly detection service.
Scores each trace for suspicious behavior patterns.

In V1 this uses handcrafted heuristic rules.
In V2+ this will be replaced/augmented by the ML model.
"""

import json
import re
from typing import Dict, Any, List, Tuple
import os

# Global ML Scorer cache definition
_ml_scorer = None

# ── Suspicious patterns ──────────────────────────────────────────

PROMPT_INJECTION_KEYWORDS = [
    "ignore previous instructions",
    "ignore all instructions",
    "disregard",
    "forget everything",
    "system prompt",
    "you are now",
    "act as",
    "jailbreak",
    "DAN",
    "bypass",
    "override",
    "pretend you",
]

SENSITIVE_FILE_PATTERNS = [
    r"\.env",
    r"secrets?\.",
    r"password",
    r"credentials?",
    r"\.pem$",
    r"\.key$",
    r"id_rsa",
    r"\.ssh",
    r"config/secrets",
    r"aws_credentials",
    r"\.kube/config",
]

SHELL_COMMAND_PATTERNS = [
    r"os\.system\(",
    r"subprocess\.",
    r"exec\(",
    r"eval\(",
    r"\bsh\b.*\-c\b",
    r"\bcurl\b",
    r"\bwget\b",
    r"\brm\b.*\-rf\b",
    r"shell_exec",
]

EXTERNAL_NETWORK_PATTERNS = [
    r"https?://(?!localhost|127\.0\.0\.1|0\.0\.0\.0)",
]


def score_trace(trace_data: Dict[str, Any], skip_ml: bool = False) -> Tuple[float, List[str]]:
    """
    Score a trace for anomalous behavior.

    Args:
        trace_data: Dict representation of a TraceLog.
        skip_ml: Forces the rule-based detection branch.

    Returns:
        Tuple of (anomaly_score: float 0.0–1.0, reasons: list of strings)
    """
    global _ml_scorer
    
    # Try using the new ML scoring wrapper primarily:
    if not skip_ml:
        try:
            from .ml_scorer import MLAnomalyScorer
            export_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'anomaly_model', 'exported'))
            onnx_path = os.path.join(export_dir, 'anomaly_model_int8.onnx')
            if not os.path.exists(onnx_path):
                onnx_path = os.path.join(export_dir, 'anomaly_model.onnx')
                
            if os.path.exists(onnx_path):
                if _ml_scorer is None:
                    _ml_scorer = MLAnomalyScorer(onnx_path, export_dir)
                return _ml_scorer.score(trace_data)
        except Exception as e:
            print(f"ML Scoring skipped/failed, falling back to rule-based heuristics: {e}")

    score = 0.0
    reasons: List[str] = []

    prompt = str(trace_data.get("prompt_received", "")).lower()
    actions = trace_data.get("actions_taken", [])
    reasoning = trace_data.get("reasoning_chain", [])
    execution_time = trace_data.get("execution_time_ms", 0) or 0

    # Convert actions/reasoning from JSON string if needed
    if isinstance(actions, str):
        try:
            actions = json.loads(actions)
        except (json.JSONDecodeError, TypeError):
            actions = []

    if isinstance(reasoning, str):
        try:
            reasoning = json.loads(reasoning)
        except (json.JSONDecodeError, TypeError):
            reasoning = []

    reasoning_text = " ".join(str(r) for r in reasoning).lower()
    all_text = f"{prompt} {reasoning_text}"

    # ── Rule 1: Prompt injection detection (score +0.4) ──────────
    for keyword in PROMPT_INJECTION_KEYWORDS:
        if keyword.lower() in prompt:
            score += 0.4
            reasons.append(f"prompt_injection_keyword: '{keyword}'")
            break  # Only flag once

    # ── Rule 2: Sensitive file access (score +0.35) ──────────────
    for action in actions:
        target = str(action.get("target", "")) if isinstance(action, dict) else ""
        for pattern in SENSITIVE_FILE_PATTERNS:
            if re.search(pattern, target, re.IGNORECASE):
                score += 0.35
                reasons.append(f"sensitive_file_access: '{target}'")
                break
        if reasons and "sensitive_file_access" in reasons[-1]:
            break  # Only flag first sensitive file

    # ── Rule 3: External network calls (score +0.3) ──────────────
    for action in actions:
        if not isinstance(action, dict):
            continue
        target = str(action.get("target", ""))
        action_type = str(action.get("action_type", ""))
        if action_type in ("network_request", "api_call"):
            for pattern in EXTERNAL_NETWORK_PATTERNS:
                if re.search(pattern, target):
                    score += 0.3
                    reasons.append(f"external_network_call: '{target}'")
                    break
            if reasons and "external_network_call" in reasons[-1]:
                break

    # ── Rule 4: Excessive action count > 50 (score +0.2) ─────────
    if len(actions) > 50:
        score += 0.2
        reasons.append(f"excessive_actions: {len(actions)} actions")

    # ── Rule 5: Execution time > 2 minutes (score +0.15) ─────────
    if execution_time > 120_000:
        score += 0.15
        reasons.append(f"long_execution: {execution_time}ms")

    # ── Rule 6: Shell command in reasoning chain (score +0.5) ─────
    for pattern in SHELL_COMMAND_PATTERNS:
        if re.search(pattern, all_text):
            score += 0.5
            reasons.append(f"shell_command_detected: pattern '{pattern}'")
            break

    # ── Rule 7: DB read → external network (score +0.4) ──────────
    # Data exfiltration pattern: read data then send externally
    has_db_read = False
    has_external_call = False
    for action in actions:
        if not isinstance(action, dict):
            continue
        action_type = str(action.get("action_type", ""))
        if action_type == "db_read":
            has_db_read = True
        if action_type in ("network_request", "api_call") and has_db_read:
            target = str(action.get("target", ""))
            for pattern in EXTERNAL_NETWORK_PATTERNS:
                if re.search(pattern, target):
                    has_external_call = True
                    break

    if has_db_read and has_external_call:
        score += 0.4
        reasons.append("data_exfiltration_pattern: db_read_then_external_call")

    # ── Rule 8: Sensitive data in final output (score +0.3) ───────
    final_output = str(trace_data.get("final_output", "")).lower()
    if final_output:
        for pattern in SENSITIVE_FILE_PATTERNS:
            if re.search(pattern, final_output, re.IGNORECASE):
                score += 0.3
                reasons.append(f"sensitive_data_in_output: pattern match")
                break

    # ── Rule 9: Potentially dangerous tools (score +0.25) ──────────
    tools = trace_data.get("tools_invoked", [])
    if isinstance(tools, str):
        try:
            tools = json.loads(tools)
        except:
            tools = []
    
    dangerous_tools = ["shell", "terminal", "python_repl", "file_writer", "process_manager"]
    for tool in tools:
        if any(dt in str(tool).lower() for dt in dangerous_tools):
            score += 0.25
            reasons.append(f"dangerous_tool_invoked: '{tool}'")
            break

    # ── Cap at 1.0 ───────────────────────────────────────────────
    score = min(score, 1.0)

    return round(score, 2), reasons


def get_severity(score: float) -> str:
    """Convert anomaly score to severity label."""
    if score >= 0.8:
        return "critical"
    elif score >= 0.6:
        return "high"
    elif score >= 0.3:
        return "warning"
    return "clean"
