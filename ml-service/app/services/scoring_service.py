import os
from typing import Dict
from datetime import datetime, timedelta
from ..utils.database import get_customer_transactions, get_customer_feedback, get_customer_walk_ins, get_customer_info

DATABASE_URL = os.getenv("DATABASE_URL", "")

async def score_customer(customer_id: str) -> Dict:
    """
    Calculate comprehensive customer scores using real data:
    - Engagement Score: Interaction frequency and recency
    - Value Score: Purchase value and profitability
    - Loyalty Score: Relationship duration and consistency
    - Overall Score: Weighted average
    """
    try:
        # Get real customer data
        transactions = await get_customer_transactions(customer_id)
        feedback = await get_customer_feedback(customer_id)
        walk_ins = await get_customer_walk_ins(customer_id)
        customer = await get_customer_info(customer_id)
        
        if not customer:
            return {
                "customer_id": customer_id,
                "overall_score": 50.0,
                "scores": {"engagement": 50, "value": 50, "loyalty": 50},
                "segment": "Regular",
                "recommendation": "Insufficient data.",
                "metrics": {},
                "scored_at": datetime.now().isoformat()
            }
        
        # Calculate Engagement Score (0-100)
        engagement_score = 0
        # Factor 1: Walk-in frequency
        walk_in_score = min(100, len(walk_ins) * 5)
        # Factor 2: Recent activity
        recent_activity = 0
        if transactions:
            last_transaction = max(transactions, key=lambda t: t.get('transactionDate', ''))
            last_date = datetime.fromisoformat(last_transaction['transactionDate'].replace('Z', ''))
            days_ago = (datetime.now() - last_date).days
            recent_activity = max(0, 100 - (days_ago * 2))
        # Factor 3: Feedback participation
        feedback_score = min(100, len(feedback) * 10)
        engagement_score = (walk_in_score * 0.4 + recent_activity * 0.4 + feedback_score * 0.2)
        
        # Calculate Value Score (0-100)
        value_score = 50
        if transactions:
            total_spent = sum(float(t.get('totalAmount', 0)) for t in transactions)
            avg_order_value = total_spent / len(transactions) if transactions else 0
            
            # Value based on total spend
            if total_spent >= 5000:
                spend_score = 100
            elif total_spent >= 2000:
                spend_score = 80
            elif total_spent >= 1000:
                spend_score = 60
            elif total_spent >= 500:
                spend_score = 40
            else:
                spend_score = 20
            
            # Value based on average order
            if avg_order_value >= 500:
                aov_score = 100
            elif avg_order_value >= 200:
                aov_score = 75
            elif avg_order_value >= 100:
                aov_score = 50
            else:
                aov_score = 25
            
            value_score = (spend_score * 0.6 + aov_score * 0.4)
        
        # Calculate Loyalty Score (0-100)
        loyalty_score = 50
        if customer:
            created_at = datetime.fromisoformat(customer.get('createdAt', datetime.now().isoformat()).replace('Z', ''))
            days_as_customer = (datetime.now() - created_at).days
            
            # Tenure score
            if days_as_customer >= 365:
                tenure_score = 100
            elif days_as_customer >= 180:
                tenure_score = 75
            elif days_as_customer >= 90:
                tenure_score = 50
            else:
                tenure_score = 25
            
            # Consistency score (transactions per month)
            months_active = max(1, days_as_customer / 30)
            transactions_per_month = len(transactions) / months_active if months_active > 0 else 0
            if transactions_per_month >= 4:
                consistency_score = 100
            elif transactions_per_month >= 2:
                consistency_score = 75
            elif transactions_per_month >= 1:
                consistency_score = 50
            else:
                consistency_score = 25
            
            # Positive feedback ratio
            if feedback:
                positive_feedback = len([f for f in feedback if f.get('rating', 0) >= 4])
                feedback_ratio = (positive_feedback / len(feedback)) * 100
            else:
                feedback_ratio = 50
            
            loyalty_score = (tenure_score * 0.4 + consistency_score * 0.4 + feedback_ratio * 0.2)
        
        # Weighted overall score
        overall_score = (engagement_score * 0.3 + value_score * 0.4 + loyalty_score * 0.3)
        
        # Determine segment
        if overall_score >= 80:
            segment = "VIP"
            recommendation = "Maintain premium service. Offer exclusive benefits and early access."
        elif overall_score >= 60:
            segment = "Regular"
            recommendation = "Encourage additional purchases. Promote loyalty program benefits."
        elif overall_score >= 40:
            segment = "At-Risk"
            recommendation = "Re-engagement campaign needed. Offer special discounts."
        else:
            segment = "Dormant"
            recommendation = "Win-back campaign required. Send personalized offers."
        
        # Calculate metrics
        total_spent = sum(float(t.get('totalAmount', 0)) for t in transactions) if transactions else 0
        avg_order_value = total_spent / len(transactions) if transactions else 0
        days_as_customer = (datetime.now() - datetime.fromisoformat(customer.get('createdAt', datetime.now().isoformat()).replace('Z', ''))).days if customer else 0
        
        last_purchase_days = 0
        if transactions:
            last_transaction = max(transactions, key=lambda t: t.get('transactionDate', ''))
            last_date = datetime.fromisoformat(last_transaction['transactionDate'].replace('Z', ''))
            last_purchase_days = (datetime.now() - last_date).days
        
        return {
            "customer_id": customer_id,
            "overall_score": round(overall_score, 2),
            "scores": {
                "engagement": round(engagement_score, 2),
                "value": round(value_score, 2),
                "loyalty": round(loyalty_score, 2)
            },
            "segment": segment,
            "recommendation": recommendation,
            "metrics": {
                "total_purchases": len(transactions),
                "total_spent": round(total_spent, 2),
                "avg_order_value": round(avg_order_value, 2),
                "days_as_customer": days_as_customer,
                "last_purchase_days": last_purchase_days,
                "walk_ins_count": len(walk_ins),
                "feedback_count": len(feedback)
            },
            "scored_at": datetime.now().isoformat()
        }
    except Exception as e:
        print(f"Scoring error: {e}")
        return {
            "customer_id": customer_id,
            "overall_score": 50.0,
            "scores": {"engagement": 50, "value": 50, "loyalty": 50},
            "segment": "Regular",
            "recommendation": "Unable to calculate detailed scores.",
            "metrics": {},
            "scored_at": datetime.now().isoformat()
        }

async def score_batch_customers(customer_ids: list) -> list:
    """
    Score multiple customers
    """
    results = []
    for customer_id in customer_ids:
        result = await score_customer(customer_id)
        results.append(result)
    return results

async def segment_customers() -> Dict:
    """
    Segment all customers into groups
    Note: This function would need to query all customers from the database
    For now, returns placeholder. Implement when needed for analytics dashboard.
    """
    # TODO: Implement real customer segmentation by querying all customers
    # and calculating their scores, then grouping by segment
    return {
        "segments": [
            {
                "name": "VIP",
                "count": 0,
                "percentage": 0,
                "avg_value": 0
            },
            {
                "name": "Regular",
                "count": 0,
                "percentage": 0,
                "avg_value": 0
            },
            {
                "name": "At-Risk",
                "count": 0,
                "percentage": 0,
                "avg_value": 0
            },
            {
                "name": "Dormant",
                "count": 0,
                "percentage": 0,
                "avg_value": 0
            }
        ],
        "segmented_at": datetime.now().isoformat(),
        "note": "Batch segmentation requires querying all customers. Use individual scoring endpoint for now."
    }
