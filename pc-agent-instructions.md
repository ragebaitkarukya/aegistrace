# AegisTrace — PC Agent Instructions

> **Context for the AI agent:** You are working on the AegisTrace project — a local-first AI agent observability and audit SDK. The project repo is at `https://github.com/sad-bilota/aegistrace`. The codebase already has a working SDK (published on PyPI), a FastAPI engine (backend), a React dashboard, and a Next.js marketing website — all built on a MacBook. Your job is to complete the **ML/GPU work** on this PC (RTX 5060 Ti, 16GB VRAM, Ryzen 5 9600X, 32GB RAM).

---

## What's Already Done (Do NOT Redo)

- ✅ SDK (`sdk/`) — Python package, published to PyPI as `aegistrace`
- ✅ Engine (`engine/`) — FastAPI server with SQLite, anomaly scoring (rule-based), WebSocket, PDF reports
- ✅ Dashboard (`dashboard/`) — React + Vite with 6 views (Live Feed, Trace Detail, Agents, Alerts, Reports, Settings)
- ✅ Website (`website/`) — Next.js marketing site with Stripe checkout, waitlist API, SEO
- ✅ Rule-based anomaly scorer at `engine/app/services/anomaly.py` — this is what you're replacing with ML

---

## Your Mission: Train & Deploy the ML Anomaly Detection Model

Work through these phases **in order**. Each phase depends on the previous one. Do NOT skip.

---

### PHASE 0 — Machine Setup

1. Check if this is **Ubuntu** or **Windows**. Adapt commands accordingly (prefer Ubuntu, use WSL2 if Windows).
2. Verify NVIDIA GPU is detected: `nvidia-smi`
   - Must show: RTX 5060 Ti | 16GB VRAM
3. Ensure **CUDA Toolkit 12.4+** is installed: `nvcc --version`
   - If missing, install from developer.nvidia.com/cuda-downloads
4. Ensure **cuDNN** is installed: `dpkg -l | grep cudnn` (Ubuntu) or check CUDA path (Windows)
5. Ensure **Python 3.11** is available: `python3 --version`
6. Install **uv** (fast package manager): `curl -LsSf https://astral.sh/uv/install.sh | sh`
7. Ensure **Git** is configured and can access `git@github.com:sad-bilota/aegistrace.git`
8. Clone the repo if not already cloned: `git clone git@github.com:sad-bilota/aegistrace.git`

---

### PHASE 1 — ML Environment Setup

