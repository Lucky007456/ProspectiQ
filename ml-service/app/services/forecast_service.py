import os
from typing import Dict, List
from datetime import datetime, timedelta
from collections import defaultdict
import numpy as np
from ..utils.database import get_all_transactions
from ..utils.model_loader import load_forecast_model

DATABASE_URL = os.getenv("DATABASE_URL", "")

async def forecast_sales(period: str = "next_7_days", start_date: str = None, end_date: str = None) -> Dict:
    """
    Forecast sales using trained ML model or statistical fallback
    """
    try:
        # Load trained model
        model, scaler, feature_cols, historical_data = load_forecast_model()
        
        # Define forecast periods
        days = {
            "next_7_days": 7,
            "next_30_days": 30,
            "next_90_days": 90
        }.get(period, 7)
        
        if model is not None and historical_data is not None:
            # Use ML model for prediction
            return await forecast_with_ml_model(model, scaler, feature_cols, historical_data, days)
        else:
            # Fallback to statistical method
            return await forecast_with_statistics(days)
    except Exception as e:
        print(f"Forecast error: {e}")
        # Fallback to statistical method
        return await forecast_with_statistics(7)


async def forecast_with_ml_model(model, scaler, feature_cols, historical_data, days: int) -> Dict:
    """
    Use trained ML model to forecast sales
    """
    import pandas as pd
    
    # Get the last row of historical data to use for forecasting
    last_date = historical_data['date'].max()
    last_data = historical_data.iloc[-1:].copy()
    
    forecasts = []
    total_revenue = 0
    total_transactions = 0
    
    # Generate forecasts for each day
    for i in range(days):
        forecast_date = last_date + timedelta(days=i+1)
        
        # Create temporal features for forecast date
        day_of_week = forecast_date.dayofweek
        day_of_month = forecast_date.day
        month = forecast_date.month
        quarter = (month - 1) // 3 + 1
        is_weekend = 1 if day_of_week >= 5 else 0
        is_month_start = 1 if day_of_month <= 7 else 0
        is_month_end = 1 if day_of_month >= 23 else 0
        
        # Prepare features (use last known values and rolling statistics)
        features = {
            'day_of_week': day_of_week,
            'day_of_month': day_of_month,
            'month': month,
            'quarter': quarter,
            'is_weekend': is_weekend,
            'is_month_start': is_month_start,
            'is_month_end': is_month_end,
            'transaction_count': last_data['transaction_count'].values[0],
            'unique_customers': last_data['unique_customers'].values[0],
        }
        
        # Add lag and moving average features from historical data
        for col in feature_cols:
            if col not in features:
                if col in last_data.columns:
                    features[col] = last_data[col].values[0]
                else:
                    # Use mean of historical data as fallback
                    features[col] = historical_data[col].mean() if col in historical_data.columns else 0
        
        # Create feature vector in correct order
        X = np.array([[features[col] for col in feature_cols]])
        
        # Scale and predict
        X_scaled = scaler.transform(X)
        predicted_revenue = model.predict(X_scaled)[0]
        
        # Estimate transactions (use historical ratio)
        avg_revenue_per_transaction = historical_data['total_revenue'].sum() / historical_data['transaction_count'].sum()
        predicted_transactions = int(predicted_revenue / avg_revenue_per_transaction)
        
        # Calculate confidence interval (±15%)
        confidence_decay = 1 - (i / (days * 2))
        lower_bound = predicted_revenue * (1 - 0.15 * (1 - confidence_decay))
        upper_bound = predicted_revenue * (1 + 0.15 * (1 - confidence_decay))
        
        forecasts.append({
            "date": forecast_date.strftime("%Y-%m-%d"),
            "predicted_revenue": round(predicted_revenue, 2),
            "predicted_transactions": predicted_transactions,
            "confidence_interval": {
                "lower": round(lower_bound, 2),
                "upper": round(upper_bound, 2)
            }
        })
        
        total_revenue += predicted_revenue
        total_transactions += predicted_transactions
    
    # Calculate trend from historical data
    recent_avg = historical_data.tail(7)['total_revenue'].mean()
    older_avg = historical_data.head(7)['total_revenue'].mean()
    trend = (recent_avg - older_avg) / older_avg if older_avg > 0 else 0
    
    if trend > 0.05:
        trend_direction = "upward"
        trend_description = f"Sales are trending upward (+{round(trend * 100, 1)}%)"
    elif trend < -0.05:
        trend_direction = "downward"
        trend_description = f"Sales are trending downward ({round(trend * 100, 1)}%)"
    else:
        trend_direction = "stable"
        trend_description = "Sales are stable"
    
    return {
        "period": f"next_{days}_days",
        "forecast_days": days,
        "forecasts": forecasts,
        "summary": {
            "total_predicted_revenue": round(total_revenue, 2),
            "total_predicted_transactions": int(total_transactions),
            "avg_daily_revenue": round(total_revenue / days, 2),
            "avg_daily_transactions": int(total_transactions / days),
            "trend_direction": trend_direction,
            "trend_percentage": round(trend * 100, 2),
            "trend_description": trend_description
        },
        "historical_baseline": {
            "avg_daily_revenue": round(historical_data['total_revenue'].mean(), 2),
            "avg_daily_transactions": int(historical_data['transaction_count'].mean()),
            "data_points": len(historical_data),
            "date_range": {
                "start": historical_data['date'].min().strftime("%Y-%m-%d"),
                "end": historical_data['date'].max().strftime("%Y-%m-%d")
            }
        },
        "model_used": "GradientBoostingRegressor (trained on real data)",
        "forecasted_at": datetime.now().isoformat()
    }


