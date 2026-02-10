from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.services.forecast_service import forecast_sales

router = APIRouter()

class ForecastRequest(BaseModel):
    period: str  # 'next_week', 'next_month', 'next_quarter'
    start_date: Optional[str] = None
    end_date: Optional[str] = None

@router.post("/sales", response_model=dict)
async def forecast_sales_endpoint(request: ForecastRequest):
    """
    Forecast sales revenue and transaction count
    """
    try:
        result = await forecast_sales(
            period=request.period,
            start_date=request.start_date,
            end_date=request.end_date
        )
        
        return {
            "success": True,
            "data": result,
            "message": "Sales forecast generated successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
