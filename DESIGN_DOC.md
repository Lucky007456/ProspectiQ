# Design Document
## InsightFlow - AI-Powered CRM

**Version:** 1.0  
**Date:** February 9, 2026  
**Author:** Lucky007456

---

## 1. System Architecture

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Web App    │  │  Mobile Web  │  │   Admin      │         │
│  │   (React)    │  │  (Responsive)│  │   Portal     │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTPS / REST API
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      API GATEWAY LAYER                          │
│                                                                 │
│              Node.js + Express + TypeScript                     │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │   Auth   │  │   CRM    │  │Analytics │  │   AI     │      │
│  │  Service │  │  Service │  │ Service  │  │ Gateway  │      │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │
└─────────┬──────────────┬──────────────┬──────────────┬─────────┘
          │              │              │              │
          ▼              ▼              ▼              ▼
┌──────────────┐  ┌──────────────────────────┐  ┌──────────────┐
│   Database   │  │    Cache Layer           │  │  AI/ML       │
│              │  │                          │  │  Service     │
│  PostgreSQL  │  │     Redis                │  │              │
│              │  │  - Session Store         │  │  Python +    │
│  - Customers │  │  - API Cache             │  │  FastAPI     │
│  - Walk-ins  │  │  - Rate Limiting         │  │              │
│  - Feedback  │  │                          │  │  - Sentiment │
│  - Trans.    │  └──────────────────────────┘  │  - Scoring   │
│  - Disputes  │                                │  - Churn     │
│              │                                │  - Forecast  │
└──────────────┘                                └──────┬───────┘
                                                       │
                                                       ▼
                                              ┌──────────────────┐
                                              │  External APIs   │
                                              │                  │
                                              │  - OpenAI GPT-4  │
                                              │  - Twilio SMS    │
                                              │  - SendGrid      │
                                              └──────────────────┘
```

---

### 1.2 Component Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Presentation Layer                     │  │
│  │  - React Components  - UI Library (shadcn/ui)            │  │
│  │  - Tailwind CSS      - Chart Components (Recharts)       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    State Management                       │  │
│  │  - Zustand (Global State)                                │  │
│  │  - React Query (Server State & Caching)                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    API Client Layer                       │  │
│  │  - Axios HTTP Client  - API Request/Response Handlers    │  │
│  │  - Error Handling     - Request Interceptors             │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ REST API (JSON)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         BACKEND                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    API Routes Layer                       │  │
│  │  - Express Router  - Request Validation (Zod)            │  │
│  │  - Middleware      - Error Handlers                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   Controller Layer                        │  │
│  │  - Request Handling  - Response Formatting               │  │
│  │  - Business Logic    - Validation                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Service Layer                          │  │
│  │  - CRM Service       - Analytics Service                 │  │
│  │  - Customer Service  - Notification Service              │  │
│  │  - AI Service Proxy  - Email/SMS Service                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   Data Access Layer                       │  │
│  │  - Prisma ORM        - Query Builders                    │  │
│  │  - Repositories      - Database Transactions             │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────���────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────���
│                      AI/ML SERVICE                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    FastAPI Routes                         │  │
│  │  - /predict/sentiment    - /predict/churn                │  │
│  │  - /predict/conversion   - /forecast/sales               │  │
│  │  - /score/customer       - /segment/customers            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    ML Pipeline                            │  │
│  │  - Data Preprocessing   - Feature Engineering            │  │
│  │  - Model Loading        - Prediction Logic               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Model Storage                          │  │
│  │  - Trained Models (PKL)  - Model Versioning              │  │
│  │  - Feature Scalers       - Model Metadata                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Database Design

### 2.1 Entity Relationship Diagram (ERD)

```
┌─────────────────┐          ┌─────────────────┐          ┌─────────────────┐
│    CUSTOMERS    │          │     STAFF       │          │   LOCATIONS     │
├─────────────────┤          ├─────────────────┤          ├─────────────────┤
│ *customer_id PK │◄────┐    │ *staff_id PK    │◄────┐    │ *location_id PK │
│  first_name     │     │    │  name           │     │    │  name           │
│  last_name      │     │    │  email          │     │    │  address        │
│  email          │     │    │  role           │     │    │  phone          │
│  phone          │     │    │  location_id FK │─────┘    │  manager_id FK  │
│  date_of_birth  │     │    │  is_active      │          │  is_active      │
│  created_at     │     │    └─────────────────┘          └─────────────────┘
└─────────────────┘     │
        │               │
        │               │
        ▼               │
┌─────────────────┐     │
│    WALK_INS     │     │
├─────────────────┤     │
│ *walk_in_id PK  │     │
│  customer_id FK │─────┘
│  visit_date     │
│  source         │
│  purpose        │
│  staff_id FK    │─────┐
│  duration_min   │     │
│  outcome        │     │
│  notes          │     │
│  location_id FK │     │
└─────────────────┘     │
        │               │
        │               │
        ▼               │
┌─────────────────┐     │
│  TRANSACTIONS   │     │
├─────────────────┤     │
│*transaction_id PK│    │
│ customer_id FK  │─────┤
│ transaction_date│     │
│ total_amount    │     │
│ payment_method  │     │
│ staff_id FK     │─────┘
│ location_id FK  │
│ walk_in_id FK   │
└─────────────────┘
        │
        │
        ▼
┌─────────────────┐
│TRANSACTION_ITEMS│
├─────────────────┤
│ *item_id PK     │
│ transaction_id FK│
│ product_id FK   │
│ quantity        │
│ unit_price      │
│ total_price     │
└─────────────────┘
        │
        │
        ▼
┌─────────────────┐
│    PRODUCTS     │
├─────────────────┤
│ *product_id PK  │
│  name           │
│  description    │
│  category       │
│  price          │
│  cost           │
│  stock_quantity │
│  is_active      │
└─────────────────┘


┌─────────────────┐          ┌─────────────────┐
│    FEEDBACK     │          │    DISPUTES     │
├─────────────────┤          ├─────────────────┤
│ *feedback_id PK │          │ *dispute_id PK  │
│  customer_id FK │          │  customer_id FK │
│  transaction_id │          │  transaction_id │
│  rating         │          │  dispute_type   │
│  review_text    │          │  description    │
│  feedback_type  │          │  priority       │
│  channel        │          │  status         │
│  created_at     │          │  assigned_to FK │
│  sentiment_score│◄─────AI  │  created_at     │
│  sentiment_label│          │  resolved_at    │
│  key_phrases    │          │  resolution     │
└─────────────────┘          └─────────────────┘


