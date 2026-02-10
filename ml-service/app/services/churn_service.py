import os
from typing import Dict
from datetime import datetime, timedelta
from ..utils.database import get_customer_transactions, get_customer_feedback, get_customer_walk_ins, get_customer_info

DATABASE_URL = os.getenv("DATABASE_URL", "")

async def predict_churn(customer_id: str) -> Dict:
    """
    Predict customer churn risk using RFM analysis (Recency, Frequency, Monetary)
    Uses real customer data from database
    """
    try:
        # Get real customer data
        transactions = await get_customer_transactions(customer_id)
        feedback = await get_customer_feedback(customer_id)
        walk_ins = await get_customer_walk_ins(customer_id)
        customer = await get_customer_info(customer_id)
        
        if not customer:
            # Return default for non-existent customer
            return {
                "customer_id": customer_id,
                "churn_score": 50.0,
                "risk_level": "Medium",
                "factors": {},
                "recommendation": "Insufficient data for prediction.",
                "confidence": 0.5,
                "predicted_at": datetime.now().isoformat()
            }
        
        # Calculate Recency (days since last purchase)
        days_since_last_purchase = 365  # default
        if transactions:
            last_transaction = max(transactions, key=lambda t: t.get('transactionDate', ''))
            last_date = datetime.fromisoformat(last_transaction['transactionDate'].replace('Z', ''))
            days_since_last_purchase = (datetime.now() - last_date).days
        
        # Recency score (1-5, higher is better)
        if days_since_last_purchase <= 30:
            recency_score = 5
        elif days_since_last_purchase <= 60:
            recency_score = 4
        elif days_since_last_purchase <= 90:
            recency_score = 3
        elif days_since_last_purchase <= 180:
            recency_score = 2
        else:
            recency_score = 1
        
        # Calculate Frequency (number of purchases)
        purchase_frequency = len(transactions)
        if purchase_frequency >= 20:
            frequency_score = 5
        elif purchase_frequency >= 10:
            frequency_score = 4
        elif purchase_frequency >= 5:
            frequency_score = 3
        elif purchase_frequency >= 2:
            frequency_score = 2
        else:
            frequency_score = 1
        
        # Calculate Monetary (average order value)
        average_order_value = 0
        if transactions:
            total_spent = sum(float(t.get('totalAmount', 0)) for t in transactions)
            average_order_value = total_spent / len(transactions) if transactions else 0
        
        if average_order_value >= 500:
            monetary_score = 5
        elif average_order_value >= 200:
            monetary_score = 4
        elif average_order_value >= 100:
            monetary_score = 3
        elif average_order_value >= 50:
            monetary_score = 2
        else:
            monetary_score = 1
        
        # Calculate churn risk score (0-100)
        # Lower RFM scores = higher churn risk
        rfm_total = recency_score + frequency_score + monetary_score
        churn_score = 100 - (rfm_total / 15 * 100)
        
        # Adjust for negative feedback
        if feedback:
            negative_feedback = [f for f in feedback if f.get('rating', 5) < 3]
            if len(negative_feedback) > 0:
                churn_score += min(20, len(negative_feedback) * 5)
        
        churn_score = min(100, max(0, churn_score))
        
        # Determine risk level
        if churn_score >= 70:
            risk_level = "HIGH"
            recommendation = "Immediate intervention needed. Offer loyalty rewards or personalized outreach."
        elif churn_score >= 40:
            risk_level = "MEDIUM"
            recommendation = "Monitor closely. Consider targeted promotions or satisfaction survey."
        else:
            risk_level = "LOW"
            recommendation = "Maintain current engagement. Continue providing excellent service."
        
        return {
            "customer_id": customer_id,
            "churn_score": round(churn_score, 2),
            "risk_level": risk_level,
            "factors": {
                "recency_score": recency_score,
                "frequency_score": frequency_score,
                "monetary_score": monetary_score,
                "days_since_last_purchase": days_since_last_purchase,
                "purchase_frequency": purchase_frequency,
                "average_order_value": round(average_order_value, 2),
                "total_transactions": len(transactions),
                "negative_feedback_count": len([f for f in feedback if f.get('rating', 5) < 3])
            },
            "recommendation": recommendation,
            "confidence": round(min(0.95, 0.6 + (len(transactions) * 0.05)), 2),
            "predicted_at": datetime.now().isoformat()
        }
    except Exception as e:
        print(f"Churn prediction error: {e}")
        return {
            "customer_id": customer_id,
            "churn_score": 50.0,
            "risk_level": "Medium",
            "factors": {},
            "recommendation": "Unable to calculate. Please review customer history.",
            "confidence": 0.5,
            "predicted_at": datetime.now().isoformat()
        }

async def predict_batch_churn(customer_ids: list) -> list:
    """
    Predict churn for multiple customers
    """
    results = []
    for customer_id in customer_ids:
        result = await predict_churn(customer_id)
        results.append(result)
    return results
