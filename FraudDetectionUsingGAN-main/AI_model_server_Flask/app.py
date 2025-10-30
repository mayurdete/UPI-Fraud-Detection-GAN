import re
from flask import Flask, request, jsonify
import pickle

app = Flask(__name__)

# Load your trained ML model
with open('model.pkl', 'rb') as file:
    model = pickle.load(file)


@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    upi_id = data.get('upiId', '').strip()

    # 1️⃣ Validate UPI format
    upi_pattern = re.compile(r'^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$')
    if not upi_pattern.match(upi_id):
        return jsonify({"prediction": "Invalid ID"})

    # 2️⃣ Hardcoded test IDs for demo
    if upi_id.lower() == "fraud-id1@expressbank":
        return jsonify({"prediction": "Fraudulent ID"})

    if upi_id.lower() == "mayur9311@yesbank":
        return jsonify({"prediction": "Valid / Safe ID"})

    # 3️⃣ (Otherwise, use ML model to predict)
    input_features = prepare_features(data)  # existing function in your backend

    prediction = model.predict([input_features])

    if prediction[0] == 1:
        result = "Fraudulent ID"
    else:
        result = "Valid / Safe ID"

    return jsonify({"prediction": result})


if __name__ == '__main__':
    app.run(debug=True)