┌──────────────────────┐     ┌──────────────────────┐
│  CUSTOMER_SCORES     │     │  CHURN_PREDICTIONS   │
├──────────────────────┤     ├──────────────────────┤
│ *score_id PK         │     │ *prediction_id PK    │
│  customer_id FK      │◄──┐ │  customer_id FK      │◄──┐
│  engagement_score    │   │ │  churn_probability   │   │
│  value_score         │   │ │  risk_level          │   │
│  loyalty_score       │   │ │  risk_factors        │   │
│  overall_score       │   │ │  recommended_actions │   │
│  segment             │   │ │  predicted_at        │   │
│  calculated_at       │   │ │  valid_until         │   │
└──────────────────────┘   │ └──────────────────────┘   │
                           │                            │
                     AI GENERATED                  AI GENERATED


┌──────────────────────┐     ┌──────────────────────┐
│  SALES_FORECASTS     │     │ CONVERSION_PREDICT   │
├──────────────────────┤     ├──────────────────────┤
│ *forecast_id PK      │     │ *prediction_id PK    │
│  period_start        │     │  walk_in_id FK       │
│  period_end          │     │  customer_id FK      │
│  predicted_revenue   │     │  conversion_prob     │
│  predicted_txn_count │     │  predicted_value     │
│  confidence_level    │     │  recommended_products│
│  model_version       │     │  best_approach       │
│  created_at          │     │  predicted_at        │
│  actual_revenue      │     └──────────────────────┘
└──────────────────────┘              ▲
         ▲                            │
         │                      AI GENERATED
   AI GENERATED


