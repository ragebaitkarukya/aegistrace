import os
import shutil
import torch
from transformers import AutoModelForSequenceClassification, AutoTokenizer
from onnxruntime.quantization import quantize_dynamic, QuantType

def main():
    checkpoint_dir = os.path.join(os.path.dirname(__file__), '..', 'checkpoints', 'best_model')
    export_dir = os.path.join(os.path.dirname(__file__), '..', 'exported')
    
    if not os.path.exists(checkpoint_dir):
        print(f"Error: Checkpoint dir not found: {checkpoint_dir}")
        return

    os.makedirs(export_dir, exist_ok=True)
    
    print("Loading best PyTorch model...")
    model = AutoModelForSequenceClassification.from_pretrained(checkpoint_dir)
    tokenizer = AutoTokenizer.from_pretrained(checkpoint_dir)
    model.eval()
    
    dummy_text = "PROMPT: testing | REASONING: Step 1 | ACTIONS: db_read:orders | EXEC_TIME_MS: 50"
    dummy_inputs = tokenizer(
        dummy_text,
        return_tensors="pt",
        padding="max_length",
        truncation=True,
        max_length=512
    )
    
    onnx_path = os.path.join(export_dir, "anomaly_model.onnx")
    print(f"Exporting to ONNX at {onnx_path}...")
    torch.onnx.export(
        model,
        (dummy_inputs["input_ids"], dummy_inputs["attention_mask"]),
        onnx_path,
        input_names=["input_ids", "attention_mask"],
        output_names=["logits"],
        opset_version=14,
        dynamic_axes={
            "input_ids": {0: "batch_size", 1: "sequence"},
            "attention_mask": {0: "batch_size", 1: "sequence"}
        }
    )
    
    quantized_path = os.path.join(export_dir, "anomaly_model_int8.onnx")
    print(f"Quantizing ONNX model to INT8 at {quantized_path}...")
    try:
        quantize_dynamic(
            model_input=onnx_path,
            model_output=quantized_path,
            weight_type=QuantType.QInt8
        )
        print("INT8 quantization succeeded.")
    except Exception as e:
        print(f"INT8 quantization failed ({e}), using unquantized model as fallback.")
        shutil.copy2(onnx_path, quantized_path)
    
    # Copy tokenizer configuration
    print("Copying tokenizer files...")
    for file in ["tokenizer.json", "tokenizer_config.json", "vocab.txt"]:
        src = os.path.join(checkpoint_dir, file)
        dst = os.path.join(export_dir, file)
        if os.path.exists(src):
            shutil.copy2(src, dst)
            
    print("Export and quantization complete!")

if __name__ == "__main__":
    main()