async def forecast_with_statistics(days: int) -> Dict:
    """
    Fallback statistical forecasting method using backend transaction data
    """
    # Get historical transactions
    hist_end = datetime.now()
    hist_start = hist_end - timedelta(days=90)  # Get last 90 days
    
    transactions = await get_all_transactions(
        start_date=hist_start.isoformat(),
        end_date=hist_end.isoformat()
    )
    
    # Aggregate historical data by day
    daily_data = defaultdict(lambda: {"revenue": 0, "transactions": 0})
    
    for txn in transactions:
        txn_date = datetime.fromisoformat(txn.get('transactionDate', '').replace('Z', '')).date()
        daily_data[txn_date]["revenue"] += float(txn.get('totalAmount', 0))
        daily_data[txn_date]["transactions"] += 1
    
    if not daily_data:
        # No historical data, use conservative estimates
        base_daily_revenue = 1000
        base_daily_transactions = 10
        trend = 0.05
    else:
        # Calculate averages from historical data
        total_revenue = sum(d["revenue"] for d in daily_data.values())
        total_transactions = sum(d["transactions"] for d in daily_data.values())
        num_days = len(daily_data)
        
        base_daily_revenue = total_revenue / num_days if num_days > 0 else 1000
        base_daily_transactions = total_transactions / num_days if num_days > 0 else 10
        
        # Calculate trend (simple linear regression on last 30 days)
        recent_days = sorted(daily_data.items())[-30:] if len(daily_data) >= 30 else sorted(daily_data.items())
        
        if len(recent_days) >= 7:
            first_week_avg = sum(d[1]["revenue"] for d in recent_days[:7]) / 7
            last_week_avg = sum(d[1]["revenue"] for d in recent_days[-7:]) / 7
            trend = (last_week_avg - first_week_avg) / first_week_avg if first_week_avg > 0 else 0
        else:
            trend = 0.05
    
    # Generate forecast data
    forecasts = []
    total_revenue = 0
    total_transactions = 0
    
    start = datetime.now()
    for i in range(days):
        day_date = start + timedelta(days=i)
        
        # Apply trend with decreasing confidence over time
        trend_factor = 1 + (trend * (i / days))
        confidence_decay = 1 - (i / (days * 2))  # Confidence decreases over time
        
        day_revenue = base_daily_revenue * trend_factor
        day_transactions = int(base_daily_transactions * trend_factor)
        
        forecasts.append({
            "date": day_date.strftime("%Y-%m-%d"),
            "predicted_revenue": round(day_revenue, 2),
            "predicted_transactions": day_transactions,
            "confidence_interval": {
                "lower": round(day_revenue * (1 - 0.15 * (1 - confidence_decay)), 2),
                "upper": round(day_revenue * (1 + 0.15 * (1 - confidence_decay)), 2)
            }
        })
        
        total_revenue += day_revenue
        total_transactions += day_transactions
    
    # Determine trend direction
    if trend > 0.05:
        trend_direction = "upward"
        trend_description = f"Sales are trending upward (+{round(trend * 100, 1)}%)"
    elif trend < -0.05:
        trend_direction = "downward"  
        trend_description = f"Sales are trending downward ({round(trend * 100, 1)}%)"
    else:
        trend_direction = "stable"
        trend_description = "Sales are stable"
    
    return {
        "period": f"next_{days}_days",
        "forecast_days": days,
        "forecasts": forecasts,
        "summary": {
            "total_predicted_revenue": round(total_revenue, 2),
            "total_predicted_transactions": int(total_transactions),
            "avg_daily_revenue": round(total_revenue / days, 2),
            "avg_daily_transactions": int(total_transactions / days),
            "trend_direction": trend_direction,
            "trend_percentage": round(trend * 100, 2),
            "trend_description": trend_description
        },
        "historical_baseline": {
            "avg_daily_revenue": round(base_daily_revenue, 2),
            "avg_daily_transactions": int(base_daily_transactions),
            "data_points": len(daily_data),
            "date_range": {
                "start": hist_start.strftime("%Y-%m-%d"),
                "end": hist_end.strftime("%Y-%m-%d")
            }
        },
        "model_used": "Statistical (moving average + trend analysis)",
        "forecasted_at": datetime.now().isoformat()
    }
