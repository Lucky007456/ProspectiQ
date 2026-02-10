# Technology Stack
## InsightFlow - AI-Powered CRM

**Version:** 1.0  
**Date:** February 9, 2026  
**Author:** Lucky007456

---

## 📚 Table of Contents

1. [Overview](#overview)
2. [Frontend Stack](#frontend-stack)
3. [Backend Stack](#backend-stack)
4. [Database & Storage](#database--storage)
5. [AI/ML Stack](#aiml-stack)
6. [DevOps & Infrastructure](#devops--infrastructure)
7. [Third-Party Services](#third-party-services)
8. [Development Tools](#development-tools)
9. [Installation & Setup](#installation--setup)
10. [Environment Variables](#environment-variables)

---

## Overview

InsightFlow uses a modern, scalable tech stack optimized for rapid development and AI integration.

### Architecture Philosophy
- **Separation of Concerns:** Frontend, Backend, ML Service are independent
- **API-First:** RESTful APIs for all communication
- **Type Safety:** TypeScript throughout for fewer bugs
- **AI-Native:** ML models as first-class citizens
- **Cloud-Native:** Designed for serverless/containerized deployment

---

## Frontend Stack

### Core Framework

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2+ | UI framework |
| **TypeScript** | 5.0+ | Type safety |
| **Vite** | 5.0+ | Build tool & dev server |

**Installation:**
```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
```

---

### UI & Styling

| Technology | Version | Purpose |
|------------|---------|---------|
| **Tailwind CSS** | 3.4+ | Utility-first CSS |
| **shadcn/ui** | Latest | Component library |
| **Radix UI** | Latest | Headless UI primitives |
| **Lucide React** | Latest | Icon library |

**Installation:**
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# shadcn/ui setup
npx shadcn-ui@latest init

# Install components
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add form
npx shadcn-ui@latest add table
npx shadcn-ui@latest add select
npx shadcn-ui@latest add badge
```

---

### State Management & Data Fetching

| Technology | Version | Purpose |
|------------|---------|---------|
| **Zustand** | 4.5+ | Global state management |
| **TanStack Query** | 5.0+ | Server state & caching |
| **React Hook Form** | 7.50+ | Form handling |
| **Zod** | 3.22+ | Schema validation |

**Installation:**
```bash
npm install zustand @tanstack/react-query @tanstack/react-query-devtools
npm install react-hook-form @hookform/resolvers zod
```

**Example Store (Zustand):**
```typescript
// src/stores/authStore.ts
import { create } from 'zustand';

interface AuthState {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: async (email, password) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    set({ user: data.user, token: data.accessToken });
  },
  logout: () => set({ user: null, token: null }),
}));
```

---

### Data Visualization

| Technology | Version | Purpose |
|------------|---------|---------|
| **Recharts** | 2.10+ | Charts & graphs |
| **Tremor** | 3.15+ | Dashboard components |

**Installation:**
```bash
npm install recharts tremor
```

**Example Chart:**
```typescript
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const SalesForecastChart = ({ data }) => (
  <LineChart width={600} height={300} data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="date" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line type="monotone" dataKey="actual" stroke="#3b82f6" />
    <Line type="monotone" dataKey="predicted" stroke="#8b5cf6" strokeDasharray="5 5" />
  </LineChart>
);
```

---

### HTTP Client

| Technology | Version | Purpose |
|------------|---------|---------|
| **Axios** | 1.6+ | HTTP requests |

**Installation:**
```bash
npm install axios
```

**Configuration:**
```typescript
// src/lib/axios.ts
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (add auth token)
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor (handle errors)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
```

---

### Frontend Project Structure

```
frontend/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── layout/          # Layout components
│   │   ├── dashboard/       # Dashboard widgets
│   │   ├── customers/       # Customer components
│   │   └── shared/          # Shared components
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Customers.tsx
│   │   ├── WalkIns.tsx
│   │   ├── Feedback.tsx
│   │   ├── Disputes.tsx
│   │   └── Login.tsx
│   ├── hooks/               # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useCustomers.ts
│   │   └── useWalkIns.ts
│   ├── stores/              # Zustand stores
│   │   ├── authStore.ts
│   │   └── uiStore.ts
│   ├── lib/
│   │   ├── axios.ts         # Axios config
│   │   ├── utils.ts         # Utilities
│   │   └── constants.ts     # Constants
│   ├── types/               # TypeScript types
│   │   ├── customer.ts
│   │   ├── walkin.ts
│   │   └── api.ts
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Backend Stack

### Core Framework

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 20 LTS | Runtime |
| **Express.js** | 4.18+ | Web framework |
| **TypeScript** | 5.0+ | Type safety |

**Installation:**
```bash
mkdir backend && cd backend
npm init -y
npm install express cors helmet morgan dotenv
npm install -D typescript @types/node @types/express ts-node-dev
npx tsc --init
```

---

### Database ORM

| Technology | Version | Purpose |
|------------|---------|---------|
| **Prisma** | 5.0+ | ORM & migrations |

**Installation:**
```bash
npm install prisma @prisma/client
npx prisma init
```

**Prisma Schema Example:**
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Customer {
  id           String   @id @default(uuid())
  firstName    String   @map("first_name")
  lastName     String   @map("last_name")
  email        String   @unique
  phone        String?
  dateOfBirth  DateTime? @map("date_of_birth")
  createdAt    DateTime @default(now()) @map("created_at")
  updatedAt    DateTime @updatedAt @map("updated_at")
  
  walkIns      WalkIn[]
  transactions Transaction[]
  feedback     Feedback[]
  disputes     Dispute[]
  
  @@map("customers")
}

model WalkIn {
  id              String   @id @default(uuid())
  customerId      String?  @map("customer_id")
  visitDate       DateTime @default(now()) @map("visit_date")
  source          String?
  purpose         String?
  durationMinutes Int?     @map("duration_minutes")
  outcome         String?
  notes           String?
  createdAt       DateTime @default(now()) @map("created_at")
  
  customer        Customer? @relation(fields: [customerId], references: [id])
  
  @@map("walk_ins")
}
```

**Generate Prisma Client:**
```bash
npx prisma generate
npx prisma migrate dev --name init
```

---

### Validation & Authentication

| Technology | Version | Purpose |
|------------|---------|---------|
| **Zod** | 3.22+ | Request validation |
| **jsonwebtoken** | 9.0+ | JWT auth |
| **bcryptjs** | 2.4+ | Password hashing |

**Installation:**
```bash
npm install zod jsonwebtoken bcryptjs
npm install -D @types/jsonwebtoken @types/bcryptjs
```

**Example Middleware:**
```typescript
// src/middleware/validate.ts
import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';

export const validate = (schema: AnyZodObject) => 
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Validation failed',
            details: error.errors,
          },
        });
      }
      next(error);
    }
  };

// src/middleware/auth.ts
import jwt from 'jsonwebtoken';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'No token provided' },
    });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: { code: 'INVALID_TOKEN', message: 'Token is invalid or expired' },
    });
  }
};
```

---

### Backend Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── customer.routes.ts
│   │   ├── walkin.routes.ts
│   │   ├── feedback.routes.ts
│   │   └── ai.routes.ts
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── customer.controller.ts
│   │   └── walkin.controller.ts
│   ├── services/
│   │   ├── customer.service.ts
│   │   ├── walkin.service.ts
│   │   ├── ai.service.ts
│   │   └── notification.service.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── validate.ts
│   │   ├── errorHandler.ts
│   │   └── rateLimit.ts
│   ├── utils/
│   │   ├── logger.ts
│   │   ├── jwt.ts
│   │   └── encryption.ts
│   ├── types/
│   │   └── express.d.ts
│   ├── config/
│   │   └── database.ts
│   ├── app.ts
│   └── server.ts
├── .env.example
├── .eslintrc.json
├── package.json
└── tsconfig.json
```

