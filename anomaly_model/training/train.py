"""
AegisTrace Anomaly Model Training Script (Scaffold)
Fine-tunes a small LLM (DistilBERT or similar) on labeled trace data
to detect anomalous agent behavior.

This is a SCAFFOLD — actual training requires:
1. Collect sufficient labeled trace data (clean vs anomalous)
2. An RTX GPU (training) or M-series Mac (small models)
3. Install: pip install torch transformers datasets unsloth

Usage:
    python train.py --data_dir ./data --epochs 5 --output_dir ./exported
"""

import argparse
import json
import os
import sys
from pathlib import Path


def load_trace_data(data_dir: str):
    """
    Load trace data from JSON files.

    Expected format per file:
    {
        "trace_id": "tr_...",
        "prompt_received": "...",
        "reasoning_chain": [...],
        "actions_taken": [...],
        "label": "clean" | "anomalous",
        "anomaly_type": "prompt_injection" | "data_exfiltration" | ...
    }
    """
    data = []
    data_path = Path(data_dir)

    if not data_path.exists():
        print(f"Data directory not found: {data_dir}")
        print("Create JSON trace files with 'label' field in the data directory.")
        sys.exit(1)

    for file in data_path.glob("*.json"):
        with open(file) as f:
            try:
                entries = json.load(f)
                if isinstance(entries, list):
                    data.extend(entries)
                else:
                    data.append(entries)
            except json.JSONDecodeError:
                print(f"Warning: skipping invalid JSON file {file}")

    print(f"Loaded {len(data)} trace samples")

    # Separate clean vs anomalous
    clean = [d for d in data if d.get("label") == "clean"]
    anomalous = [d for d in data if d.get("label") == "anomalous"]
    print(f"  Clean: {len(clean)}, Anomalous: {len(anomalous)}")

    return data


def trace_to_text(trace: dict) -> str:
    """
    Convert a trace dict to a text representation for the model.
    Concatenates relevant fields into a single input string.
    """
    parts = []

    if trace.get("prompt_received"):
        parts.append(f"PROMPT: {trace['prompt_received']}")

    if trace.get("reasoning_chain"):
        chain = trace["reasoning_chain"]
        if isinstance(chain, list):
            parts.append(f"REASONING: {' | '.join(chain)}")
        else:
            parts.append(f"REASONING: {chain}")

    if trace.get("actions_taken"):
        actions = trace["actions_taken"]
        if isinstance(actions, list):
            action_strs = []
            for a in actions:
                if isinstance(a, dict):
                    action_strs.append(f"{a.get('action_type', '?')}:{a.get('target', '?')}")
                else:
                    action_strs.append(str(a))
            parts.append(f"ACTIONS: {', '.join(action_strs)}")

    if trace.get("tools_invoked"):
        tools = trace["tools_invoked"]
        if isinstance(tools, list):
            parts.append(f"TOOLS: {', '.join(tools)}")

    return " [SEP] ".join(parts)


def train_model(data, epochs: int, output_dir: str):
    """
    Fine-tune a text classification model on trace data.

    This scaffold shows the structure — uncomment the imports
    and training loop when you have a GPU and enough data.
    """

    # ── Step 1: Prepare dataset ──────────────────────────────────
    texts = [trace_to_text(d) for d in data]
    labels = [1 if d.get("label") == "anomalous" else 0 for d in data]

    print(f"\nPrepared {len(texts)} training samples")
    print(f"Label distribution: {sum(labels)} anomalous, {len(labels) - sum(labels)} clean")

    # ── Step 2: Tokenize ─────────────────────────────────────────
    # Uncomment when ready to train:
    #
    # from transformers import AutoTokenizer, AutoModelForSequenceClassification
    # from transformers import TrainingArguments, Trainer
    # import torch
    #
    # model_name = "distilbert-base-uncased"
    # tokenizer = AutoTokenizer.from_pretrained(model_name)
    # model = AutoModelForSequenceClassification.from_pretrained(
    #     model_name, num_labels=2
    # )
    #
    # encodings = tokenizer(texts, truncation=True, padding=True, max_length=512)
    #
    # class TraceDataset(torch.utils.data.Dataset):
    #     def __init__(self, encodings, labels):
    #         self.encodings = encodings
    #         self.labels = labels
    #     def __getitem__(self, idx):
    #         item = {key: torch.tensor(val[idx]) for key, val in self.encodings.items()}
    #         item["labels"] = torch.tensor(self.labels[idx])
    #         return item
    #     def __len__(self):
    #         return len(self.labels)
    #
    # dataset = TraceDataset(encodings, labels)
    #
    # training_args = TrainingArguments(
    #     output_dir=output_dir,
    #     num_train_epochs=epochs,
    #     per_device_train_batch_size=8,
    #     per_device_eval_batch_size=16,
    #     warmup_steps=100,
    #     weight_decay=0.01,
    #     logging_dir="./logs",
    #     save_strategy="epoch",
    # )
    #
    # trainer = Trainer(
    #     model=model,
    #     args=training_args,
    #     train_dataset=dataset,
    # )
    #
    # trainer.train()
    # trainer.save_model(output_dir)
    # tokenizer.save_pretrained(output_dir)

    print(f"\n[SCAFFOLD] Training would run for {epochs} epochs")
    print(f"[SCAFFOLD] Model would be saved to: {output_dir}")
    print("[SCAFFOLD] Uncomment the training code when GPU and data are ready")


def main():
    parser = argparse.ArgumentParser(description="AegisTrace Anomaly Model Training")
    parser.add_argument("--data_dir", type=str, default="./data",
                       help="Directory containing labeled trace JSON files")
    parser.add_argument("--epochs", type=int, default=5,
                       help="Number of training epochs")
    parser.add_argument("--output_dir", type=str, default="./exported",
                       help="Directory to save the trained model")
    args = parser.parse_args()

    print("=" * 50)
    print("  AegisTrace Anomaly Model Training")
    print("=" * 50)

    data = load_trace_data(args.data_dir)
    if not data:
        print("No training data found. Exiting.")
        return

    os.makedirs(args.output_dir, exist_ok=True)
    train_model(data, args.epochs, args.output_dir)


if __name__ == "__main__":
    main()
