import pandas as pd
import pickle
import os

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score


print("Loading dataset...")

# Get project root directory
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Dataset path
dataset_path = os.path.join(BASE_DIR, "data", "raw", "hate_speech_dataset.csv")

# Load dataset
data = pd.read_csv(dataset_path)

print("Dataset loaded successfully!")
print("Total samples:", len(data))


# Text and labels
X = data["text"]
y = data["label"]

print("Splitting dataset...")

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)


print("Vectorizing text...")

# Convert text into numerical features
vectorizer = TfidfVectorizer(
    stop_words="english",
    max_features=5000
)

X_train_vec = vectorizer.fit_transform(X_train)
X_test_vec = vectorizer.transform(X_test)


print("Training model...")

# Train model
model = LogisticRegression(max_iter=1000)
model.fit(X_train_vec, y_train)


print("Testing model...")

# Test accuracy
predictions = model.predict(X_test_vec)
accuracy = accuracy_score(y_test, predictions)

print("Model Accuracy:", round(accuracy * 100, 2), "%")


print("Saving model...")

# Save model inside app folder
model_path = os.path.join(os.path.dirname(__file__), "model.pkl")
vectorizer_path = os.path.join(os.path.dirname(__file__), "vectorizer.pkl")

pickle.dump(model, open(model_path, "wb"))
pickle.dump(vectorizer, open(vectorizer_path, "wb"))

print("Model saved at:", model_path)
print("Vectorizer saved at:", vectorizer_path)

print("Training completed successfully!")