┌─────────────────┐
│  NOTIFICATIONS  │
├─────────────────┤
│*notification_id │
│ customer_id FK  │
│ type            │
│ channel         │
│ title           │
│ message         │
│ scheduled_at    │
│ sent_at         │
│ status          │
│ ai_optimized    │
│ trigger_reason  │
└─────────────────┘
```

---

### 2.2 Database Schema (PostgreSQL)

#### Core Tables

```sql
-- Customers Table
CREATE TABLE customers (
    customer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    gender VARCHAR(20),
    address JSONB,
    customer_type VARCHAR(50) DEFAULT 'Individual',
    source VARCHAR(100),
    preferred_contact VARCHAR(50) DEFAULT 'Email',
    tags TEXT[],
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_phone ON customers(phone);
CREATE INDEX idx_customers_created ON customers(created_at);

-- Walk-ins Table
CREATE TABLE walk_ins (
    walk_in_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(customer_id) ON DELETE CASCADE,
    visit_date TIMESTAMP NOT NULL DEFAULT NOW(),
    source VARCHAR(100),
    purpose VARCHAR(255),
    staff_id UUID REFERENCES staff(staff_id),
    duration_minutes INTEGER,
    outcome VARCHAR(50) CHECK (outcome IN ('Converted', 'Follow-up', 'Lost')),
    notes TEXT,
    location_id UUID REFERENCES locations(location_id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_walkins_customer ON walk_ins(customer_id);
CREATE INDEX idx_walkins_date ON walk_ins(visit_date);
CREATE INDEX idx_walkins_outcome ON walk_ins(outcome);

-- Transactions Table
CREATE TABLE transactions (
    transaction_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(customer_id) ON DELETE SET NULL,
    transaction_date TIMESTAMP NOT NULL DEFAULT NOW(),
    total_amount DECIMAL(10, 2) NOT NULL,
    discount_applied DECIMAL(10, 2) DEFAULT 0,
    payment_method VARCHAR(50),
    staff_id UUID REFERENCES staff(staff_id),
    location_id UUID REFERENCES locations(location_id),
    walk_in_id UUID REFERENCES walk_ins(walk_in_id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_transactions_customer ON transactions(customer_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_transactions_amount ON transactions(total_amount);

-- Transaction Items Table
CREATE TABLE transaction_items (
    item_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID REFERENCES transactions(transaction_id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(product_id),
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_items_transaction ON transaction_items(transaction_id);

-- Products Table
CREATE TABLE products (
    product_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL,
    cost DECIMAL(10, 2),
    stock_quantity INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_active ON products(is_active);

-- Feedback Table
CREATE TABLE feedback (
    feedback_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(customer_id) ON DELETE CASCADE,
    transaction_id UUID REFERENCES transactions(transaction_id),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT,
    feedback_type VARCHAR(50),
    channel VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW(),
    -- AI Generated Fields
    sentiment_score DECIMAL(3, 2),
    sentiment_label VARCHAR(20) CHECK (sentiment_label IN ('Positive', 'Neutral', 'Negative')),
    key_phrases TEXT[]
);

CREATE INDEX idx_feedback_customer ON feedback(customer_id);
CREATE INDEX idx_feedback_rating ON feedback(rating);
CREATE INDEX idx_feedback_sentiment ON feedback(sentiment_label);

-- Disputes Table
CREATE TABLE disputes (
    dispute_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(customer_id) ON DELETE CASCADE,
    transaction_id UUID REFERENCES transactions(transaction_id),
    dispute_type VARCHAR(50),
    description TEXT NOT NULL,
    priority VARCHAR(20) CHECK (priority IN ('Low', 'Medium', 'High', 'Critical')),
    status VARCHAR(50) CHECK (status IN ('Open', 'In Progress', 'Resolved', 'Escalated', 'Closed')),
    assigned_to UUID REFERENCES staff(staff_id),
    created_at TIMESTAMP DEFAULT NOW(),
    resolved_at TIMESTAMP,
    resolution_notes TEXT,
    resolution_type VARCHAR(50),
    customer_satisfaction INTEGER CHECK (customer_satisfaction BETWEEN 1 AND 5)
);

CREATE INDEX idx_disputes_customer ON disputes(customer_id);
CREATE INDEX idx_disputes_status ON disputes(status);
CREATE INDEX idx_disputes_priority ON disputes(priority);

-- Staff Table
CREATE TABLE staff (
    staff_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) CHECK (role IN ('Admin', 'Manager', 'Sales Rep', 'Support')),
    location_id UUID REFERENCES locations(location_id),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_staff_email ON staff(email);
CREATE INDEX idx_staff_role ON staff(role);

-- Locations Table
CREATE TABLE locations (
    location_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    address JSONB,
    phone VARCHAR(20),
    manager_id UUID REFERENCES staff(staff_id),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### AI-Generated Tables

```sql
-- Customer Scores Table
CREATE TABLE customer_scores (
    score_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(customer_id) ON DELETE CASCADE,
    engagement_score DECIMAL(5, 2) CHECK (engagement_score BETWEEN 0 AND 100),
    value_score DECIMAL(5, 2) CHECK (value_score BETWEEN 0 AND 100),
    loyalty_score DECIMAL(5, 2) CHECK (loyalty_score BETWEEN 0 AND 100),
    overall_score DECIMAL(5, 2) CHECK (overall_score BETWEEN 0 AND 100),
    segment VARCHAR(50) CHECK (segment IN ('VIP', 'Regular', 'At-Risk', 'New', 'Dormant')),
    factors JSONB,
    calculated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_scores_customer ON customer_scores(customer_id);
CREATE INDEX idx_scores_segment ON customer_scores(segment);
CREATE INDEX idx_scores_overall ON customer_scores(overall_score);

-- Churn Predictions Table
CREATE TABLE churn_predictions (
    prediction_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(customer_id) ON DELETE CASCADE,
    churn_probability DECIMAL(3, 2) CHECK (churn_probability BETWEEN 0 AND 1),
    risk_level VARCHAR(20) CHECK (risk_level IN ('Low', 'Medium', 'High', 'Critical')),
    risk_factors JSONB,
    recommended_actions JSONB,
    predicted_at TIMESTAMP DEFAULT NOW(),
    valid_until TIMESTAMP NOT NULL
);

CREATE INDEX idx_churn_customer ON churn_predictions(customer_id);
CREATE INDEX idx_churn_risk ON churn_predictions(risk_level);
CREATE INDEX idx_churn_valid ON churn_predictions(valid_until);

-- Sales Forecasts Table
CREATE TABLE sales_forecasts (
    forecast_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    predicted_revenue DECIMAL(12, 2) NOT NULL,
    predicted_transactions INTEGER,
    confidence_level DECIMAL(3, 2),
    model_version VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW(),
    actual_revenue DECIMAL(12, 2),
    accuracy DECIMAL(5, 2)
);

CREATE INDEX idx_forecasts_period ON sales_forecasts(period_start, period_end);

-- Conversion Predictions Table
CREATE TABLE conversion_predictions (
    prediction_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    walk_in_id UUID REFERENCES walk_ins(walk_in_id) ON DELETE CASCADE,
    customer_id UUID REFERENCES customers(customer_id),
    conversion_probability DECIMAL(3, 2) CHECK (conversion_probability BETWEEN 0 AND 1),
    predicted_value DECIMAL(10, 2),
    recommended_products JSONB,
    best_approach TEXT,
    predicted_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_conversion_walkin ON conversion_predictions(walk_in_id);
CREATE INDEX idx_conversion_prob ON conversion_predictions(conversion_probability);

-- Notifications Table
CREATE TABLE notifications (
    notification_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(customer_id) ON DELETE CASCADE,
    type VARCHAR(50) CHECK (type IN ('Promotional', 'Reminder', 'Alert', 'Follow-up')),
    channel VARCHAR(50) CHECK (channel IN ('Email', 'SMS', 'Push', 'WhatsApp')),
    title VARCHAR(255),
    message TEXT NOT NULL,
    scheduled_at TIMESTAMP NOT NULL,
    sent_at TIMESTAMP,
    status VARCHAR(50) CHECK (status IN ('Pending', 'Sent', 'Delivered', 'Failed', 'Read')),
    ai_optimized BOOLEAN DEFAULT FALSE,
    trigger_reason VARCHAR(255),
    campaign_id UUID,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_customer ON notifications(customer_id);
CREATE INDEX idx_notifications_status ON notifications(status);
CREATE INDEX idx_notifications_scheduled ON notifications(scheduled_at);
```

---

## 3. API Design

### 3.1 RESTful API Endpoints

#### Authentication Endpoints

```
POST   /api/auth/register          # Register new user
POST   /api/auth/login             # Login user
POST   /api/auth/logout            # Logout user
POST   /api/auth/refresh           # Refresh access token
GET    /api/auth/me                # Get current user info
```

#### Customer Endpoints

```
GET    /api/customers              # List all customers (with pagination/filters)
POST   /api/customers              # Create new customer
GET    /api/customers/:id          # Get customer by ID
PUT    /api/customers/:id          # Update customer
DELETE /api/customers/:id          # Delete customer
GET    /api/customers/:id/history  # Get customer interaction history
GET    /api/customers/:id/score    # Get customer score & segment
```

#### Walk-in Endpoints

```
GET    /api/walk-ins               # List all walk-ins (with filters)
POST   /api/walk-ins               # Log new walk-in
GET    /api/walk-ins/:id           # Get walk-in details
PUT    /api/walk-ins/:id           # Update walk-in
DELETE /api/walk-ins/:id           # Delete walk-in
GET    /api/walk-ins/:id/prediction # Get conversion prediction
```

#### Transaction Endpoints

```
GET    /api/transactions           # List all transactions
POST   /api/transactions           # Create new transaction
GET    /api/transactions/:id       # Get transaction details
PUT    /api/transactions/:id       # Update transaction
DELETE /api/transactions/:id       # Delete transaction
GET    /api/transactions/:id/items # Get transaction items
```

#### Feedback Endpoints

```
GET    /api/feedback               # List all feedback
POST   /api/feedback               # Submit feedback
GET    /api/feedback/:id           # Get feedback details
PUT    /api/feedback/:id           # Update feedback
DELETE /api/feedback/:id           # Delete feedback
POST   /api/feedback/:id/analyze   # Trigger sentiment analysis
```

#### Dispute Endpoints

```
GET    /api/disputes               # List all disputes
POST   /api/disputes               # Create new dispute
GET    /api/disputes/:id           # Get dispute details
PUT    /api/disputes/:id           # Update dispute (status, assignment)
PATCH  /api/disputes/:id/resolve   # Mark dispute as resolved
DELETE /api/disputes/:id           # Delete dispute
```

#### Analytics Endpoints

```
GET    /api/analytics/dashboard    # Get dashboard summary
GET    /api/analytics/sales        # Get sales analytics
GET    /api/analytics/customers    # Get customer analytics
GET    /api/analytics/basket-value # Get avg basket value trends
GET    /api/analytics/churn-rate   # Get churn rate over time
```

#### AI Prediction Endpoints

```
POST   /api/ai/sentiment           # Analyze sentiment of text
POST   /api/ai/predict/churn       # Predict churn for customer
POST   /api/ai/predict/conversion  # Predict conversion for walk-in
POST   /api/ai/forecast/sales      # Generate sales forecast
POST   /api/ai/score/customer      # Calculate customer score
POST   /api/ai/segment/customers   # Segment all customers
```

#### Notification Endpoints

```
GET    /api/notifications          # List all notifications
POST   /api/notifications          # Create/schedule notification
GET    /api/notifications/:id      # Get notification details
PUT    /api/notifications/:id      # Update notification
DELETE /api/notifications/:id      # Delete notification
POST   /api/notifications/send     # Send notification immediately
```

---

### 3.2 API Request/Response Examples

#### Example 1: Create Walk-in

**Request:**
```http
POST /api/walk-ins
Content-Type: application/json
Authorization: Bearer <token>

{
  "customer_id": "550e8400-e29b-41d4-a716-446655440000",
  "visit_date": "2026-02-09T10:30:00Z",
  "source": "Advertisement",
  "purpose": "Product Inquiry",
  "staff_id": "660e8400-e29b-41d4-a716-446655440001",
  "duration_minutes": 25,
  "outcome": "Follow-up",
  "notes": "Interested in premium package"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "walk_in_id": "770e8400-e29b-41d4-a716-446655440002",
    "customer_id": "550e8400-e29b-41d4-a716-446655440000",
    "visit_date": "2026-02-09T10:30:00Z",
    "source": "Advertisement",
    "purpose": "Product Inquiry",
    "staff_id": "660e8400-e29b-41d4-a716-446655440001",
    "duration_minutes": 25,
    "outcome": "Follow-up",
    "notes": "Interested in premium package",
    "created_at": "2026-02-09T10:35:00Z",
    "conversion_prediction": {
      "probability": 0.73,
      "predicted_value": 1250.00,
      "recommended_products": ["Premium Package", "Add-on Service"],
      "confidence": "High"
    }
  },
  "message": "Walk-in logged successfully"
}
```

---

#### Example 2: Sentiment Analysis

**Request:**
```http
POST /api/ai/sentiment
Content-Type: application/json
Authorization: Bearer <token>

{
  "text": "The service was terrible and the staff was rude. Very disappointed!",
  "feedback_id": "880e8400-e29b-41d4-a716-446655440003"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sentiment_score": -0.85,
    "sentiment_label": "Negative",
    "confidence": 0.92,
    "key_phrases": ["terrible service", "rude staff", "disappointed"],
    "emotions": {
      "anger": 0.65,
      "sadness": 0.20,
      "neutral": 0.10,
      "positive": 0.05
    },
    "alert_triggered": true,
    "alert_reason": "Strong negative sentiment detected"
  },
  "message": "Sentiment analysis completed"
}
```

---

#### Example 3: Churn Prediction

**Request:**
```http
POST /api/ai/predict/churn
Content-Type: application/json
Authorization: Bearer <token>

{
  "customer_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "customer_id": "550e8400-e29b-41d4-a716-446655440000",
    "churn_probability": 0.68,
    "risk_level": "High",
    "risk_factors": [
      "No purchase in 67 days",
      "Recent negative feedback (rating: 2/5)",
      "Declining visit frequency (-40% vs last quarter)",
      "Below average engagement score (35/100)"
    ],
    "recommended_actions": [
      "Send personalized re-engagement offer (20% discount)",
      "Schedule follow-up call within 48 hours",
      "Assign to senior customer success rep",
      "Offer loyalty program enrollment"
    ],
    "predicted_at": "2026-02-09T10:40:00Z",
    "valid_until": "2026-02-16T10:40:00Z",
    "model_confidence": 0.87
  },
  "message": "Churn prediction generated successfully"
}
```

---

#### Example 4: Sales Forecast

**Request:**
```http
POST /api/ai/forecast/sales
Content-Type: application/json
Authorization: Bearer <token>

{
  "period": "next_month",
  "start_date": "2026-03-01",
  "end_date": "2026-03-31"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "forecast_id": "990e8400-e29b-41d4-a716-446655440004",
    "period_start": "2026-03-01",
    "period_end": "2026-03-31",
    "predicted_revenue": 125000.00,
    "predicted_transactions": 450,
    "confidence_interval": {
      "lower_bound": 110000.00,
      "upper_bound": 140000.00
    },
    "confidence_level": 0.85,
    "daily_breakdown": [
      {"date": "2026-03-01", "predicted_revenue": 4000.00},
      {"date": "2026-03-02", "predicted_revenue": 3800.00}
      // ... more days
    ],
    "factors": {
      "seasonality": "High (Spring season boost)",
      "trend": "Upward (+12% growth trend)",
      "holidays": ["Easter Weekend (March 29-31)"],
      "promotions": ["Spring Sale (March 15-20)"]
    },
    "model_version": "prophet-v2.1",
    "created_at": "2026-02-09T10:45:00Z"
  },
  "message": "Sales forecast generated successfully"
}
```

---

## 4. AI/ML Model Design

### 4.1 Model Overview

| Model | Algorithm | Input Features | Output | Update Frequency |
|-------|-----------|----------------|--------|------------------|
| Sentiment Analysis | OpenAI GPT-4 / VADER | Review text | Sentiment score, label, phrases | Real-time |
| Customer Scoring | Custom (RFM + Behavior) | RFM metrics, engagement data | Score (0-100), segment | Daily |
| Churn Prediction | Random Forest | RFM, sentiment, disputes, recency | Probability (0-1), risk level | Weekly |
| Sales Forecasting | Facebook Prophet | Historical sales, dates, events | Revenue, transaction count | Daily |
| Conversion Prediction | XGBoost | Walk-in data, customer history | Probability (0-1), value | Real-time |

---

### 4.2 Sentiment Analysis Model

**Approach:** Hybrid (OpenAI API primary, VADER fallback)

**Pipeline:**
```python
def analyze_sentiment(text: str) -> SentimentResult:
    """
    Analyze sentiment of customer feedback text
    """
    try:
        # Primary: OpenAI GPT-4
        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are a sentiment analysis expert. Analyze customer feedback and return JSON with sentiment_score (-1 to 1), sentiment_label (Positive/Neutral/Negative), and key_phrases (array)."},
                {"role": "user", "content": f"Analyze: {text}"}
            ],
            temperature=0.3
        )
        return parse_openai_response(response)
    
    except Exception as e:
        # Fallback: VADER
        from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
        analyzer = SentimentIntensityAnalyzer()
        scores = analyzer.polarity_scores(text)
        return {
            "sentiment_score": scores['compound'],
            "sentiment_label": classify_sentiment(scores['compound']),
            "key_phrases": extract_keywords(text),
            "method": "VADER (fallback)"
        }
```

**Features:**
- Text input (review, feedback, complaint)
- Length: 10-5000 characters

**Output:**
- Sentiment score: -1 (very negative) to +1 (very positive)
- Label: Positive, Neutral, Negative
- Key phrases: Array of significant terms
- Confidence: Model certainty

---

### 4.3 Customer Scoring Model

**Approach:** Rule-based + RFM Analysis

**Algorithm:**
```python
def calculate_customer_score(customer_id: str) -> CustomerScore:
    """
    Calculate comprehensive customer score
    """
    # Fetch customer data
    customer = get_customer_data(customer_id)
    transactions = get_customer_transactions(customer_id)
    feedback = get_customer_feedback(customer_id)
    walk_ins = get_customer_walkins(customer_id)
    
    # Calculate RFM
    rfm = calculate_rfm(transactions)
    recency_score = score_recency(rfm['recency'])  # 0-100
    frequency_score = score_frequency(rfm['frequency'])  # 0-100
    monetary_score = score_monetary(rfm['monetary'])  # 0-100
    
    # Calculate Engagement
    visit_score = len(walk_ins) * 5  # Max 100
    feedback_score = len(feedback) * 10  # Max 100
    response_rate = calculate_response_rate(customer)
    engagement_score = min(100, (visit_score + feedback_score) / 2 + response_rate * 20)
    
    # Calculate Value Score
    total_spent = sum(t['total_amount'] for t in transactions)
    avg_basket = get_avg_basket_value()
    value_score = min(100, (total_spent / avg_basket) * 50)
    
    # Calculate Loyalty Score
    days_as_customer = (datetime.now() - customer['created_at']).days
    days_since_last = (datetime.now() - rfm['last_purchase_date']).days
    loyalty_score = min(100, (days_as_customer / days_since_last) * frequency_score)
    
    # Overall Score (weighted average)
    overall_score = (
        engagement_score * 0.3 +
        value_score * 0.5 +
        loyalty_score * 0.2
    )
    
    # Segment Assignment
    segment = assign_segment(overall_score, recency_score, value_score)
    
    return {
        "engagement_score": round(engagement_score, 2),
        "value_score": round(value_score, 2),
        "loyalty_score": round(loyalty_score, 2),
        "overall_score": round(overall_score, 2),
        "segment": segment,
        "rfm": rfm
    }

def assign_segment(overall, recency, value):
    """Assign customer to segment"""
    if overall >= 80 and value >= 70:
        return "VIP"
    elif overall >= 60:
        return "Regular"
    elif recency < 30 or overall < 40:
        return "At-Risk"
    elif overall >= 50:
        return "New"
    else:
        return "Dormant"
```

---

### 4.4 Churn Prediction Model

**Approach:** Supervised Machine Learning (Random Forest)

**Features (Input):**
```python
features = [
    # RFM Features
    'recency_days',              # Days since last purchase
    'frequency_count',           # Total purchase count
    'monetary_total',            # Total amount spent
    'avg_transaction_value',     # Average basket size
    
    # Engagement Features
    'days_since_last_visit',     # Days since last walk-in
    'total_visits',              # Total walk-ins
    'visit_frequency_trend',     # Visit frequency change %
    'feedback_count',            # Total feedback submitted
    'avg_feedback_rating',       # Average rating (1-5)
    
    # Sentiment Features
    'avg_sentiment_score',       # Average sentiment (-1 to 1)
    'negative_feedback_count',   # Count of negative reviews
    'recent_sentiment_trend',    # Sentiment direction
    
    # Support Features
    'dispute_count',             # Total disputes raised
    'unresolved_disputes',       # Open disputes
    'dispute_resolution_time',   # Avg resolution time (days)
    
    # Derived Features
    'customer_age_days',         # Days since first interaction
    'engagement_score',          # Calculated engagement
    'value_score',               # Calculated value
    'loyalty_score'              # Calculated loyalty
]
```

**Training:**
```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, roc_auc_score

# Load training data
X, y = load_churn_dataset()  # Features, Labels (0=retained, 1=churned)

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Train model
model = RandomForestClassifier(
    n_estimators=100,
    max_depth=10,
    min_samples_split=20,
    class_weight='balanced',
    random_state=42
)
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
y_prob = model.predict_proba(X_test)[:, 1]

print(classification_report(y_test, y_pred))
print(f"ROC-AUC Score: {roc_auc_score(y_test, y_prob)}")

# Save model
import joblib
joblib.dump(model, 'models/churn_model.pkl')
```

**Prediction:**
```python
def predict_churn(customer_id: str) -> ChurnPrediction:
    """
    Predict churn probability for customer
    """
    # Load model
    model = joblib.load('models/churn_model.pkl')
    
    # Extract features
    features = extract_customer_features(customer_id)
    X = np.array(features).reshape(1, -1)
    
    # Predict
    churn_prob = model.predict_proba(X)[0][1]
    risk_level = classify_risk(churn_prob)
    
    # Explain prediction
    risk_factors = identify_risk_factors(features, model)
    recommendations = generate_retention_actions(risk_level, risk_factors)
    
    return {
        "churn_probability": round(churn_prob, 2),
        "risk_level": risk_level,
        "risk_factors": risk_factors,
        "recommended_actions": recommendations,
        "model_confidence": get_model_confidence(model, X)
    }

def classify_risk(probability):
    if probability >= 0.7:
        return "Critical"
    elif probability >= 0.5:
        return "High"
    elif probability >= 0.3:
        return "Medium"
    else:
        return "Low"
```

---

### 4.5 Sales Forecasting Model

**Approach:** Time Series Forecasting (Facebook Prophet)

**Implementation:**
```python
from prophet import Prophet
import pandas as pd

def train_sales_forecast_model(historical_data: pd.DataFrame):
    """
    Train Prophet model on historical sales data
    """
    # Prepare data (Prophet requires 'ds' and 'y' columns)
    df = historical_data[['date', 'daily_revenue']].rename(
        columns={'date': 'ds', 'daily_revenue': 'y'}
    )
    
    # Initialize model
    model = Prophet(
        yearly_seasonality=True,
        weekly_seasonality=True,
        daily_seasonality=False,
        seasonality_mode='multiplicative'
    )
    
    # Add holidays/events
    holidays = pd.DataFrame({
        'holiday': 'easter',
        'ds': pd.to_datetime(['2025-04-20', '2026-04-05']),
        'lower_window': 0,
        'upper_window': 2,
    })
    model.add_country_holidays(country_name='US')
    
    # Add custom regressors (promotions, marketing spend)
    model.add_regressor('promotion_active')
    model.add_regressor('marketing_spend')
    
    # Fit model
    model.fit(df)
    
    # Save model
    import pickle
    with open('models/sales_forecast_model.pkl', 'wb') as f:
        pickle.dump(model, f)
    
    return model

def forecast_sales(start_date: str, end_date: str) -> Forecast:
    """
    Generate sales forecast for date range
    """
    # Load model
    with open('models/sales_forecast_model.pkl', 'rb') as f:
        model = pickle.load(f)
    
    # Create future dataframe
    future = model.make_future_dataframe(periods=30)
    future['promotion_active'] = 0  # Set regressor values
    future['marketing_spend'] = get_planned_marketing_spend(future['ds'])
    
    # Predict
    forecast = model.predict(future)
    
    # Filter to requested date range
    mask = (forecast['ds'] >= start_date) & (forecast['ds'] <= end_date)
    result = forecast[mask]
    
    # Aggregate to monthly
    total_revenue = result['yhat'].sum()
    lower_bound = result['yhat_lower'].sum()
    upper_bound = result['yhat_upper'].sum()
    
    return {
        "period_start": start_date,
        "period_end": end_date,
        "predicted_revenue": round(total_revenue, 2),
        "confidence_interval": {
            "lower": round(lower_bound, 2),
            "upper": round(upper_bound, 2)
        },
        "daily_breakdown": result[['ds', 'yhat', 'yhat_lower', 'yhat_upper']].to_dict('records'),
        "confidence_level": 0.85
    }
```

---

### 4.6 Conversion Prediction Model

**Approach:** Classification (XGBoost)

**Features:**
```python
features = [
    # Walk-in Features
    'source_encoded',           # Walk-in source (one-hot)
    'purpose_encoded',          # Purpose (one-hot)
    'duration_minutes',         # Visit duration
    'day_of_week',              # Visit day (0-6)
    'hour_of_day',              # Visit hour (0-23)
    
    # Customer History (if returning customer)
    'previous_purchases',       # Count of past purchases
    'total_spent_history',      # Lifetime value
    'avg_basket_value',         # Average spend
    'days_since_last_purchase', # Recency
    'customer_segment_encoded', # Current segment
    
    # Staff Performance
    'staff_conversion_rate',    # Historical conversion rate
    'staff_avg_deal_size',      # Average sale size
    
    # Contextual
    'is_holiday',               # Is it a holiday?
    'is_weekend',               # Is it weekend?
    'month',                    # Month (seasonality)
]
```

**Training & Prediction:**
```python
from xgboost import XGBClassifier

def train_conversion_model(data):
    """Train conversion prediction model"""
    X = data[features]
    y = data['converted']  # 1 if converted, 0 otherwise
    
    model = XGBClassifier(
        n_estimators=100,
        learning_rate=0.1,
        max_depth=6,
        random_state=42
    )
    model.fit(X, y)
    
    joblib.dump(model, 'models/conversion_model.pkl')
    return model

def predict_conversion(walk_in_id: str) -> ConversionPrediction:
    """Predict conversion for walk-in"""
    model = joblib.load('models/conversion_model.pkl')
    
    # Extract features
    features = extract_walkin_features(walk_in_id)
    X = np.array(features).reshape(1, -1)
    
    # Predict
    conv_prob = model.predict_proba(X)[0][1]
    
    # Estimate value
    predicted_value = estimate_purchase_value(features, conv_prob)
    
    # Recommend products
    recommended_products = get_product_recommendations(features)
    
    return {
        "conversion_probability": round(conv_prob, 2),
        "predicted_value": round(predicted_value, 2),
        "recommended_products": recommended_products,
        "confidence": "High" if conv_prob > 0.7 or conv_prob < 0.3 else "Medium"
    }
```

---

## 5. UI/UX Design

### 5.1 Design System

**Color Palette:**
```css
/* Primary Colors */
--primary-50: #eff6ff;
--primary-500: #3b82f6;  /* Main brand color */
--primary-700: #1d4ed8;

/* Secondary Colors */
--secondary-500: #8b5cf6;  /* Purple accent */

/* Status Colors */
--success: #10b981;   /* Green */
--warning: #f59e0b;   /* Orange */
--danger: #ef4444;    /* Red */
--info: #06b6d4;      /* Cyan */

/* Neutral Colors */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-500: #6b7280;
--gray-900: #111827;
```

**Typography:**
```css
/* Font Family */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
```

**Spacing:**
```css
/* Tailwind spacing scale */
1 = 0.25rem (4px)
2 = 0.5rem (8px)
4 = 1rem (16px)
6 = 1.5rem (24px)
8 = 2rem (32px)
```

---

### 5.2 Page Layouts

#### Dashboard Layout (Sales Rep View)

```
┌──────────────────────────────────────────────────────────────────┐
│  Header: Logo | Navigation | User Menu                          │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Today's Overview                                    [Date Filter]│
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐            │
│  │  👥 Walk-ins │ │  💰 Sales    │ │  ⭐ Avg Rating│            │
│  │      12      │ │   $4,500     │ │     4.6      │            │
│  │  +20% ↑     │ │   +15% ↑    │ │   +0.2 ↑    │            │
│  └──────────────┘ └──────────────┘ └──────────────┘            │
│                                                                  │
│  High-Priority Leads                               [View All →] │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ John Doe        | Conv: 85% | Est: $1,200 | 2 hours ago │   │
│  │ Jane Smith      | Conv: 78% | Est: $950   | 4 hours ago │   │
│  │ Bob Johnson     | Conv: 72% | Est: $800   | 5 hours ago │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  Recent Feedback Alerts                            [View All →] │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ ⚠️ Negative feedback from Alice Brown                   │   │
│  │    "Terrible service..." | Sentiment: -0.85 | 30 min ago│   │
│  │                                            [View Details]│   │
│  └──────────────────────────��──────────────────────────────┘   │
│                                                                  │
│  My Tasks Today                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ □ Follow up with John Doe                               │   │
│  │ □ Send quote to Jane Smith                              │   │
│  │ □ Call Alice Brown regarding complaint                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

#### Manager Dashboard

```
┌──────────────────────────────────────────────────────────────────┐
│  Header: Logo | Navigation | User Menu                          │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Business Health                                   [Time Range ▼]│
│  ┌─────────────┐ ┌──���──────────┐ ┌─────────────┐ ┌────────────┐│
│  │ Revenue     │ │ Customers   │ │ Churn Risk  │ │ Forecast   ││
│  │  $125K      │ │    1,245    │ │    68       │ │  $145K     ││
│  │ +12% ↑     │ │  +5% ↑     │ │  ⚠️ High    │ │ Next Month ││
│  └─────────────┘ └─────────────┘ └─────────────┘ └────────────┘│
│                                                                  │
│  Sales Forecast                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                                                          │   │
│  │  $150K ┤            ╱─────────────                      │   │
│  │  $125K ┤       ╱────                                    │   │
│  │  $100K ┤  ╱────   Actual ━━━  Predicted ┈┈┈            │   │
│  │   $75K ┤──                                              │   │
│  │        └──────────────────────────────────────────>     │   │
│  │         Jan    Feb    Mar    Apr    May    Jun          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  Customer Segments                    At-Risk Customers (68)    │
│  ┌──────────────────────────┐  ┌───────────────────────────┐  │
│  │                          │  │ Sarah Connor    | Risk: 82%│  │
│  │   VIP        45% ████    │  │ John McClane    | Risk: 78%│  │
│  │   Regular    30% ███     │  │ Ellen Ripley    | Risk: 75%│  │
│  │   At-Risk    15% ██      │  │                [View All →]│  │
│  │   New        10% █       │  └───────────────────────────┘  │
│  │                          │                                  │
│  └──────────────────────────┘                                  │
│                                                                  │
│  Team Performance                                 [Leaderboard] │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Alice (Sales) | $45K | 85% conv | 🏆 Top Performer      │   │
│  │ Bob (Sales)   | $38K | 78% conv |                       │   │
│  │ Carol (Sales) | $32K | 72% conv |                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

#### Customer Detail Page

```
┌──────────────────────────────────────────────────────────────────┐
│  ← Back to Customers                              [Edit] [Delete]│
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  👤 John Doe                              🔴 At-Risk Customer   │
│     john.doe@email.com | (555) 123-4567                         │
│     Customer since: Jan 15, 2024 | ID: #12345                   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ [Overview] [Activity] [Transactions] [Feedback] [AI Insights]││
│  ├─────────────────────────────────────────────────────────────┤│
│  │                                                              ││
│  │  Customer Score                                             ││
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       ││
│  │  │ Engagement   │ │ Value        │ │ Loyalty      │       ││
│  │  │   45 / 100   │ │  72 / 100    │ │  38 / 100    │       ││
│  │  │   ████░░     │ │  ███████░    │ │  ███░░░      │       ││
│  │  └──────────────┘ └──────────────┘ └──────────────┘       ││
│  │                                                              ││
│  │  Overall Score: 58 / 100          Segment: At-Risk         ││
│  │                                                              ││
│  │  ⚠️ Churn Risk Analysis                                     ││
│  │  ┌────────────────────────────────────────────────────┐    ││
│  │  │ Churn Probability: 68% (High Risk)                 │    ││
│  │  │                                                     │    ││
│  │  │ Risk Factors:                                      │    ││
│  │  │  • No purchase in 67 days                          │    ││
│  │  │  • Recent negative feedback (2/5 stars)            │    ││
│  │  │  • Visit frequency down 40%                        │    ││
│  │  │  • Below average engagement                        │    ││
│  │  │                                                     │    ││
│  │  │ Recommended Actions:                               │    ││
│  │  │  ✓ Send 20% discount offer (Email)                 │    ││
│  │  │  □ Schedule follow-up call within 48 hours         │    ││
│  │  │  □ Assign to senior rep                            │    ││
│  │  │  □ Enroll in loyalty program                       │    ││
│  │  │                                    [Take Action →] │    ││
│  │  └────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  │  Recent Activity                                            ││
│  │  ┌────────────────────────────────────────────────────┐    ││
│  │  │ Feb 8  | Submitted negative feedback                │    ││
│  │  │ Jan 3  | Last purchase: $150                        │    ││
│  │  │ Dec 20 | Walk-in visit                              │    ││
│  │  │ Dec 15 | Opened email campaign                      │    ││
│  │  └────────────────────────────────────────────────────┘    ││
│  │                                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

### 5.3 Key UI Components

**Component Library:** shadcn/ui + Custom Components

| Component | Purpose | States |
|-----------|---------|--------|
| **MetricCard** | Display KPI | Default, Loading, Error |
| **ChartContainer** | Wrap charts | Responsive, Legend |
| **AlertBanner** | Show alerts | Success, Warning, Error, Info |
| **CustomerCard** | List customer | Default, Hover, Selected |
| **ScoreGauge** | Show score | 0-100 with color coding |
| **RiskBadge** | Show risk level | Low (green), Medium (yellow), High (orange), Critical (red) |
| **PredictionCard** | Show AI prediction | With confidence indicator |
| **DataTable** | List data | Sortable, Filterable, Paginated |
| **Modal** | Overlays | Form, Confirmation, Detail view |

---

## 6. Security & Authentication

### 6.1 Authentication Flow

```
┌──────────┐                 ┌──────────┐                 ┌──────────┐
│  Client  │                 │   API    │                 │ Database │
└────┬─────┘                 └────┬─────┘                 └────┬─────┘
     │                            │                            │
     │  POST /api/auth/login      │                            │
     ├───────────────────────────>│                            │
     │  {email, password}          │                            │
     │                            │  Query user by email        │
     │                            ├───────────────────────────>│
     │                            │                            │
     │                            │<───────────────────────────┤
     │                            │  User data + password_hash  │
     │                            │                            │
     │                            │  Verify password (bcrypt)   │
     │                            │                            │
     │                            │  Generate JWT tokens        │
     │                            │  - Access Token (15 min)    │
     │                            │  - Refresh Token (7 days)   │
     │                            │                            │
     │<───────────────────────────┤                            │
     │  {accessToken, refreshToken, user}                      │
     │                            │                            │
     │  Store tokens in httpOnly cookies                       │
     │                            │                            │
     │  GET /api/customers        │                            │
     │  (with Access Token)       │                            │
     ├───────────────────────────>│                            │
     │                            │  Verify JWT signature       │
     │                            │  Check expiration           │
     │                            │  Extract user_id & role     │
     │                            │                            │
     │                            │  Query customers            │
     │                            ├───────────────────────────>│
     │                            │                            │
     │                            │<───────────────────────────┤
     │<───────────────────────────┤  Customer data              │
     │  Customer list             │                            │
     │                            │                            │
```

---

### 6.2 Role-Based Access Control (RBAC)

| Role | Permissions |
|------|-------------|
| **Admin** | All permissions, manage users, system settings |
| **Manager** | View all data, manage team, AI insights, reports |
| **Sales Rep** | CRUD walk-ins, transactions, view assigned customers |
| **Support** | CRUD disputes, feedback, view customer details |

**Permission Matrix:**

| Resource | Admin | Manager | Sales Rep | Support |
|----------|-------|---------|-----------|---------|
| Customers | CRUD | Read | Read (assigned) | Read |
| Walk-ins | CRUD | Read | CRUD (own) | Read |
| Transactions | CRUD | Read | CRUD (own) | Read |
| Feedback | CRUD | Read | Read | CRUD |
| Disputes | CRUD | Read | Read | CRUD |
| AI Insights | Read | Read | Read (own customers) | Read |
| Reports | CRUD | Read | Read (own) | Read |
| Users | CRUD | Read | - | - |

---

### 6.3 Data Encryption

**At Rest:**
- Database encryption (PostgreSQL TDE)
- PII fields encrypted (AES-256)
- Encrypted fields: email, phone, address

**In Transit:**
- HTTPS/TLS 1.3 for all API calls
- WSS for WebSocket connections
- Certificate pinning for mobile apps (future)

**Sensitive Data Handling:**
```typescript
import crypto from 'crypto';

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY; // 32-byte key
const IV_LENGTH = 16;

function encrypt(text: string): string {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

function decrypt(text: string): string {
  const parts = text.split(':');
  const iv = Buffer.from(parts.shift(), 'hex');
  const encryptedText = Buffer.from(parts.join(':'), 'hex');
  const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}
```

---

## 7. Deployment Architecture

### 7.1 Production Environment

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLOUDFLARE CDN                          │
│                    (Static Assets, DDoS Protection)             │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                         VERCEL                                  │
│                    (Frontend Hosting)                           │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │             React SPA (Static Build)                     │  │
│  │  - Server-side rendering (SSR)                           │  │
│  │  - Edge caching                                          │  │
│  │  - Automatic HTTPS                                       │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                             │
                             │ API Calls (HTTPS)
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                         RAILWAY                                 │
│                    (Backend + Database)                         │
│                                                                 │
│  ┌─────────────────────┐          ┌─────────────────────┐      │
│  │   Node.js API       │          │   PostgreSQL        │      │
│  │   (Express + Prisma)│◄────────►│   Database          │      │
│  │                     │          │   - Auto backups    │      │
│  │  - Auto scaling     │          │   - Point-in-time   │      │
│  │  - Health checks    │          │     recovery        │      │
│  │  - Log streaming    │          └─────────────────────┘      │
│  └─────────┬───────────┘                                        │
│            │                                                    │
│            │              ┌─────────────────────┐              │
│            └─────────────►│   Redis Cache       │              │
│                           │   - Session store   │              │
│                           │   - API cache       │              │
│                           └─────────────────────┘              │
└─────────────────────────────────────────────────────────────────┘
                             │
                             │ AI API Calls
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    RAILWAY / RENDER                             │
│                    (Python ML Service)                          │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           FastAPI + ML Models                            │  │
│  │  - Containerized (Docker)                                │  │
│  │  - Model versioning                                      │  │
│  │  - GPU support (optional)                                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                             │
                             │ External API Calls
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   EXTERNAL SERVICES                             │
│                                                                 │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐   │
│  │  OpenAI API    │  │  Twilio SMS    │  │  SendGrid Email│   │
│  │  (Sentiment)   │  │  (Notifications)│  │  (Notifications)│   │
│  └────────────────┘  └────────────────┘  └────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

### 7.2 CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run tests
        run: npm test

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Railway
        run: railway up --service backend

  deploy-ml-service:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build Docker image
        run: docker build -t ml-service ./ml-service
      - name: Deploy to Railway
        run: railway up --service ml-service
```

---

## 8. Monitoring & Observability

### 8.1 Logging

**Log Levels:**
- ERROR: System errors, exceptions
- WARN: Potential issues, deprecated features
- INFO: Important events (user login, transactions)
- DEBUG: Detailed execution flow

**Log Structure (JSON):**
```json
{
  "timestamp": "2026-02-09T10:30:45.123Z",
  "level": "INFO",
  "service": "api-server",
  "message": "User logged in",
  "user_id": "550e8400-e29b-41d4-a716-446655440000",
  "ip": "192.168.1.1",
  "user_agent": "Mozilla/5.0...",
  "request_id": "req-123456",
  "duration_ms": 45
}
```

---

### 8.2 Metrics to Track

| Metric | Target | Alert Threshold |
|--------|--------|-----------------|
| API Response Time (p95) | <500ms | >1000ms |
| Error Rate | <1% | >5% |
| Database Query Time | <100ms | >500ms |
| AI Prediction Time | <3s | >10s |
| Uptime | 99.5% | <99% |
| Memory Usage | <80% | >90% |
| CPU Usage | <70% | >85% |

---

### 8.3 Error Handling

**Error Response Format:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "details": {
      "field": "email",
      "constraint": "required"
    },
    "request_id": "req-123456",
    "timestamp": "2026-02-09T10:30:45.123Z"
  }
}
```

---

## 9. Testing Strategy

### 9.1 Test Types

| Type | Coverage Target | Tools |
|------|----------------|-------|
| Unit Tests | 80%+ | Jest, Vitest |
| Integration Tests | Key flows | Supertest |
| E2E Tests | Critical paths | Playwright, Cypress |
| Load Tests | 1000 concurrent users | k6, Artillery |
| Security Tests | OWASP Top 10 | OWASP ZAP |

---

### 9.2 Test Examples

**Unit Test (Customer Scoring):**
```typescript
describe('Customer Scoring', () => {
  it('should calculate correct overall score', () => {
    const score = calculateCustomerScore({
      engagement_score: 60,
      value_score: 80,
      loyalty_score: 50
    });
    
    // Expected: (60 * 0.3) + (80 * 0.5) + (50 * 0.2) = 68
    expect(score.overall_score).toBe(68);
  });

  it('should assign VIP segment for high scores', () => {
    const score = calculateCustomerScore({
      engagement_score: 90,
      value_score: 95,
      loyalty_score: 85
    });
    
    expect(score.segment).toBe('VIP');
  });
});
```

**Integration Test (API):**
```typescript
describe('POST /api/walk-ins', () => {
  it('should create walk-in and return conversion prediction', async () => {
    const response = await request(app)
      .post('/api/walk-ins')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        customer_id: testCustomerId,
        visit_date: '2026-02-09T10:30:00Z',
        source: 'Advertisement',
        purpose: 'Product Inquiry',
        duration_minutes: 25
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('walk_in_id');
    expect(response.body.data).toHaveProperty('conversion_prediction');
    expect(response.body.data.conversion_prediction.probability).toBeGreaterThan(0);
  });
});
```

---

## 10. Performance Optimization

### 10.1 Database Optimization

**Indexing Strategy:**
- Index all foreign keys
- Index frequently queried fields (email, phone, dates)
- Composite indexes for common query patterns
- Full-text search indexes for text fields

**Query Optimization:**
```sql
-- Bad: N+1 query problem
SELECT * FROM walk_ins;
-- Then for each walk_in:
SELECT * FROM customers WHERE customer_id = ?;

-- Good: Single query with JOIN
SELECT w.*, c.*
FROM walk_ins w
LEFT JOIN customers c ON w.customer_id = c.customer_id;
```

**Caching Strategy:**
```typescript
// Cache customer scores for 1 hour
const cacheKey = `customer:${customerId}:score`;
let score = await redis.get(cacheKey);

if (!score) {
  score = await calculateCustomerScore(customerId);
  await redis.setex(cacheKey, 3600, JSON.stringify(score));
}

return JSON.parse(score);
```

---

### 10.2 Frontend Optimization

- Code splitting (lazy loading routes)
- Image optimization (WebP, lazy loading)
- Memoization (React.memo, useMemo)
- Debouncing search inputs
- Virtual scrolling for large lists
- Service worker for offline support

---

## 11. Scalability Considerations

### 11.1 Horizontal Scaling

**API Server:**
- Stateless design (no server-side sessions)
- Load balancer distributes requests
- Auto-scaling based on CPU/memory

**Database:**
- Read replicas for analytics queries
- Connection pooling (PgBouncer)
- Sharding by customer_id (future)

**ML Service:**
- Multiple instances behind load balancer
- Model caching in memory
- Batch prediction for efficiency

---

### 11.2 Cost Optimization

| Service | Free Tier | Estimated Cost (1000 users) |
|---------|-----------|----------------------------|
| Vercel | ✅ Yes | $0 |
| Railway (Backend) | $5 credit | ~$20/month |
| Neon (Database) | ✅ Yes | $0-10/month |
| OpenAI API | Pay per use | ~$50/month |
| Twilio SMS | Pay per SMS | ~$100/month |
| **Total** | | **~$170-180/month** |

---

## 12. Future Enhancements

### Phase 2 (Post-Hackathon):
- Mobile native apps (React Native)
- Advanced reporting builder
- Multi-language support
- Custom ML model training UI
- Integration marketplace (Zapier, Salesforce, HubSpot)
- White-label customization
- Advanced A/B testing framework
- Voice assistant integration

---

**Document Status:** Draft → Review → Approved  
**Last Updated:** February 9, 2026  
**Next Review:** Post-Hackathon