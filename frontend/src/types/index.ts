export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  createdAt: string;
  scores?: CustomerScore[];
  churnPredictions?: ChurnPrediction[];
  _count?: {
    walkIns: number;
    transactions: number;
    feedback: number;
  };
}

export interface CustomerScore {
  engagementScore: number;
  valueScore: number;
  loyaltyScore: number;
  overallScore: number;
  segment: 'VIP' | 'Regular' | 'At-Risk' | 'New' | 'Dormant';
  calculatedAt: string;
}

export interface ChurnPrediction {
  churnProbability: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  riskFactors: string[];
  recommendedActions: string[];
  predictedAt: string;
}

export interface WalkIn {
  id: string;
  customerId?: string;
  visitDate: string;
  source?: string;
  purpose?: string;
  durationMinutes?: number;
  outcome?: 'Converted' | 'Follow-up' | 'Lost';
  notes?: string;
  customer?: Customer;
  conversionPredictions?: ConversionPrediction[];
}

export interface ConversionPrediction {
  conversionProbability: number;
  predictedValue: number;
  recommendedProducts: string[];
  bestApproach: string;
}

export interface Feedback {
  id: string;
  customerId: string;
  rating: number;
  reviewText?: string;
  feedbackType?: string;
  channel?: string;
  createdAt: string;
  sentimentScore?: number;
  sentimentLabel?: 'Positive' | 'Neutral' | 'Negative';
  keyPhrases: string[];
  customer?: Customer;
}

export interface Dispute {
  id: string;
  customerId: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Escalated' | 'Closed';
  createdAt: string;
  customer?: Customer;
}

export interface Transaction {
  id: string;
  customerId?: string;
  transactionDate: string;
  totalAmount: number;
  paymentMethod?: string;
  customer?: Customer;
  items?: TransactionItem[];
}

export interface TransactionItem {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  product?: Product;
}

export interface Product {
  id: string;
  name: string;
  category?: string;
  price: number;
}

export interface DashboardStats {
  totalCustomers: number;
  todayWalkIns: number;
  todayTransactions: number;
  todayRevenue: number;
  highRiskCustomers: number;
  pendingDisputes: number;
  recentFeedback: number;
}
