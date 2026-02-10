import os
import re
from typing import List, Dict
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

# Initialize
vader = SentimentIntensityAnalyzer()
DATABASE_URL = os.getenv("DATABASE_URL", "")

async def analyze_sentiment(feedback_id: str, text: str, rating: int = None) -> Dict:
    """
    Analyze sentiment using VADER (fast, no API calls needed for hackathon)
    """
    try:
        result = analyze_with_vader(text, rating)
        return result
    except Exception as e:
        print(f"Sentiment analysis error: {e}")
        return {
            "sentiment_score": 0.0,
            "sentiment_label": "Neutral",
            "confidence": 0.5,
            "key_phrases": [],
            "alert_triggered": False,
            "alert_reason": None
        }

def analyze_with_vader(text: str, rating: int = None) -> Dict:
    """
    Use VADER for fast sentiment analysis
    """
    scores = vader.polarity_scores(text)
    compound_score = scores['compound']
    
    # Adjust based on rating if provided
    if rating is not None:
        # Normalize rating to -1 to 1 scale
        rating_score = (rating - 3) / 2  # 5->1, 4->0.5, 3->0, 2->-0.5, 1->-1
        # Weighted average (70% text, 30% rating)
        compound_score = (compound_score * 0.7) + (rating_score * 0.3)
    
    # Determine label
    if compound_score >= 0.05:
        label = "Positive"
    elif compound_score <= -0.05:
        label = "Negative"
    else:
        label = "Neutral"
    
    # Extract key phrases (simple word extraction)
    words = text.lower().split()
    # Filter for important words (length > 3, not common)
    important_words = [w for w in words if len(w) > 3 and w not in ['this', 'that', 'with', 'have', 'from']]
    key_phrases = important_words[:5] if important_words else ["No key phrases"]
    
    return {
        "sentiment_score": round(compound_score, 2),
        "sentiment_label": label,
        "confidence": round(abs(scores['compound']), 2),
        "key_phrases": key_phrases,
        "alert_triggered": compound_score < -0.5,
        "alert_reason": "Strong negative sentiment detected" if compound_score < -0.5 else None
    }

async def analyze_batch(items: List[Dict]) -> List[Dict]:
    """
    Analyze multiple feedback items
    """
    results = []
    for item in items:
        result = await analyze_sentiment(
            item.get("id", ""),
            item.get("text", ""),
            item.get("rating")
        )
        results.append({
            "id": item.get("id"),
            **result
        })
    return results