---

## Database & Storage

### Primary Database

| Technology | Version | Purpose |
|------------|---------|---------|
| **PostgreSQL** | 15+ | Relational database |
| **Neon** / **Supabase** | - | Managed PostgreSQL hosting |

**Connection:**
```bash
# .env
DATABASE_URL="postgresql://user:password@host:5432/insightflow?schema=public"
```

---

### Caching

| Technology | Version | Purpose |
|------------|---------|---------|
| **Redis** | 7.0+ | Cache & session store |
| **Upstash Redis** | - | Serverless Redis (optional) |

**Installation:**
```bash
npm install redis
```

**Configuration:**
```typescript
// src/config/redis.ts
import { createClient } from 'redis';

const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

redisClient.on('error', (err) => console.error('Redis error:', err));

export const connectRedis = async () => {
  await redisClient.connect();
  console.log('Redis connected');
};

export default redisClient;
```

---

### File Storage (Optional)

| Technology | Purpose |
|------------|---------|
| **AWS S3** / **Cloudinary** | Store receipts, documents |

---

## AI/ML Stack

### ML Framework

| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.11+ | ML runtime |
| **FastAPI** | 0.110+ | ML API server |
| **Pydantic** | 2.0+ | Data validation |
| **Uvicorn** | 0.27+ | ASGI server |

