from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image
import io

app = FastAPI()

# CRITICAL: This allows your React frontend to communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In a real production environment, lock this down to your frontend's specific URL
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. Load the Model Architecture and Weights
MODEL_PATH = "cattle_model.pth"

try:
    model = models.mobilenet_v2(weights=None)
    model.classifier[1] = nn.Linear(model.last_channel, 4)
    # Forcing CPU map_location because local environments often lack CUDA setups
    model.load_state_dict(torch.load(MODEL_PATH, map_location=torch.device('cpu')))
    model.eval()
except FileNotFoundError:
    raise RuntimeError(f"FATAL ERROR: {MODEL_PATH} not found. You must download it from Kaggle and place it in this directory.")

# 2. Mathematical Preprocessing (Must match training exactly)
preprocess = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

class_mapping = {0: "Gir", 1: "Jersey", 2: "Murrah", 3: "Sahiwal"}

@app.post("/predict")
async def predict_breed(file: UploadFile = File(...)):
    # Basic validation to prevent users from uploading PDFs or arbitrary files
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload an image.")

    try:
        # Read the file from the React request
        image_bytes = await file.read()
        img = Image.open(io.BytesIO(image_bytes)).convert('RGB')
        
        # Transform and add batch dimension
        input_tensor = preprocess(img).unsqueeze(0)

        # Run inference
        with torch.no_grad():
            output = model(input_tensor)
            probabilities = torch.nn.functional.softmax(output[0], dim=0)
            confidence, predicted_idx = torch.max(probabilities, 0)

        # Return the JSON expected by your React frontend
        return {
            "breed_name": class_mapping[predicted_idx.item()],
            "confidence": f"{confidence.item() * 100:.2f}%"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Inference failed: {str(e)}")