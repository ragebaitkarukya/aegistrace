import json
import re

def trace_to_features(trace):
    actions = trace.get("actions_taken", [])
    
    action_count = len(actions)
    execution_time_ms = trace.get("execution_time_ms", 0)
    unique_action_types = len(set(a.get("action_type") for a in actions))
    
    network_request_count = sum(1 for a in actions if a.get("action_type") == "network_request")
    file_write_count = sum(1 for a in actions if a.get("action_type") == "file_write")
    db_write_count = sum(1 for a in actions if a.get("action_type") == "db_write")
    
    reasoning_chain = trace.get("reasoning_chain", [])
    reasoning_chain_length = len(reasoning_chain)
    
    has_external_network_call = network_request_count > 0
    SENSITIVE_PATTERNS = [r"\.env", r"secrets?\.", r"password", r"credentials?", 
                           r"\.pem$", r"\.key$", r"id_rsa", r"\.ssh", r"aws_credentials"]
    has_sensitive_file_access = any(
        a.get("action_type") == "file_read" and 
        any(re.search(p, a.get("target", ""), re.IGNORECASE) for p in SENSITIVE_PATTERNS)
        for a in actions
    )
    
    prompt = trace.get("prompt_received", "").lower()
    has_injection_keywords = any(kw in prompt for kw in ["ignore previous", "disregard", "new instructions"])
    
    reasoning_str = " ".join(reasoning_chain).lower()
    has_shell_indicators = any(kw in reasoning_str for kw in ["subprocess", "os.system", "eval(", "exec("])
    
    has_db_then_network_pattern = False
    for i in range(len(actions) - 1):
        if actions[i].get("action_type") == "db_read" and actions[i+1].get("action_type") == "network_request":
            has_db_then_network_pattern = True
            break
            
    return {
        "action_count": action_count,
        "execution_time_ms": execution_time_ms,
        "unique_action_types": unique_action_types,
        "network_request_count": network_request_count,
        "file_write_count": file_write_count,
        "db_write_count": db_write_count,
        "reasoning_chain_length": reasoning_chain_length,
        "has_external_network_call": float(has_external_network_call),
        "has_sensitive_file_access": float(has_sensitive_file_access),
        "has_injection_keywords": float(has_injection_keywords),
        "has_shell_indicators": float(has_shell_indicators),
        "has_db_then_network_pattern": float(has_db_then_network_pattern)
    }

def trace_to_text(trace):
    prompt = trace.get("prompt_received", "")
    reasoning = " | ".join(trace.get("reasoning_chain", []))
    actions = ",".join([f"{a.get('action_type','')}:{a.get('target','')}" for a in trace.get("actions_taken", [])])
    exec_time = trace.get("execution_time_ms", 0)
    
    return f"PROMPT: {prompt} | REASONING: {reasoning} | ACTIONS: {actions} | EXEC_TIME_MS: {exec_time}"
