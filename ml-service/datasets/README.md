# Training Datasets

Place your Kaggle datasets here for offline model training.

## Recommended Kaggle Datasets for ProspectiQ

### 1. Customer Churn Prediction
- **Telco Customer Churn** - https://www.kaggle.com/datasets/blastchar/telco-customer-churn
- **E-commerce Customer Churn** - https://www.kaggle.com/datasets/ankitverma2010/ecommerce-customer-churn-analysis-and-prediction
- **Customer Churn Prediction 2020** - https://www.kaggle.com/datasets/shubh0799/churn-prediction

### 2. Customer Segmentation & Scoring
- **Customer Segmentation Dataset** - https://www.kaggle.com/datasets/abisheksudarshan/customer-segmentation
- **E-commerce Customer Behavior** - https://www.kaggle.com/datasets/mkechinov/ecommerce-behavior-data-from-multi-category-store
- **Retail Customer Analytics** - https://www.kaggle.com/datasets/regivm/retailtransactiondata

### 3. Sales Forecasting
- **Retail Sales Prediction** - https://www.kaggle.com/datasets/manjeetsingh/retaildataset
- **Store Sales Forecasting** - https://www.kaggle.com/competitions/store-sales-time-series-forecasting
- **Superstore Sales Dataset** - https://www.kaggle.com/datasets/vivek468/superstore-dataset-final

## How to Download from Kaggle

### Method 1: Kaggle CLI (Recommended)
```bash
# Install Kaggle CLI
pip install kaggle

# Configure API token (get from kaggle.com/account)
# Place kaggle.json in ~/.kaggle/ or C:\Users\<username>\.kaggle\

# Download dataset
kaggle datasets download -d blastchar/telco-customer-churn
unzip telco-customer-churn.zip -d datasets/
```

### Method 2: Direct Download
1. Go to dataset page on Kaggle
2. Click "Download" button
3. Extract ZIP to this `datasets/` folder

### Method 3: Kaggle API Link
```python
# In train_models.py, use direct link:
df = pd.read_csv('datasets/your_dataset.csv')
```

## Dataset Preparation

Your CSV should have these columns (adjust `train_models.py` if different):

**For Churn Model:**
- `recency_days` - Days since last purchase
- `frequency` - Number of purchases
- `monetary` - Average order value
- `tenure_days` - Days as customer
- `negative_feedback_count` - Complaints
- `churn` - Target (1=churned, 0=active)

**For Scoring Model:**
- `walk_ins_count` - Store visits
- `transaction_count` - Purchases
- `total_spent` - Lifetime value
- `avg_order_value` - Average purchase
- `tenure_days` - Customer lifetime
- `customer_score` - Target (0-100)

**For Conversion Model:**
- `interaction_duration` - Minutes in store
- `products_viewed` - Products browsed
- `is_existing_customer` - 1 or 0
- `historical_conversion_rate` - Past rate (0-1)
- `converted` - Target (1=purchased, 0=no)

## Training Process

1. Place CSV files in this folder
2. Update file paths in `train_models.py`
3. Run: `python train_models.py`
4. Models saved to `ml-service/models/`
5. Restart ML service to use new models