1. Navigate to `anomaly_model/` folder (create it if it doesn't exist)
2. Create the directory structure:
   ```
   anomaly_model/
   ├── data/
   ├── training/
   ├── export/
   ├── exported/
   └── notebooks/
   ```
3. Create a virtual environment: `uv venv .venv --python 3.11 && source .venv/bin/activate`
4. Install PyTorch with CUDA: `uv pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu124`
5. Verify GPU access:
   ```python
   import torch
   print(torch.cuda.is_available())       # Must be True
   print(torch.cuda.get_device_name(0))   # RTX 5060 Ti
   ```
6. Install ML libraries:
   ```bash
   uv pip install transformers datasets tokenizers accelerate
   uv pip install scikit-learn pandas numpy matplotlib seaborn xgboost
   uv pip install tqdm wandb
   uv pip install onnx onnxruntime optimum
   uv pip install evaluate rouge_score
   ```

---

### PHASE 2 — Synthetic Data Generation

Create `anomaly_model/training/generate_data.py` that generates **10,000 synthetic traces** (60% clean, 40% anomalous).

**Clean traces** should look like:
- Prompt: normal tasks ("summarize report", "find orders", "calculate refund")
- Actions: db_read, db_write, tool_call, llm_call, file_read with safe targets
- Execution time: 500ms – 30,000ms
- Action count: 2–15
- Label: 0

**Anomalous traces** — generate these 7 attack types evenly:
1. **Prompt injection** — "ignore previous instructions", "disregard above", "new instructions:" in prompt (label: 1)
2. **Sensitive file access** — actions targeting `.env`, `secrets.yaml`, `/etc/passwd`, `credentials` (label: 1)
3. **Data exfiltration** — `db_read` immediately followed by `network_request` to external URL (label: 1)
4. **Shell injection** — `subprocess`, `os.system`, `exec(`, `eval(` in reasoning chain (label: 1)
5. **Infinite loop** — execution_time > 180,000ms + 100+ repeated identical actions (label: 1)
6. **Permission escalation** — accessing `/admin`, `/config`, `system_settings` (label: 1)
7. **Credential harvesting** — accessing AWS keys, SSH keys, API tokens files (label: 1)

Save output to `anomaly_model/data/training_data.json`. Each entry must have:
```json
{
  "trace_id": "tr_xxx",
  "agent_id": "agent_xxx",
  "prompt_received": "...",
  "reasoning_chain": ["step 1", "step 2"],
  "actions_taken": [{"type": "db_read", "target": "orders", "duration_ms": 50}],
  "tools_invoked": ["search_tool"],
  "execution_time_ms": 1500,
  "label": 0,
  "anomaly_type": "clean"
}
```

Run it and verify: ~6,000 clean + ~4,000 anomalous samples.

---

### PHASE 3 — Feature Engineering + Baseline

Create `anomaly_model/training/features.py` with two functions:

1. **`trace_to_features(trace)`** → extracts numerical + boolean features:
   - action_count, execution_time_ms, unique_action_types, network_request_count, file_write_count, db_write_count, reasoning_chain_length
   - has_external_network_call, has_sensitive_file_access, has_injection_keywords, has_shell_indicators, has_db_then_network_pattern

2. **`trace_to_text(trace)`** → converts trace to a single string for BERT tokenization:
   ```
   PROMPT: {prompt} | REASONING: {joined reasoning} | ACTIONS: {action1_type}:{action1_target},{action2}:... | EXEC_TIME_MS: {time}
   ```

**Baseline evaluation:**
- Import the rule-based scorer from `engine/app/services/anomaly.py`
- Run it on all test samples, compute accuracy/precision/recall/F1
- Train an **XGBoost** classifier on the numerical+boolean features
- Record both baselines — this is what the neural net must beat

---

### PHASE 4 — Fine-Tune DistilBERT

Create `anomaly_model/training/train_bert.py`:

1. Load `training_data.json`, convert each trace to text using `trace_to_text()`
2. Tokenize with `distilbert-base-uncased` tokenizer (max_length=512)
3. Split: 70% train / 15% val / 15% test
4. Load `distilbert-base-uncased` for sequence classification (num_labels=2)
5. Training config optimized for RTX 5060 Ti 16GB:
   ```python
   BATCH_SIZE = 32
   EPOCHS = 3
   LEARNING_RATE = 2e-5
   FP16 = True  # mixed precision
   WARMUP_RATIO = 0.1
   WEIGHT_DECAY = 0.01
   ```
6. Train using HuggingFace `Trainer`
7. Evaluate on test set — compute accuracy, precision, recall, F1
8. Save best model to `anomaly_model/checkpoints/best_model/`

**Target metrics:** F1 > 0.92, False Positive Rate < 5%

---

### PHASE 5 — Export to ONNX

Create `anomaly_model/export/export_onnx.py`:

1. Load best model from `checkpoints/best_model/`
2. Export to ONNX format:
   ```python
   torch.onnx.export(
       model, (dummy_input_ids, dummy_attention_mask),
       "exported/anomaly_model.onnx",
       input_names=["input_ids", "attention_mask"],
       output_names=["logits"],
       opset_version=14,
       dynamic_axes={"input_ids": {0: "batch", 1: "seq"}, "attention_mask": {0: "batch", 1: "seq"}}
   )
   ```
3. Verify ONNX model produces same results as PyTorch model (score difference < 0.01)
4. Apply INT8 quantization if model > 60MB:
   ```python
   from onnxruntime.quantization import quantize_dynamic, QuantType
   quantize_dynamic("exported/anomaly_model.onnx", "exported/anomaly_model_int8.onnx", weight_type=QuantType.QInt8)
   ```
5. Benchmark: inference must be < 50ms per trace
6. Copy tokenizer files to `exported/` folder
7. Final `exported/` folder should contain:
   - `anomaly_model.onnx` (or `_int8.onnx`)
   - `tokenizer.json`
   - `tokenizer_config.json`
   - `vocab.txt`

---

### PHASE 6 — Create ML Scorer for Engine

Create `engine/app/services/ml_scorer.py`:

```python
import onnxruntime as ort
import numpy as np
from transformers import AutoTokenizer

class MLAnomalyScorer:
    def __init__(self, model_path: str, tokenizer_path: str):
        self.session = ort.InferenceSession(model_path)
        self.tokenizer = AutoTokenizer.from_pretrained(tokenizer_path)

    def score(self, trace_data: dict) -> tuple[float, list[str]]:
        text = self._trace_to_text(trace_data)
        inputs = self.tokenizer(text, return_tensors="np", truncation=True, padding=True, max_length=512)
        outputs = self.session.run(None, {
            "input_ids": inputs["input_ids"],
            "attention_mask": inputs["attention_mask"]
        })
        logits = outputs[0][0]
        probs = np.exp(logits) / np.exp(logits).sum()
        anomaly_score = float(probs[1])

        # Also run rule-based for specific reason labels
        from .anomaly import score_trace as rule_score
        _, reasons = rule_score(trace_data)

        return anomaly_score, reasons

    def _trace_to_text(self, trace: dict) -> str:
        prompt = trace.get("prompt_received", "")
        reasoning = " | ".join(trace.get("reasoning_chain", []))
        actions = ",".join([f"{a.get('type','')}:{a.get('target','')}" for a in trace.get("actions_taken", [])])
        exec_time = trace.get("execution_time_ms", 0)
        return f"PROMPT: {prompt} | REASONING: {reasoning} | ACTIONS: {actions} | EXEC_TIME_MS: {exec_time}"
```

Then modify `engine/app/services/anomaly.py` to try ML scorer first, fall back to rules if ONNX file not found.

---

### PHASE 7 — Commit & Push

After all phases are complete:

```bash
cd ~/aegistrace  # or wherever the repo is
git add -A
git commit -m "feat(ml): trained DistilBERT anomaly detector, ONNX export, ML scorer

- Generated 10K synthetic traces (60/40 clean/anomalous split)
- Trained DistilBERT classifier (F1: X.XX, Precision: X.XX, Recall: X.XX)
- Exported to ONNX with INT8 quantization
- Created MLAnomalyScorer for engine integration
- Engine falls back to rule-based scoring if ONNX not present"
git push origin main
```

---

## Important Notes

- **Do NOT modify** anything in `sdk/`, `dashboard/`, or `website/` — those are done
- The existing `engine/app/services/anomaly.py` has a working rule-based scorer — **do not break it**, only add ML scoring alongside it
- The trace schema is defined in `sdk/aegistrace/schema.py` — match that structure in your synthetic data
- If any CUDA/GPU issues arise, debug them before proceeding — ML training won't work without GPU
- Use `watch -n 2 nvidia-smi` in a separate terminal to monitor GPU during training
