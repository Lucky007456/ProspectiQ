from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from app.services.sentiment_service import analyze_sentiment
import asyncio

router = APIRouter()

class SentimentRequest(BaseModel):
    feedback_id: str
    text: str
    rating: Optional[int] = None

class SentimentResponse(BaseModel):
    feedback_id: str
    sentiment_score: float
    sentiment_label: str
    confidence: float
    key_phrases: List[str]
    alert_triggered: bool
    alert_reason: Optional[str] = None

@router.post("/analyze", response_model=dict)
async def analyze_sentiment_endpoint(request: SentimentRequest):
    """
    Analyze sentiment of feedback text using OpenAI GPT-4 or VADER fallback
    """
    try:
        result = await analyze_sentiment(
            feedback_id=request.feedback_id,
            text=request.text,
            rating=request.rating
        )
        
        return {
            "success": True,
            "data": result,
            "message": "Sentiment analysis completed"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
