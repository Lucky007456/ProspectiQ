# 🚀 Quick Start Guide - InsightFlow CRM

## Step 1: Start Database (PostgreSQL + Redis)

```powershell
docker-compose up -d postgres redis
```

Wait 10 seconds for services to start.

## Step 2: Setup Backend

```powershell
cd backend
npm install
npx prisma migrate dev --name init
npx prisma generate
npm run prisma:seed
npm run dev
```

Backend running on **http://localhost:3000**

## Step 3: Setup ML Service (New Terminal)

```powershell
cd ml-service
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python -m app.main
```

ML Service running on **http://localhost:8000**

## Step 4: Setup Frontend (New Terminal)

```powershell
cd frontend
npm install
npm run dev
```

Frontend running on **http://localhost:5173**

## Step 5: Login

Open browser: **http://localhost:5173**

**Login credentials:**
- Email: `admin@insightflow.com`
- Password: `admin123`

## 🎯 Demo Flow

1. **Dashboard** - View real-time stats
2. **Log Walk-In** - See instant conversion prediction
3. **Submit Feedback** - AI sentiment analysis triggers
4. **View Customers** - See churn risk scores & segments
5. **Check Feedback** - Sentiment labels & key phrases

## ⚡ AI Features to Showcase

✅ **Sentiment Analysis** - Automatic on feedback submission
✅ **Churn Prediction** - Risk scoring for each customer
✅ **Customer Scoring** - VIP, At-Risk, Regular segments
✅ **Conversion Prediction** - Lead scoring on walk-ins  
✅ **Sales Forecasting** - Revenue predictions

## 🐛 Troubleshooting

**Database connection error?**
```powershell
docker-compose logs postgres
```

**ML Service not starting?**
```powershell
# Check Python version
python --version  # Should be 3.11+
```

**Frontend can't connect to backend?**
- Check backend is running on port 3000
- Check `.env` file in frontend folder

## 📊 Test Data

- 20 customers created
- 45+ walk-ins logged
- 35+ transactions recorded
- 12 feedback entries
- Mixed sentiment data

---

**Ready for Hackathon Demo! 🏆**