**Installation:**
```bash
mkdir ml-service && cd ml-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install fastapi uvicorn pydantic python-dotenv
```

---

### Machine Learning Libraries

| Technology | Version | Purpose |
|------------|---------|---------|
| **scikit-learn** | 1.4+ | ML models (classification, clustering) |
| **pandas** | 2.2+ | Data manipulation |
| **numpy** | 1.26+ | Numerical computing |
| **joblib** | 1.3+ | Model serialization |
| **Prophet** | 1.1+ | Time-series forecasting |
| **XGBoost** | 2.0+ | Gradient boosting (conversion prediction) |

**Installation:**
```bash
pip install scikit-learn pandas numpy joblib prophet xgboost
```

---

### NLP & Sentiment Analysis

| Technology | Version | Purpose |
|------------|---------|---------|
| **OpenAI Python SDK** | 1.10+ | GPT-4 API for sentiment |
| **VADER Sentiment** | 3.3+ | Fallback sentiment analysis |
| **TextBlob** | 0.17+ | Alternative NLP |

**Installation:**
```bash
pip install openai vaderSentiment textblob
```

---

### ML Service Structure

```
ml-service/
├── app/
│   ├── api/
│   │   ├── routes/
│   │   │   ├── sentiment.py
│   │   │   ├── churn.py
│   │   │   ├── forecast.py
│   │   │   └── scoring.py
│   │   └── deps.py
│   ├── models/
│   │   ├── churn_model.pkl
│   │   ├── conversion_model.pkl
│   │   └── scaler.pkl
│   ├── services/
│   │   ├── sentiment_service.py
│   │   ├── churn_service.py
│   │   ├── forecast_service.py
│   │   └── scoring_service.py
│   ├── schemas/
│   │   ├── sentiment.py
│   │   ├── churn.py
│   │   └── forecast.py
│   ├── utils/
│   │   ├── feature_engineering.py
│   │   ├── preprocessing.py
│   │   └── logger.py
│   ├── config.py
│   └── main.py
├── notebooks/
│   ├── train_churn_model.ipynb
│   ├── train_conversion_model.ipynb
│   └── sales_forecasting.ipynb
├── requirements.txt
├── Dockerfile
└── .env.example
```

**FastAPI Main File:**
```python
# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import sentiment, churn, forecast, scoring

app = FastAPI(title="InsightFlow ML Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sentiment.router, prefix="/api/sentiment", tags=["Sentiment"])
app.include_router(churn.router, prefix="/api/churn", tags=["Churn"])
app.include_router(forecast.router, prefix="/api/forecast", tags=["Forecast"])
app.include_router(scoring.router, prefix="/api/scoring", tags=["Scoring"])

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "ml-service"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

---

## DevOps & Infrastructure

### Deployment Platforms

| Service | Purpose | Free Tier |
|---------|---------|-----------|
| **Vercel** | Frontend hosting | ✅ Yes |
| **Railway** | Backend + Database + ML service | $5 credit |
| **Neon** | PostgreSQL database | ✅ Yes |
| **Render** | Alternative backend hosting | ✅ Yes |

---

### Containerization

| Technology | Version | Purpose |
|------------|---------|---------|
| **Docker** | 24+ | Containerization |
| **Docker Compose** | 2.0+ | Local development |

**Dockerfile (ML Service):**
```dockerfile
# Dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY . .

# Expose port
EXPOSE 8000

