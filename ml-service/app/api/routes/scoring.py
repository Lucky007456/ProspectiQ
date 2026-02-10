from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.services.scoring_service import score_customer, segment_customers

router = APIRouter()

class ScoringRequest(BaseModel):
    customer_id: str

@router.post("/customer", response_model=dict)
async def score_customer_endpoint(request: ScoringRequest):
    """
    Calculate customer engagement, value, and loyalty scores
    """
    try:
        result = await score_customer(request.customer_id)
        
        return {
            "success": True,
            "data": result,
            "message": "Customer score calculated successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/segment", response_model=dict)
async def segment_customers_endpoint():
    """
    Segment all customers into VIP, Regular, At-Risk, New, Dormant
    """
    try:
        result = await segment_customers()
        
        return {
            "success": True,
            "data": result,
            "message": "Customer segmentation completed"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
