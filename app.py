from flask import Flask, render_template, request, jsonify
import pickle
import os

# ---------------- APP SETUP ----------------

app = Flask(
    __name__,
    template_folder="../templates",
    static_folder="../static"
)

# ---------------- LOAD MODEL ----------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model_path = os.path.join(BASE_DIR, "model.pkl")
vectorizer_path = os.path.join(BASE_DIR, "vectorizer.pkl")

model = pickle.load(open(model_path, "rb"))
vectorizer = pickle.load(open(vectorizer_path, "rb"))

print("Model and vectorizer loaded successfully!")

# ---------------- PAGES ----------------

@app.route('/')
def index():
    return render_template('index.html')


@app.route('/about')
def about():
    return render_template('about.html')


@app.route('/contact')
def contact():
    return render_template('contact.html')


@app.route('/documentation')
def documentation():
    return render_template('documentation.html')


@app.route('/faq')
def faq():
    return render_template('faq.html')


# ---------------- ANALYSIS API ----------------

@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        data = request.get_json()

        text = data.get("text", "")

        if text.strip() == "":
            return jsonify({
                "error": "No text provided"
            })

        # Convert text to vector
        text_vector = vectorizer.transform([text])

        # Predict
        prediction = model.predict(text_vector)[0]

        # Determine category
        if prediction == 1:
            category = "Hate Speech"
            confidence = 90
            is_hate = True

        elif prediction == -1:
            category = "Offensive Language"
            confidence = 85
            is_hate = True

        else:
            category = "Safe Content"
            confidence = 95
            is_hate = False

        result = {
            "prediction": int(prediction),
            "category": category,
            "confidence": confidence,
            "isHateSpeech": is_hate
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({
            "error": str(e)
        })


# ---------------- RUN SERVER ----------------

if __name__ == "__main__":
    app.run(debug=True)