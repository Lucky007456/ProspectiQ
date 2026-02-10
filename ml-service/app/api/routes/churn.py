from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Dict
from app.services.churn_service import predict_churn

router = APIRouter()

class ChurnRequest(BaseModel):
    customer_id: str

class ChurnResponse(BaseModel):
    customer_id: str
    churn_probability: float
    risk_level: str
    risk_factors: List[str]
    recommended_actions: List[str]
    model_confidence: float

@router.post("/predict", response_model=dict)
async def predict_churn_endpoint(request: ChurnRequest):
    """
    Predict churn probability for a customer
    """
    try:
        result = await predict_churn(request.customer_id)
        
        return {
            "success": True,
            "data": result,
            "message": "Churn prediction generated successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
