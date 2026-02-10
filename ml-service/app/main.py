from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import sentiment, churn, forecast, scoring, conversion
import uvicorn

app = FastAPI(
    title="ProspectiQ ML Service",
    version="1.0.0",
    description="AI/ML microservice for ProspectiQ CRM"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load pre-trained models at startup
@app.on_event("startup")
async def startup_event():
    """Load ML models on service startup"""
    print("\n" + "="*60)
    print("🚀 ProspectiQ ML Service Starting...")
    print("="*60)
    from app.utils.model_loader import load_churn_model, load_scoring_model, load_conversion_model, load_forecast_model
    load_churn_model()
    load_scoring_model()
    load_conversion_model()
    load_forecast_model()
    print("="*60)
    print("✓ ML Service Ready")
    print("="*60 + "\n")

# Routes
app.include_router(sentiment.router, prefix="/api/sentiment", tags=["Sentiment Analysis"])
app.include_router(churn.router, prefix="/api/churn", tags=["Churn Prediction"])
app.include_router(forecast.router, prefix="/api/forecast", tags=["Sales Forecasting"])
app.include_router(scoring.router, prefix="/api/scoring", tags=["Customer Scoring"])
app.include_router(conversion.router, prefix="/api/conversion", tags=["Conversion Prediction"])

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "prospectiq-ml-service",
        "version": "1.0.0"
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
