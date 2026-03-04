"""
AegisTrace Anomaly Model Inference Helper
Loads a trained model (PyTorch or ONNX) and scores traces.

This integrates with the Engine's anomaly scoring pipeline.
"""

import os
import json
from typing import Tuple, List, Optional


class AnomalyModelInference:
    """
    Scores traces using the trained ML model.

    Falls back to rule-based scoring if no model is available.

    Usage:
        model = AnomalyModelInference("./exported")
        score, reasons = model.predict(trace_dict)
    """

    def __init__(self, model_dir: str = "./exported"):
        self.model_dir = model_dir
        self._model = None
        self._tokenizer = None
        self._onnx_session = None
        self._loaded = False

        # Try loading the model on init
        self._try_load()

    def _try_load(self):
        """Attempt to load a trained model (ONNX preferred, then PyTorch)."""

        # Try ONNX first (faster inference on CPU)
        onnx_path = os.path.join(self.model_dir, "model.onnx")
        if os.path.exists(onnx_path):
            try:
                import onnxruntime as ort

                self._onnx_session = ort.InferenceSession(onnx_path)
                self._loaded = True
                print(f"[AegisTrace] Loaded ONNX model from {onnx_path}")
                return
            except ImportError:
                print("[AegisTrace] onnxruntime not installed, trying PyTorch")
            except Exception as e:
                print(f"[AegisTrace] Failed to load ONNX model: {e}")

        # Try PyTorch/Transformers
        config_path = os.path.join(self.model_dir, "config.json")
        if os.path.exists(config_path):
            try:
                from transformers import (
                    AutoTokenizer,
                    AutoModelForSequenceClassification,
                )

                self._tokenizer = AutoTokenizer.from_pretrained(self.model_dir)
                self._model = AutoModelForSequenceClassification.from_pretrained(
                    self.model_dir
                )
                self._model.eval()
                self._loaded = True
                print(f"[AegisTrace] Loaded PyTorch model from {self.model_dir}")
                return
            except ImportError:
                print("[AegisTrace] transformers not installed")
            except Exception as e:
                print(f"[AegisTrace] Failed to load PyTorch model: {e}")

        print("[AegisTrace] No trained model found — using rule-based scoring only")

    @property
    def is_loaded(self) -> bool:
        """Whether a trained model was successfully loaded."""
        return self._loaded

    def trace_to_text(self, trace: dict) -> str:
        """Convert trace dict to model input text."""
        parts = []
        if trace.get("prompt_received"):
            parts.append(f"PROMPT: {trace['prompt_received']}")
        if trace.get("reasoning_chain"):
            chain = trace["reasoning_chain"]
            if isinstance(chain, list):
                parts.append(f"REASONING: {' | '.join(str(r) for r in chain)}")
        if trace.get("actions_taken"):
            actions = trace["actions_taken"]
            if isinstance(actions, list):
                strs = []
                for a in actions:
                    if isinstance(a, dict):
                        strs.append(f"{a.get('action_type', '?')}:{a.get('target', '?')}")
                strs_text = ", ".join(strs)
                parts.append(f"ACTIONS: {strs_text}")
        return " [SEP] ".join(parts)

    def predict(self, trace: dict) -> Tuple[float, List[str]]:
        """
        Score a trace for anomalous behavior.

        Returns:
            Tuple of (score: float 0.0–1.0, reasons: list of strings)
        """
        if not self._loaded:
            return 0.0, []

        text = self.trace_to_text(trace)

        try:
            if self._onnx_session:
                return self._predict_onnx(text)
            elif self._model and self._tokenizer:
                return self._predict_pytorch(text)
        except Exception as e:
            print(f"[AegisTrace] Prediction error: {e}")

        return 0.0, []

    def _predict_pytorch(self, text: str) -> Tuple[float, List[str]]:
        """Run inference using PyTorch model."""
        import torch

        inputs = self._tokenizer(
            text, return_tensors="pt", truncation=True, max_length=512
        )
        with torch.no_grad():
            outputs = self._model(**inputs)
            probs = torch.softmax(outputs.logits, dim=1)
            anomaly_prob = probs[0][1].item()  # index 1 = anomalous

        reasons = []
        if anomaly_prob > 0.5:
            reasons.append(f"ml_model_prediction: {anomaly_prob:.2f}")

        return round(anomaly_prob, 4), reasons

    def _predict_onnx(self, text: str) -> Tuple[float, List[str]]:
        """Run inference using ONNX Runtime (faster on CPU)."""
        from transformers import AutoTokenizer
        import numpy as np

        if not self._tokenizer:
            self._tokenizer = AutoTokenizer.from_pretrained(self.model_dir)

        inputs = self._tokenizer(
            text, return_tensors="np", truncation=True, max_length=512
        )

        input_feed = {
            "input_ids": inputs["input_ids"],
            "attention_mask": inputs["attention_mask"],
        }

        outputs = self._onnx_session.run(None, input_feed)
        logits = outputs[0][0]

        # Softmax
        exp_logits = np.exp(logits - np.max(logits))
        probs = exp_logits / exp_logits.sum()
        anomaly_prob = float(probs[1])

        reasons = []
        if anomaly_prob > 0.5:
            reasons.append(f"ml_model_prediction: {anomaly_prob:.2f}")

        return round(anomaly_prob, 4), reasons
