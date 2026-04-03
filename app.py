from flask import Flask, request, jsonify
import pickle
import numpy as np

app = Flask(__name__)

# Load model and scaler
try:
    with open("model_and_preprocessors.pkl", "rb") as file:
        data = pickle.load(file)
        model = data['model']
        scaler = data['scaler']
    print("Model and scaler loaded successfully")
except FileNotFoundError:
    print("Error: 'model_and_preprocessors.pkl' not found.")
    exit(1)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        print("Received data:", data)
        
        # Placement dataset: ssc_p, hsc_p, degree_p, workex, etest_p, specialisation, mba_p
        features = [
            data['ssc_p'], 
            data['hsc_p'], 
            data['degree_p'], 
            int(data['workex']),
            data['etest_p'], 
            1 if data['specialisation'] == 'Mkt&amp;HR' else 0, 
            data['mba_p']
        ]
        
        input_array = np.array([features]).reshape(1, -1)
        scaled_features = scaler.transform(input_array)
        prediction = model.predict(scaled_features)[0]
        probability = model.predict_proba(scaled_features)[0]
        
        confidence = float(max(probability))
        
        return jsonify({
            'placed': 'Yes' if prediction == 1 else 'No',
            'confidence': confidence
        })
    except Exception as e:
        print("Prediction error:", str(e))
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)