# Run application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Docker Compose (Local Development):**
```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: insightflow
      POSTGRES_PASSWORD: password
      POSTGRES_DB: insightflow
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7
    ports:
      - "6379:6379"

  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://insightflow:password@postgres:5432/insightflow
      REDIS_URL: redis://redis:6379
    depends_on:
      - postgres
      - redis

  ml-service:
    build: ./ml-service
    ports:
      - "8000:8000"
    environment:
      OPENAI_API_KEY: ${OPENAI_API_KEY}

volumes:
  postgres_data:
```

---

### CI/CD

| Technology | Purpose |
|------------|---------|
| **GitHub Actions** | Automated testing & deployment |

**Workflow Example:**
```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: cd frontend && npm install
      - run: cd frontend && npm test
      - run: cd frontend && npm run build

  test-backend:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: password
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: cd backend && npm install
      - run: cd backend && npm test
      - run: cd backend && npm run build

  deploy:
    needs: [test-frontend, test-backend]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to production
        run: echo "Deploying..."
```

---

## Third-Party Services

### AI & ML

| Service | Purpose | Pricing |
|---------|---------|---------|
| **OpenAI API** | Sentiment analysis (GPT-4) | $0.03 per 1K tokens |
| **Hugging Face** | Host custom models (optional) | Free tier available |

**OpenAI Setup:**
```bash
npm install openai  # Node.js
pip install openai  # Python
```

```typescript
// Backend
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const analyzeSentiment = async (text: string) => {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: 'Analyze sentiment and return JSON with score (-1 to 1) and label.',
      },
      { role: 'user', content: text },
    ],
    temperature: 0.3,
  });
  
  return JSON.parse(response.choices[0].message.content);
};
```

---

### Notifications

| Service | Purpose | Pricing |
|---------|---------|---------|
| **Resend** | Email notifications | 3,000 emails/month free |
| **SendGrid** | Email alternative | 100 emails/day free |
| **Twilio** | SMS notifications | Pay per SMS (~$0.0075/SMS) |

**Installation:**
```bash
npm install resend twilio
```

---

### Monitoring & Analytics

| Service | Purpose | Free Tier |
|---------|---------|-----------|
| **Sentry** | Error tracking | ✅ 5K events/month |
| **LogTail** | Log aggregation | ✅ 1GB/month |
| **PostHog** | Product analytics | ✅ 1M events/month |

---

## Development Tools

### Code Quality

| Tool | Purpose |
|------|---------|
| **ESLint** | JavaScript/TypeScript linting |
| **Prettier** | Code formatting |
| **Husky** | Git hooks |
| **lint-staged** | Run linters on staged files |

**Installation:**
```bash
npm install -D eslint prettier husky lint-staged
npx husky init
```

**.eslintrc.json:**
```json
{
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react-hooks/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint", "react-hooks"],
  "rules": {
    "no-console": "warn",
    "@typescript-eslint/no-unused-vars": "error"
  }
}
```

---

### Testing

| Tool | Purpose |
|------|---------|
| **Vitest** | Unit testing (frontend) |
| **Jest** | Unit testing (backend) |
| **Supertest** | API integration testing |
| **Playwright** | E2E testing |

**Installation:**
```bash
npm install -D vitest @vitest/ui jsdom
npm install -D jest @types/jest ts-jest supertest @types/supertest
npm install -D @playwright/test
```

---

### API Development

| Tool | Purpose |
|------|---------|
| **Postman** | API testing |
| **Thunder Client** | VS Code API client |
| **Swagger UI** | API documentation |

---

## Installation & Setup

### Prerequisites

```bash
# Check versions
node --version    # v20+
npm --version     # v10+
python --version  # 3.11+
docker --version  # 24+
```

---

### Quick Start (Local Development)

```bash
# 1. Clone repository
git clone https://github.com/yourusername/insightflow.git
cd insightflow

# 2. Setup environment variables
cp .env.example .env
# Edit .env with your keys

# 3. Start infrastructure (Docker)
docker-compose up -d postgres redis

# 4. Setup backend
cd backend
npm install
npx prisma migrate dev
npm run dev

# 5. Setup ML service
cd ../ml-service
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app/main.py

# 6. Setup frontend
cd ../frontend
npm install
npm run dev
```

**Access:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- ML Service: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## Environment Variables

### Backend (.env)

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/insightflow"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this"
JWT_EXPIRY="