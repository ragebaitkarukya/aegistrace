import json
import os
import torch
import numpy as np
import time
import subprocess

from transformers import AutoTokenizer, AutoModelForSequenceClassification, Trainer, TrainingArguments, TrainerCallback
from datasets import Dataset, DatasetDict
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_recall_fscore_support

from features import trace_to_text

class GPUMonitorCallback(TrainerCallback):
    """Checks GPU temp between training steps. Pauses if too hot."""
    def on_epoch_end(self, args, state, control, **kwargs):
        try:
            result = subprocess.run(
                ["nvidia-smi", "--query-gpu=temperature.gpu", "--format=csv,noheader"],
                capture_output=True, text=True
            )
            temp = int(result.stdout.strip())
            print(f"\n🌡️ GPU Temperature: {temp}°C")
            
            if temp > 75:
                print("⚠️ GPU too hot! Cooling down for 60 seconds...")
                time.sleep(60)
            elif temp > 70:
                print("⚠️ GPU warm. Cooling down for 30 seconds...")
                time.sleep(30)
            else:
                print("✅ GPU temperature OK")
                time.sleep(10)
        except Exception:
            time.sleep(10)

def compute_metrics(pred):
    labels = pred.label_ids
    preds = pred.predictions.argmax(-1)
    precision, recall, f1, _ = precision_recall_fscore_support(labels, preds, average='binary', zero_division=0)
    acc = accuracy_score(labels, preds)
    return {
        'accuracy': acc,
        'f1': f1,
        'precision': precision,
        'recall': recall
    }

def main():
    data_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'training_data.json')
    if not os.path.exists(data_path):
        print(f"Dataset not found at: {data_path}")
        return

    with open(data_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    print(f"Loaded {len(data)} synthetic traces.")
    texts = [trace_to_text(trace) for trace in data]
    labels = [trace["label"] for trace in data]

    # Split: 70% train, 15% val, 15% test
    train_texts, temp_texts, train_labels, temp_labels = train_test_split(texts, labels, test_size=0.3, random_state=42, stratify=labels)
    val_texts, test_texts, val_labels, test_labels = train_test_split(temp_texts, temp_labels, test_size=0.5, random_state=42, stratify=temp_labels)

    raw_datasets = DatasetDict({
        'train': Dataset.from_dict({'text': train_texts, 'label': train_labels}),
        'validation': Dataset.from_dict({'text': val_texts, 'label': val_labels}),
        'test': Dataset.from_dict({'text': test_texts, 'label': test_labels})
    })

    model_name = "distilbert-base-uncased"
    print(f"Loading '{model_name}' tokenizer...")
    tokenizer = AutoTokenizer.from_pretrained(model_name)

    def tokenize_function(examples):
        return tokenizer(examples['text'], padding='max_length', truncation=True, max_length=512)

    print("Tokenizing datasets...")
    tokenized_datasets = raw_datasets.map(tokenize_function, batched=True)
    tokenized_datasets = tokenized_datasets.remove_columns(["text"])
    tokenized_datasets.set_format("torch")

    # Only load the model when going to train (saving VRAM/memory dynamically)
    print("Loading model for sequence classification...")
    model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=2)

    # Configuration mapped for safe RTX 5060 Ti usage (halved batch, grad acc 2)
    batch_size = 8
    epochs = 5
    learning_rate = 2e-5

    training_args = TrainingArguments(
        output_dir=os.path.join(os.path.dirname(__file__), '..', 'checkpoints'),
        learning_rate=learning_rate,
        per_device_train_batch_size=batch_size,
        per_device_eval_batch_size=16,
        gradient_accumulation_steps=2,
        dataloader_num_workers=2,
        num_train_epochs=epochs,
        weight_decay=0.01,
        eval_strategy="epoch",
        save_strategy="epoch",
        load_best_model_at_end=True,
        metric_for_best_model="f1",
        fp16=True,
        warmup_ratio=0.1,
        logging_dir=os.path.join(os.path.dirname(__file__), '..', 'logs'),
        logging_steps=50,
        report_to="none"
    )

    trainer = Trainer(
        model=model,
        args=training_args,
        train_dataset=tokenized_datasets['train'],
        eval_dataset=tokenized_datasets['validation'],
        processing_class=tokenizer,
        compute_metrics=compute_metrics,
        callbacks=[GPUMonitorCallback()]
    )

    print("Starting DistilBERT fine-tuning...")
    trainer.train()

    print("Evaluating on test set...")
    test_results = trainer.evaluate(tokenized_datasets['test'])
    print("=== Neural Network (DistilBERT fine-tuned) ===")
    print(f"Accuracy:  {test_results['eval_accuracy']*100:.2f}%")
    print(f"Precision: {test_results['eval_precision']*100:.2f}%")
    print(f"Recall:    {test_results['eval_recall']*100:.2f}%")
    print(f"F1:        {test_results['eval_f1']*100:.2f}%")

    out_dir = os.path.join(os.path.dirname(__file__), '..', 'checkpoints', 'best_model')
    print(f"Saving best model to {out_dir}")
    trainer.save_model(out_dir)

if __name__ == "__main__":
    main()
