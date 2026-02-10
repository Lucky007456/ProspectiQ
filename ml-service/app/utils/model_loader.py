"""
Model loader utility - Load pre-trained models at service startup
"""
import os
import joblib
from typing import Optional, Tuple, Any

# Get the ml-service root directory (two levels up from app/utils/)
MODEL_DIR = os.path.join(os.path.dirname(__file__), '..', '..', 'models')
MODEL_DIR = os.path.abspath(MODEL_DIR)  # Convert to absolute path

# Global model storage
_churn_model = None
_churn_scaler = None
_churn_features = None

_scoring_model = None
_scoring_scaler = None
_scoring_features = None

_conversion_model = None
_conversion_scaler = None
_conversion_features = None

_forecast_model = None
_forecast_scaler = None
_forecast_features = None
_historical_sales_data = None

def load_churn_model() -> Tuple[Optional[Any], Optional[Any], Optional[list]]:
    """Load churn prediction model, scaler, and feature list"""
    global _churn_model, _churn_scaler, _churn_features
    
    if _churn_model is None:
        try:
            model_path = os.path.join(MODEL_DIR, 'churn_model.pkl')
            scaler_path = os.path.join(MODEL_DIR, 'churn_scaler.pkl')
            features_path = os.path.join(MODEL_DIR, 'churn_features.pkl')
            
            if os.path.exists(model_path):
                _churn_model = joblib.load(model_path)
                _churn_scaler = joblib.load(scaler_path)
                _churn_features = joblib.load(features_path)
                print("✓ Loaded churn prediction model")
            else:
                print("ℹ Churn model not found. Using rule-based fallback.")
        except Exception as e:
            print(f"⚠ Failed to load churn model: {e}")
    
    return _churn_model, _churn_scaler, _churn_features

def load_scoring_model() -> Tuple[Optional[Any], Optional[Any], Optional[list]]:
    """Load customer scoring model, scaler, and feature list"""
    global _scoring_model, _scoring_scaler, _scoring_features
    
    if _scoring_model is None:
        try:
            model_path = os.path.join(MODEL_DIR, 'scoring_model.pkl')
            scaler_path = os.path.join(MODEL_DIR, 'scoring_scaler.pkl')
            features_path = os.path.join(MODEL_DIR, 'scoring_features.pkl')
            
            if os.path.exists(model_path):
                _scoring_model = joblib.load(model_path)
                _scoring_scaler = joblib.load(scaler_path)
                _scoring_features = joblib.load(features_path)
                print("✓ Loaded customer scoring model")
            else:
                print("ℹ Scoring model not found. Using rule-based fallback.")
        except Exception as e:
            print(f"⚠ Failed to load scoring model: {e}")
    
    return _scoring_model, _scoring_scaler, _scoring_features

def load_conversion_model() -> Tuple[Optional[Any], Optional[Any], Optional[list]]:
    """Load conversion prediction model, scaler, and feature list"""
    global _conversion_model, _conversion_scaler, _conversion_features
    
    if _conversion_model is None:
        try:
            model_path = os.path.join(MODEL_DIR, 'conversion_model.pkl')
            scaler_path = os.path.join(MODEL_DIR, 'conversion_scaler.pkl')
            features_path = os.path.join(MODEL_DIR, 'conversion_features.pkl')
            
            if os.path.exists(model_path):
                _conversion_model = joblib.load(model_path)
                _conversion_scaler = joblib.load(scaler_path)
                _conversion_features = joblib.load(features_path)
                print("✓ Loaded conversion prediction model")
            else:
                print("ℹ Conversion model not found. Using rule-based fallback.")
        except Exception as e:
            print(f"⚠ Failed to load conversion model: {e}")
    
    return _conversion_model, _conversion_scaler, _conversion_features

def load_forecast_model() -> Tuple[Optional[Any], Optional[Any], Optional[list], Optional[Any]]:
    """Load sales forecasting model, scaler, feature list, and historical data"""
    global _forecast_model, _forecast_scaler, _forecast_features, _historical_sales_data
    
    if _forecast_model is None:
        try:
            import pandas as pd
            model_path = os.path.join(MODEL_DIR, 'forecast_model.pkl')
            scaler_path = os.path.join(MODEL_DIR, 'forecast_scaler.pkl')
            features_path = os.path.join(MODEL_DIR, 'forecast_features.pkl')
            historical_path = os.path.join(MODEL_DIR, 'historical_daily_sales.csv')
            
            if os.path.exists(model_path):
                _forecast_model = joblib.load(model_path)
                _forecast_scaler = joblib.load(scaler_path)
                _forecast_features = joblib.load(features_path)
                if os.path.exists(historical_path):
                    _historical_sales_data = pd.read_csv(historical_path)
                    _historical_sales_data['date'] = pd.to_datetime(_historical_sales_data['date'])
                print("✓ Loaded sales forecasting model")
            else:
                print("ℹ Forecast model not found. Using statistical fallback.")
        except Exception as e:
            print(f"⚠ Failed to load forecast model: {e}")
    
    return _forecast_model, _forecast_scaler, _forecast_features, _historical_sales_data

def reload_models():
    """Force reload all models (call after retraining)"""
    global _churn_model, _churn_scaler, _churn_features
    global _scoring_model, _scoring_scaler, _scoring_features
    global _conversion_model, _conversion_scaler, _conversion_features
    global _forecast_model, _forecast_scaler, _forecast_features, _historical_sales_data
    
    _churn_model = None
    _churn_scaler = None
    _churn_features = None
    _scoring_model = None
    _scoring_scaler = None
    _scoring_features = None
    _conversion_model = None
    _conversion_scaler = None
    _conversion_features = None
    _forecast_model = None
    _forecast_scaler = None
    _forecast_features = None
    _historical_sales_data = None
    
    load_churn_model()
    load_scoring_model()
    load_conversion_model()
    load_forecast_model()
    
    print("✓ All models reloaded")
