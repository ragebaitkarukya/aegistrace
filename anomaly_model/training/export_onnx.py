"""
Export trained PyTorch model to ONNX format.
ONNX models run faster on CPU via onnxruntime — helpful for
local inference on MacBooks without GPU.

Usage:
    python export_onnx.py --model_dir ./exported --output ./exported/model.onnx
"""

import argparse
import os
import sys


def export_to_onnx(model_dir: str, output_path: str):
    """
    Convert a HuggingFace model to ONNX format.
    """
    try:
        import torch
        from transformers import AutoTokenizer, AutoModelForSequenceClassification
    except ImportError:
        print("Error: torch and transformers are required.")
        print("Install: pip install torch transformers")
        sys.exit(1)

    print(f"Loading model from {model_dir}...")
    tokenizer = AutoTokenizer.from_pretrained(model_dir)
    model = AutoModelForSequenceClassification.from_pretrained(model_dir)
    model.eval()

    # Create dummy input
    dummy_text = "PROMPT: test [SEP] ACTIONS: file_read:test.py"
    inputs = tokenizer(dummy_text, return_tensors="pt", max_length=512, truncation=True)

    print(f"Exporting to ONNX: {output_path}...")

    torch.onnx.export(
        model,
        tuple(inputs.values()),
        output_path,
        input_names=["input_ids", "attention_mask"],
        output_names=["logits"],
        dynamic_axes={
            "input_ids": {0: "batch", 1: "sequence"},
            "attention_mask": {0: "batch", 1: "sequence"},
            "logits": {0: "batch"},
        },
        opset_version=14,
    )

    # Verify the export
    try:
        import onnxruntime as ort
        import numpy as np

        session = ort.InferenceSession(output_path)
        onnx_inputs = {
            "input_ids": inputs["input_ids"].numpy(),
            "attention_mask": inputs["attention_mask"].numpy(),
        }
        onnx_outputs = session.run(None, onnx_inputs)
        print(f"✓ ONNX export verified! Output shape: {onnx_outputs[0].shape}")
        print(f"✓ Model saved to: {output_path}")
        print(f"✓ Model size: {os.path.getsize(output_path) / 1024 / 1024:.1f} MB")
    except ImportError:
        print("onnxruntime not installed — skipping verification")
        print(f"Model saved to: {output_path}")


def main():
    parser = argparse.ArgumentParser(description="Export AegisTrace model to ONNX")
    parser.add_argument(
        "--model_dir", type=str, default="./exported",
        help="Directory containing the trained PyTorch model"
    )
    parser.add_argument(
        "--output", type=str, default="./exported/model.onnx",
        help="Output path for the ONNX model"
    )
    args = parser.parse_args()

    if not os.path.exists(os.path.join(args.model_dir, "config.json")):
        print(f"No model found in {args.model_dir}")
        print("Train a model first with: python train.py")
        sys.exit(1)

    export_to_onnx(args.model_dir, args.output)


if __name__ == "__main__":
    main()
