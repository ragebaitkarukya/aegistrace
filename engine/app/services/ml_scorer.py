import os
import onnxruntime as ort
import numpy as np
from transformers import AutoTokenizer

class MLAnomalyScorer:
    def __init__(self, model_path: str, tokenizer_path: str):
        self.session = ort.InferenceSession(model_path)
        self.tokenizer = AutoTokenizer.from_pretrained(tokenizer_path)

    def score(self, trace_data: dict) -> tuple[float, list[str]]:
        text = self._trace_to_text(trace_data)
        inputs = self.tokenizer(
            text, 
            return_tensors="np", 
            truncation=True, 
            padding=True, 
            max_length=512
        )
        
        outputs = self.session.run(None, {
            "input_ids": inputs["input_ids"],
            "attention_mask": inputs["attention_mask"]
        })
        
        logits = outputs[0][0]
        # Softmax
        probs = np.exp(logits) / np.exp(logits).sum()
        anomaly_score = float(probs[1])

        # We also run rule-based for specific reason labels since the ML model just gives a score
        from .anomaly import score_trace as rule_score
        _, reasons = rule_score(trace_data, skip_ml=True)
        
        # If the ML model is highly confident but rules found nothing, add a generic reason
        if anomaly_score > 0.6 and not reasons:
            reasons.append(f"ml_model_anomaly: score={anomaly_score:.2f}")

        return min(anomaly_score, 1.0), reasons

    def _trace_to_text(self, trace: dict) -> str:
        prompt = trace.get("prompt_received", "")
        reasoning = " | ".join(trace.get("reasoning_chain", []))
        
        actions_list = []
        for a in trace.get("actions_taken", []):
            if isinstance(a, dict):
                actions_list.append(f"{a.get('action_type','')}:{a.get('target','')}")
        actions = ",".join(actions_list)
        
        exec_time = trace.get("execution_time_ms", 0)
        return f"PROMPT: {prompt} | REASONING: {reasoning} | ACTIONS: {actions} | EXEC_TIME_MS: {exec_time}"

