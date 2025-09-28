from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import tensorflow_hub as hub
from PIL import Image
import numpy as np
import random

app = Flask(__name__)
CORS(app) 

model_url = "https://tfhub.dev/google/tf2-preview/mobilenet_v2/classification/4"
model = hub.load(model_url)

labels = {
    'aphid': 'Aphid',
    'armyworm': 'Fall Armyworm',
    'black_rot': 'Black Rot'
}
recommendations = {
    'Aphid': 'Spray 2% neem oil solution immediately.',
    'Fall Armyworm': 'Use pheromone traps and apply emamectin benzoate.',
    'Black Rot': 'Remove infected plants and apply a copper-based fungicide.'
}

def preprocess_image(image):
    image = image.resize((224, 224))
    image = np.array(image) / 255.0
    image = image.astype(np.float32)
    return image[np.newaxis, ...]

@app.route('/diagnose-image', methods=['POST'])
def diagnose_image():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    try:
        image = Image.open(file.stream).convert('RGB')
        processed_image = preprocess_image(image)
        
        predictions = model(processed_image)
        predicted_class_index = np.argmax(predictions)

        demo_pest_keys = list(labels.keys())
        simulated_key = demo_pest_keys[predicted_class_index % len(demo_pest_keys)]
        diagnosis = labels.get(simulated_key, 'Unknown Pest')
        recommendation = recommendations.get(diagnosis, 'No specific recommendation available. Please consult a local expert.')

        return jsonify({
            'diagnosis': diagnosis,
            'recommendation': recommendation
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/market-data')
def get_market_data():
    """
    This endpoint simulates an AI model providing live market data.
    """
    base_coop_price = 2950
    base_mill_price = 2835
    live_coop_price = base_coop_price + random.randint(-50, 50)
    live_mill_price = base_mill_price + random.randint(-40, 60)
    
    market_predictions = {
        "predicted_harvest": "Mid-October 2025",
        "estimated_yield": "2.5 Tonnes",
        "buyers": [
            {
                "name": "Local Co-op",
                "price": live_coop_price,
                "verified": True
            },
            {
                "name": "Rice Mill Inc.",
                "price": live_mill_price,
                "verified": False
            },
            {
                "name": "Regional Exporters",
                "price": live_coop_price + 75,
                "verified": True
            }
        ]
    }
    return jsonify(market_predictions)

if __name__ == '__main__':
    app.run(debug=True)