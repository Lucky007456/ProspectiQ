from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from app.services.conversion_service import predict_conversion

router = APIRouter()

class ConversionRequest(BaseModel):
    walk_in_id: str
    customer_id: Optional[str] = None
    interaction_duration: Optional[int] = None
    products_viewed: Optional[List[str]] = None
    staff_id: Optional[str] = None

@router.post("/predict", response_model=dict)
async def predict_conversion_endpoint(request: ConversionRequest):
    """
    Predict conversion probability for a walk-in
    """
    try:
        result = await predict_conversion(
            walk_in_id=request.walk_in_id,
            customer_id=request.customer_id,
            interaction_duration=request.interaction_duration,
            products_viewed=request.products_viewed,
            staff_id=request.staff_id
        )
        
        return {
            "success": True,
            "data": result,
            "message": "Conversion prediction generated"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
