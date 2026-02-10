# Quick Start Guide: Training ML Models with Kaggle Datasets

## 📚 Complete Process

### Step 1: Install ML Dependencies

```powershell
cd d:\hackathon\ml-service
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

This installs: scikit-learn, pandas, numpy, joblib

---

### Step 2: Download Kaggle Dataset (Choose One Method)

#### **Method A: Kaggle CLI (Recommended)**

```powershell
# Install Kaggle API
pip install kaggle

# Get API credentials:
# 1. Go to https://www.kaggle.com/account
# 2. Click "Create New API Token"
# 3. Save kaggle.json to C:\Users\<YourUsername>\.kaggle\

# Download dataset
kaggle datasets download -d blastchar/telco-customer-churn
Expand-Archive -Path telco-customer-churn.zip -DestinationPath datasets/
```

#### **Method B: Manual Download**

1. Visit: https://www.kaggle.com/datasets/blastchar/telco-customer-churn
2. Click "Download" (requires Kaggle login)
3. Extract ZIP to `d:\hackathon\ml-service\datasets\`

---

### Step 3: Prepare Your Dataset

Your CSV needs these columns (adjust names in train_models.py if different):

**For Churn Prediction:**
```
recency_days,frequency,monetary,tenure_days,negative_feedback_count,churn
45,3,250.50,120,1,0
90,1,100.00,30,3,1
```

**For Customer Scoring:**
```
walk_ins_count,transaction_count,total_spent,avg_order_value,tenure_days,customer_score
15,12,2400.50,200.00,365,85
3,2,150.00,75.00,45,35
```

---

### Step 4: Update train_models.py

Replace the synthetic data lines with your Kaggle dataset:

```python
# BEFORE (line ~45):
# FOR DEMO: Generate synthetic training data (replace with real Kaggle data)

# AFTER:
df = pd.read_csv('datasets/customer_churn.csv')

# Map your column names if different:
df = df.rename(columns={
    'CustomerID': 'customer_id',
    'DaysSinceLastPurchase': 'recency_days',
    'TotalPurchases': 'frequency',
    'AvgOrderValue': 'monetary',
    'AccountAge': 'tenure_days',
    'Complaints': 'negative_feedback_count',
    'Churned': 'churn'
})
```

---

### Step 5: Train Models (10-30 minutes)

```powershell
cd d:\hackathon\ml-service
.\venv\Scripts\Activate.ps1
python train_models.py
```

**Output:**
```
============================================================
ProspectiQ ML Model Training Pipeline
============================================================

[1/3] Training Churn Prediction Model...
  → Training RandomForest classifier...
  → Training accuracy: 0.892
  → Test accuracy: 0.876
  ✓ Saved: models/churn_model.pkl

[2/3] Training Customer Scoring Model...
  → Training GradientBoosting regressor...
  → Training MAE: 5.23
  → Test MAE: 6.14
  ✓ Saved: models/scoring_model.pkl

[3/3] Training Conversion Prediction Model...
  → Training RandomForest classifier...
  → Training accuracy: 0.845
  → Test accuracy: 0.831
  ✓ Saved: models/conversion_model.pkl

✓ Training Complete!
Models saved to: ml-service/models/
```

---

### Step 6: Restart ML Service

**If already running:** Stop & restart (Ctrl+C in terminal, then):

```powershell
cd d:\hackathon\ml-service
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

**You'll see:**
```
============================================================
🚀 ProspectiQ ML Service Starting...
============================================================
✓ Loaded churn prediction model
✓ Loaded customer scoring model
✓ Loaded conversion prediction model
============================================================
✓ ML Service Ready
============================================================
```

---

## 🎯 How It Works

1. **Training Phase** (offline, once)
   - Load Kaggle dataset
   - Train scikit-learn models
   - Save models as .pkl files

2. **Inference Phase** (real-time, production)
   - ML service loads .pkl files at startup
   - Uses trained models for predictions
   - Falls back to rule-based if model missing

3. **Architecture:**
   ```
   Frontend → Backend API → Database
                ↓
           ML Service (trained models) → Predictions
   ```

---

## 📊 Recommended Kaggle Datasets

| Use Case | Dataset | Link |
|----------|---------|------|
| Churn | Telco Customer Churn | https://www.kaggle.com/datasets/blastchar/telco-customer-churn |
| Churn | E-commerce Churn | https://www.kaggle.com/datasets/ankitverma2010/ecommerce-customer-churn-analysis-and-prediction |
| Scoring | Customer Segmentation | https://www.kaggle.com/datasets/abisheksudarshan/customer-segmentation |
| Scoring | E-commerce Behavior | https://www.kaggle.com/datasets/mkechinov/ecommerce-behavior-data-from-multi-category-store |
| Forecast | Store Sales | https://www.kaggle.com/datasets/manjeetsingh/retaildataset |
| Conversion | Retail Behavior | https://www.kaggle.com/datasets/uttamp/store-data |

---

## 🔄 Retrain Models Anytime

```powershell
# Update dataset
cp new_data.csv datasets/customer_churn.csv

# Retrain
python train_models.py

# Auto-reload (if using --reload flag)
# OR restart ML service manually
```

---

## 🧪 Test Trained Models

```powershell
# Test churn prediction
curl http://localhost:8000/api/ml/churn/predict -H "Content-Type: application/json" -d "{\"customer_id\":\"CUST001\"}"

# Test customer scoring
curl http://localhost:8000/api/ml/scoring/score -H "Content-Type: application/json" -d "{\"customer_id\":\"CUST001\"}"

# Test conversion prediction
curl http://localhost:8000/api/ml/conversion/predict -H "Content-Type: application/json" -d "{\"walk_in_id\":\"WALK001\"}"
```

---

## ⚡ Pro Tips

1. **Start with small datasets** (< 10k rows) for fast training during hackathon
2. **Use synthetic data first** to test pipeline (already in train_models.py)
3. **Feature engineering matters** - adjust columns in train_models.py
4. **Monitor accuracy** - Test score > 0.75 is good for demos
5. **Fallback works** - If no model, uses current rule-based logic

---

Need help? Check:
- `ml-service/datasets/README.md` - Dataset details
- `ml-service/train_models.py` - Training script
- `ml-service/app/utils/model_loader.py` - Model loading logic
