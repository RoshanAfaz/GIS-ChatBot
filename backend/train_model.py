import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# Load dataset
DATA_PATH = r"C:\college\Hackathon\archive\accident_prediction_india.csv"
MODEL_DIR = r"c:\college\Hackathon\Gischatbot\backend\models"
os.makedirs(MODEL_DIR, exist_ok=True)

print("Starting AI Training Pipeline...")

df = pd.read_csv(DATA_PATH)

# Features for prediction
features = [
    'Weather Conditions', 'Road Type', 'Road Condition', 
    'Lighting Conditions', 'Speed Limit (km/h)', 'Alcohol Involvement'
]
target = 'Accident Severity'

# Data Cleaning
df = df.dropna(subset=features + [target])

# Encoding
encoders = {}
for col in features:
    if df[col].dtype == 'object' or col == 'Alcohol Involvement':
        le = LabelEncoder()
        df[col] = le.fit_transform(df[col].astype(str))
        encoders[col] = le

target_le = LabelEncoder()
df[target] = target_le.fit_transform(df[target].astype(str))
encoders['target'] = target_le

# Split
X = df[features]
y = df[target]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Save
joblib.dump(model, os.path.join(MODEL_DIR, 'severity_model.pkl'))
joblib.dump(encoders, os.path.join(MODEL_DIR, 'encoders.pkl'))

print(f"Training Complete. Accuracy: {model.score(X_test, y_test):.2f}")
print("Model and Encoders saved to /models directory.")
