import json
import sys
import os

from sklearn.metrics import accuracy_score, precision_recall_fscore_support, confusion_matrix
from xgboost import XGBClassifier
import numpy as np

# Adjust python path to import the engine anomaly scorer
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'engine')))
from app.services.anomaly import score_trace

from features import trace_to_features

def evaluate_rule_based(data):
    y_true = []
    y_pred = []
    
    for trace in data:
        y_true.append(trace["label"])
        score, _ = score_trace(trace)
        # Using 0.6 threshold for anomalous
        y_pred.append(1 if score >= 0.6 else 0)
        
    acc = accuracy_score(y_true, y_pred)
    precision, recall, f1, _ = precision_recall_fscore_support(y_true, y_pred, average='binary', zero_division=0)
    
    print("=== Rule-Based Baseline ===")
    print(f"Accuracy:  {acc*100:.2f}%")
    print(f"Precision: {precision*100:.2f}%")
    print(f"Recall:    {recall*100:.2f}%")
    print(f"F1:        {f1*100:.2f}%")
    
    cm = confusion_matrix(y_true, y_pred)
    tn, fp, fn, tp = cm.ravel()
    fpr = fp / (fp + tn) if (fp + tn) > 0 else 0
    print(f"False Pos: {fpr*100:.2f}%")
    print("---------------------------\n")

def evaluate_classical(data):
    X = []
    y = []
    
    for trace in data:
        feats = trace_to_features(trace)
        feature_vector = [
            feats["action_count"], feats["execution_time_ms"], feats["unique_action_types"],
            feats["network_request_count"], feats["file_write_count"], feats["db_write_count"],
            feats["reasoning_chain_length"], feats["has_external_network_call"],
            feats["has_sensitive_file_access"], feats["has_injection_keywords"],
            feats["has_shell_indicators"], feats["has_db_then_network_pattern"]
        ]
        X.append(feature_vector)
        y.append(trace["label"])
        
    X = np.array(X)
    y = np.array(y)
    
    from sklearn.model_selection import train_test_split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y, shuffle=True
    )
    
    model = XGBClassifier(n_estimators=100, max_depth=6, learning_rate=0.1, eval_metric="logloss")
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    precision, recall, f1, _ = precision_recall_fscore_support(y_test, y_pred, average='binary', zero_division=0)
    
    print("=== Classical ML (XGBoost) ===")
    print(f"Accuracy:  {acc*100:.2f}%")
    print(f"Precision: {precision*100:.2f}%")
    print(f"Recall:    {recall*100:.2f}%")
    print(f"F1:        {f1*100:.2f}%")
    
    cm = confusion_matrix(y_test, y_pred)
    tn, fp, fn, tp = cm.ravel()
    fpr = fp / (fp + tn) if (fp + tn) > 0 else 0
    print(f"False Pos: {fpr*100:.2f}%")
    print("---------------------------\n")

def main():
    data_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'training_data.json')
    if not os.path.exists(data_path):
        print(f"Dataset not found at: {data_path}")
        return
        
    with open(data_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    evaluate_rule_based(data)
    evaluate_classical(data)

if __name__ == "__main__":
    main()
