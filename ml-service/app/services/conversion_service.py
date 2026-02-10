import os
from typing import Dict, Optional
from datetime import datetime
from ..utils.database import get_customer_info, get_customer_transactions, get_customer_walk_ins

DATABASE_URL = os.getenv("DATABASE_URL", "")

async def predict_conversion(
    walk_in_id: str,
    customer_id: Optional[str] = None,
    interaction_duration: int = None,
    products_viewed: list = None,
    staff_id: str = None
) -> Dict:
    """
    Predict likelihood of walk-in conversion to sale
    Uses engagement indicators and historical patterns from real data
    """
    try:
        # Base conversion score
        conversion_score = 50.0
        factors = []
        confidence = 0.7
        
        # Factor 1: Interaction duration (longer = better)
        if interaction_duration:
            if interaction_duration > 15:
                conversion_score += 15
                factors.append("Long interaction time (+15)")
            elif interaction_duration > 5:
                conversion_score += 8
                factors.append("Moderate interaction time (+8)")
            else:
                conversion_score -= 5
                factors.append("Short interaction time (-5)")
        
        # Factor 2: Products viewed (more interest = better)
        if products_viewed:
            product_count = len(products_viewed)
            if product_count >= 3:
                conversion_score += 12
                factors.append(f"Viewed {product_count} products (+12)")
            elif product_count >= 1:
                conversion_score += 6
                factors.append(f"Viewed {product_count} product(s) (+6)")
        
        # Factor 3: Existing customer analysis (real data)
        if customer_id:
            customer = await get_customer_info(customer_id)
            transactions = await get_customer_transactions(customer_id)
            walk_ins = await get_customer_walk_ins(customer_id)
            
            if customer and transactions and walk_ins:
                # Calculate historical conversion rate
                converted_walk_ins = [w for w in walk_ins if w.get('outcome') == 'CONVERTED']
                historical_conversion_rate = len(converted_walk_ins) / len(walk_ins) if walk_ins else 0
                
                # High converter boost
                if historical_conversion_rate > 0.6:
                    conversion_score += 20
                    factors.append(f"High converter ({int(historical_conversion_rate*100)}% history) (+20)")
                elif historical_conversion_rate > 0.3:
                    conversion_score += 10
                    factors.append(f"Regular converter ({int(historical_conversion_rate*100)}% history) (+10)")
                else:
                    conversion_score += 5
                    factors.append(f"Low conversion history ({int(historical_conversion_rate*100)}% history) (+5)")
                
                # Recent transaction boost
                if transactions:
                    last_transaction_date = datetime.fromisoformat(
                        transactions[0].get('transactionDate', '').replace('Z', '')
                    )
                    days_since_last_purchase = (datetime.now() - last_transaction_date).days
                    
                    if days_since_last_purchase < 30:
                        conversion_score += 10
                        factors.append("Recent purchase within 30 days (+10)")
                    elif days_since_last_purchase < 90:
                        conversion_score += 5
                        factors.append("Recent purchase within 90 days (+5)")
                
                # Transaction frequency
                if len(transactions) >= 10:
                    conversion_score += 8
                    factors.append(f"Frequent buyer ({len(transactions)} purchases) (+8)")
                elif len(transactions) >= 5:
                    conversion_score += 4
                    factors.append(f"Regular buyer ({len(transactions)} purchases) (+4)")
                
                # High confidence with good data
                confidence = min(0.95, 0.7 + (len(walk_ins) * 0.03))
            else:
                conversion_score += 5
                factors.append("Existing customer (+5)")
        else:
            factors.append("New visitor (neutral)")
        
        # Normalize to 0-100
        conversion_score = max(0, min(100, conversion_score))
        
        # Determine likelihood level
        if conversion_score >= 70:
            likelihood = "High"
            recommendation = "Strong conversion potential. Present premium options and close the sale."
        elif conversion_score >= 40:
            likelihood = "Medium"
            recommendation = "Good potential. Address concerns, highlight benefits, and build rapport."
        else:
            likelihood = "Low"
            recommendation = "Needs nurturing. Collect contact info for follow-up and provide educational materials."
        
        # Generate context-aware suggested actions
        suggested_actions = []
        if conversion_score > 70:
            suggested_actions = [
                "Present premium or bundled options",
                "Offer limited-time promotion to close",
                "Complete the sale and suggest add-ons"
            ]
        elif conversion_score > 50:
            suggested_actions = [
                "Demonstrate key product features",
                "Address specific customer needs",
                "Offer trial or sample if available"
            ]
        else:
            suggested_actions = [
                "Build rapport and understand needs",
                "Provide educational materials",
                "Schedule follow-up appointment"
            ]
        
        return {
            "walk_in_id": walk_in_id,
            "conversion_probability": round(conversion_score, 2),
            "likelihood": likelihood,
            "factors": factors,
            "recommendation": recommendation,
            "suggested_actions": suggested_actions,
            "confidence": round(confidence, 2),
            "predicted_at": datetime.now().isoformat()
        }
    except Exception as e:
        print(f"Conversion prediction error: {e}")
        return {
            "walk_in_id": walk_in_id,
            "conversion_probability": 50.0,
            "likelihood": "Medium",
            "factors": [],
            "recommendation": "Unable to calculate detailed prediction.",
            "suggested_actions": ["Engage with standard sales process"],
            "confidence": 0.5,
            "predicted_at": datetime.now().isoformat()
        }

async def predict_batch_conversion(walk_ins: list) -> list:
    """
    Predict conversion for multiple walk-ins
    """
    results = []
    for walk_in in walk_ins:
        result = await predict_conversion(
            walk_in.get("id"),
            walk_in.get("customer_id"),
            walk_in.get("interaction_duration"),
            walk_in.get("products_viewed"),
            walk_in.get("staff_id")
        )
        results.append(result)
    return results
