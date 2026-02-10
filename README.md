# ProspectiQ - AI-Powered CRM

**30-Hour Hackathon Sprint**

An AI-powered Customer Relationship Management system with predictive analytics, sentiment analysis, churn prediction, and sales forecasting.

## 🎯 Features

### Core CRM
- ✅ Customer Management
- ✅ Walk-in Tracking
- ✅ Feedback & Reviews
- ✅ Dispute Management
- ✅ Transaction Tracking

### AI-Powered
- ✅ **Sentiment Analysis** (GPT-4 + VADER)
- ✅ **Churn Prediction** (Risk scoring + recommendations)
- ✅ **Customer Scoring & Segmentation** (VIP, At-Risk, etc.)
- ✅ **Sales Forecasting** (Time-series forecasting)
- ✅ **Conversion Prediction** (Lead scoring)

### Dashboards
- Sales Rep Dashboard
- Manager Dashboard
- Customer Success Dashboard

## 🏗️ Architecture

```
├── frontend/          # React + TypeScript + Tailwind
├── backend/           # Node.js + Express + Prisma
├── ml-service/        # Python + FastAPI + ML models
└── docker-compose.yml # Local development
```

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- PostgreSQL 15+
- Redis 7+ (optional but recommended)

### 1. Setup Database

```bash
# Start PostgreSQL & Redis with Docker
docker-compose up -d postgres redis
```

Or use a hosted PostgreSQL service (Neon, Supabase):
- Create a database named `insightflow`
- Copy connection string

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your DATABASE_URL and secrets

# Run Prisma migrations
npx prisma migrate dev

# Generate Prisma Client
npx prisma generate

# Seed database (optional)
npm run prisma:seed

# Start backend
npm run dev
```

Backend runs on `http://localhost:3000`

### 3. ML Service Setup

```bash
cd ml-service

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Add your OPENAI_API_KEY and DATABASE_URL

# Start ML service
python -m app.main
```

ML Service runs on `http://localhost:8000`

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:3000/api" > .env

# Start frontend
npm run dev
```

Frontend runs on `http://localhost:5173`

## 📚 API Documentation

### Backend API
- Base URL: `http://localhost:3000/api`
- Health Check: `GET /health`

**Endpoints:**
- `POST /api/auth/login` - Login
- `GET /api/customers` - List customers
- `POST /api/walk-ins` - Log walk-in
- `POST /api/feedback` - Submit feedback
- `GET /api/analytics/dashboard` - Dashboard stats

### ML Service API
- Base URL: `http://localhost:8000/api`
- Health Check: `GET /health`

**Endpoints:**
- `POST /api/sentiment/analyze` - Analyze sentiment
- `POST /api/churn/predict` - Predict churn
- `POST /api/forecast/sales` - Forecast sales
- `POST /api/scoring/customer` - Score customer
- `POST /api/conversion/predict` - Predict conversion

## 🎬 Demo Flow (Hackathon Presentation)

1. **Login** → Show dashboard with real-time stats
2. **Log Walk-in** → Conversion prediction appears instantly
3. **Submit Feedback** → AI sentiment analysis + alert triggers
4. **View Customers** → Churn risk scores with recommendations
5. **Sales Forecast** → Chart showing predicted vs actual revenue
6. **Customer Segments** → VIP, At-Risk, Regular, New, Dormant

## 🧪 Testing

### Create Test Data

```bash
cd backend
npm run prisma:seed
```

### Test ML Endpoints

```bash
# Test sentiment analysis
curl -X POST http://localhost:8000/api/sentiment/analyze \
  -H "Content-Type: application/json" \
  -d '{"feedback_id":"test","text":"Great service!","rating":5}'

# Test churn prediction
curl -X POST http://localhost:8000/api/churn/predict \
  -H "Content-Type: application/json" \
  -d '{"customer_id":"<customer-id>"}'
```

## 📦 Database Schema

Key tables:
- `customers` - Customer information
- `walk_ins` - Visit tracking
- `transactions` - Sales records
- `feedback` - Reviews with sentiment
- `disputes` - Issue tracking
- `customer_scores` - AI-generated scores
- `churn_predictions` - Churn risk predictions
- `sales_forecasts` - Revenue predictions

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS + shadcn/ui
- TanStack Query + Zustand
- Recharts (charts)

**Backend:**
- Node.js + Express + TypeScript
- Prisma ORM
- PostgreSQL
- Redis (caching)

**ML Service:**
- Python 3.11 + FastAPI
- OpenAI GPT-4 API
- VADER Sentiment
- NumPy + Pandas
- AsyncPG

## 🚢 Deployment

### Recommended Services
- **Frontend:** Vercel (free)
- **Backend:** Railway ($5 credit)
- **ML Service:** Railway / Render
- **Database:** Neon / Supabase (free tier)
- **Redis:** Upstash (free tier)

### Environment Variables

**Backend `.env`:**
```env
DATABASE_URL="postgresql://..."
JWT_SECRET="your-secret"
ML_SERVICE_URL="https://your-ml-service.railway.app"
OPENAI_API_KEY="sk-..."
```

**Frontend `.env`:**
```env
VITE_API_URL="https://your-backend.railway.app/api"
```

## 🎯 30-Hour Timeline

| Hours | Phase | Status |
|-------|-------|--------|
| 0-3 | Setup & Infrastructure | ✅ Complete |
| 3-8 | Core CRM Features | ✅ Complete |
| 8-12 | ML Service & AI Features | ✅ Complete |
| 12-18 | Frontend Pages & UI | 🔄 In Progress |
| 18-24 | Dashboards & Charts | ⏳ Pending |
| 24-28 | Integration & Testing | ⏳ Pending |
| 28-30 | Polish & Demo Prep | ⏳ Pending |

## 📞 Support

For issues during hackathon:
1. Check logs: `docker-compose logs`
2. Verify database connection
3. Ensure all services are running
4. Check CORS settings if API fails

## 📄 License

MIT License - Built for hackathon, open for learning!

---

**Built with ❤️ in 30 hours by Lucky007456**
