import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  LinearProgress,
  CircularProgress,
  Tabs,
  Tab,
  Snackbar,
  Alert,
  useTheme,
} from '@mui/material';
import Layout from '../components/Layout';
import { useThemeMode } from '../context/ThemeContext';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// Churn Risk Distribution
const churnDistribution = [
  { name: 'Low Risk', value: 2847, percent: 62.4, color: '#22C55E' },
  { name: 'Medium Risk', value: 1123, percent: 24.6, color: '#F59E0B' },
  { name: 'High Risk', value: 592, percent: 13.0, color: '#EF4444' },
];

// Churn Trend Data
const churnTrendData = [
  { month: 'Jul', churned: 42, retained: 358, rate: 10.5 },
  { month: 'Aug', churned: 38, retained: 362, rate: 9.5 },
  { month: 'Sep', churned: 45, retained: 355, rate: 11.3 },
  { month: 'Oct', churned: 31, retained: 369, rate: 7.8 },
  { month: 'Nov', churned: 28, retained: 372, rate: 7.0 },
  { month: 'Dec', churned: 35, retained: 365, rate: 8.8 },
  { month: 'Jan', churned: 22, retained: 378, rate: 5.5 },
];

// Feature Importance
const featureImportance = [
  { feature: 'Days Since Last Purchase', importance: 0.28 },
  { feature: 'Average Order Value', importance: 0.22 },
  { feature: 'Purchase Frequency', importance: 0.18 },
  { feature: 'Customer Tenure', importance: 0.14 },
  { feature: 'Support Tickets', importance: 0.10 },
  { feature: 'Email Engagement', importance: 0.08 },
];

// High Risk Customers
const highRiskCustomers = [
  {
    id: 'CUS-4521',
    name: 'Ravi Kumar',
    email: 'ravi.kumar@email.com',
    churnProb: 0.89,
    lastPurchase: '68 days ago',
    ltv: 145200,
    segment: 'Premium',
    reasons: ['No purchase in 60+ days', 'Declined support rating'],
  },
  {
    id: 'CUS-3847',
    name: 'Priya Sharma',
    email: 'priya.s@email.com',
    churnProb: 0.84,
    lastPurchase: '52 days ago',
    ltv: 89600,
    segment: 'Regular',
    reasons: ['Reduced order frequency', 'Multiple complaints'],
  },
  {
    id: 'CUS-2913',
    name: 'Amit Patel',
    email: 'amit.patel@email.com',
    churnProb: 0.78,
    lastPurchase: '45 days ago',
    ltv: 234500,
    segment: 'VIP',
    reasons: ['Decreasing cart value', 'Low email engagement'],
  },
  {
    id: 'CUS-5628',
    name: 'Sneha Reddy',
    email: 'sneha.r@email.com',
    churnProb: 0.76,
    lastPurchase: '41 days ago',
    ltv: 67800,
    segment: 'Regular',
    reasons: ['High bounce rate', 'Abandoned carts'],
  },
  {
    id: 'CUS-1092',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    churnProb: 0.72,
    lastPurchase: '38 days ago',
    ltv: 312000,
    segment: 'VIP',
    reasons: ['Support escalation', 'Negative feedback'],
  },
];

const Churn = () => {
  useTheme();
  const { chartColors } = useThemeMode();
  const [loading, setLoading] = useState(true);
  const [runningPrediction, setRunningPrediction] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'info' });
  const [activeTab, setActiveTab] = useState(0);
  const [modelMetrics] = useState({
    accuracy: 93.2,
    precision: 91.8,
    recall: 89.4,
    f1Score: 90.6,
  });

  const handleExportReport = () => {
    setSnackbar({ open: true, message: 'Generating churn report...', severity: 'info' });
    setTimeout(() => {
      // Create CSV data
      const csvData = [
        ['Customer ID', 'Name', 'Churn Probability', 'Segment', 'LTV', 'Last Purchase'],
        ...highRiskCustomers.map(c => [c.id, c.name, c.churnProb, c.segment, c.ltv, c.lastPurchase])
      ].map(row => row.join(',')).join('\n');
      
      const blob = new Blob([csvData], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'churn_report_' + new Date().toISOString().split('T')[0] + '.csv';
      a.click();
      window.URL.revokeObjectURL(url);
      
      setSnackbar({ open: true, message: 'Report downloaded successfully!', severity: 'success' });
    }, 1000);
  };

  const handleRunPrediction = async () => {
    setRunningPrediction(true);
    setSnackbar({ open: true, message: 'Running churn prediction model...', severity: 'info' });
    await new Promise(resolve => setTimeout(resolve, 2500));
    setRunningPrediction(false);
    setSnackbar({ open: true, message: 'Prediction completed! 12 new at-risk customers identified.', severity: 'success' });
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const formatCurrency = (num: number) => {
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  const getChurnChipColor = (prob: number) => {
    if (prob >= 0.8) return { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' };
    if (prob >= 0.6) return { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' };
    return { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' };
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress sx={{ color: '#A78BFA', mb: 2 }} />
            <Typography color="text.secondary">Loading churn model...</Typography>
          </Box>
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
              Churn Prediction
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              ML-powered customer churn analysis with 93.2% accuracy
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              onClick={handleExportReport}
              sx={{
                borderColor: 'rgba(167, 139, 250, 0.5)',
                color: '#A78BFA',
                '&:hover': { borderColor: '#A78BFA', bgcolor: 'rgba(167, 139, 250, 0.1)' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Export Report
            </Button>
            <Button
              variant="contained"
              onClick={handleRunPrediction}
              disabled={runningPrediction}
              sx={{
                bgcolor: '#A78BFA',
                '&:hover': { bgcolor: '#8B5CF6' },
                textTransform: 'none',
                fontWeight: 600,
                minWidth: 140,
              }}
            >
              {runningPrediction ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Run Prediction'}
            </Button>
          </Box>
        </Box>

        {/* Model Metrics */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
            gap: 2.5,
            mb: 3,
          }}
        >
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>At-Risk Customers</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#EF4444' }}>
                592
              </Typography>
              <Chip label="13%" size="small" sx={{ bgcolor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Revenue at Risk</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                ₹2.8Cr
              </Typography>
              <Chip label="18% of ARR" size="small" sx={{ bgcolor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Model Accuracy</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
                {modelMetrics.accuracy}%
              </Typography>
              <Chip label="XGBoost" size="small" sx={{ bgcolor: 'rgba(167, 139, 250, 0.15)', color: '#A78BFA', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Churn Rate (MTD)</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#3B82F6' }}>
                5.5%
              </Typography>
              <Chip label="-2.3%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Churn Trend Chart */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Churn Analysis
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 3 }}>
              Monthly Churn Trend
            </Typography>

            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={churnTrendData}>
                  <defs>
                    <linearGradient id="churnGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="retainedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis
                    dataKey="month"
                    stroke="#6B7280"
                    tick={{ fill: '#6B7280', fontSize: 12 }}
                    axisLine={{ stroke: 'rgba(255, 255, 255, 0.06)' }}
                  />
                  <YAxis
                    stroke="#6B7280"
                    tick={{ fill: '#6B7280', fontSize: 12 }}
                    axisLine={{ stroke: 'rgba(255, 255, 255, 0.06)' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: 'none',
                      borderRadius: 8,
                      color: '#fff',
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="retained"
                    stroke="#22C55E"
                    strokeWidth={2}
                    fill="url(#retainedGradient)"
                    name="Retained"
                  />
                  <Area
                    type="monotone"
                    dataKey="churned"
                    stroke="#EF4444"
                    strokeWidth={2}
                    fill="url(#churnGradient)"
                    name="Churned"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Risk Distribution */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Risk Distribution
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Customer Segments
            </Typography>

            <Box sx={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={churnDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {churnDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: 'none',
                      borderRadius: 8,
                      color: '#fff',
                    }}
                    formatter={(value: number, name: string) => [value.toLocaleString(), name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>

            <Box sx={{ mt: 2 }}>
              {churnDistribution.map((item) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: item.color }} />
                    <Typography variant="body2" color="text.secondary">{item.name}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                    {item.value.toLocaleString()} ({item.percent}%)
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>

        {/* Feature Importance & High Risk Customers */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 2fr' }, gap: 2.5, mb: 3 }}>
          {/* Feature Importance */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Model Insights
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 3 }}>
              Feature Importance
            </Typography>

            <Box sx={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureImportance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis
                    type="number"
                    stroke="#6B7280"
                    tick={{ fill: '#6B7280', fontSize: 11 }}
                    tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    stroke="#6B7280"
                    tick={{ fill: '#6B7280', fontSize: 10 }}
                    width={120}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: 'none',
                      borderRadius: 8,
                      color: '#fff',
                    }}
                    formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']}
                  />
                  <Bar dataKey="importance" fill="#A78BFA" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* High Risk Customers Table */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Action Required
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>
                  High Risk Customers
                </Typography>
              </Box>
              <Tabs
                value={activeTab}
                onChange={(_, v) => setActiveTab(v)}
                sx={{
                  '& .MuiTab-root': { color: 'text.secondary', textTransform: 'none', minWidth: 80 },
                  '& .Mui-selected': { color: '#A78BFA' },
                  '& .MuiTabs-indicator': { bgcolor: '#A78BFA' },
                }}
              >
                <Tab label="VIP" />
                <Tab label="All" />
              </Tabs>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Customer</TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Risk</TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Last Purchase</TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>LTV</TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {highRiskCustomers
                    .filter((c) => activeTab === 1 || c.segment === 'VIP')
                    .slice(0, 5)
                    .map((customer) => {
                      const chipColors = getChurnChipColor(customer.churnProb);
                      return (
                        <TableRow key={customer.id} hover>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <Avatar sx={{ width: 32, height: 32, bgcolor: '#A78BFA', fontSize: 14 }}>
                                {customer.name.split(' ').map((n) => n[0]).join('')}
                              </Avatar>
                              <Box>
                                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                                  {customer.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {customer.segment}
                                </Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                            <Box>
                              <Chip
                                label={`${(customer.churnProb * 100).toFixed(0)}%`}
                                size="small"
                                sx={{ bgcolor: chipColors.bg, color: chipColors.color, fontWeight: 600, mb: 0.5 }}
                              />
                              <LinearProgress
                                variant="determinate"
                                value={customer.churnProb * 100}
                                sx={{
                                  height: 4,
                                  borderRadius: 2,
                                  bgcolor: 'rgba(255,255,255,0.1)',
                                  '& .MuiLinearProgress-bar': { bgcolor: chipColors.color },
                                }}
                              />
                            </Box>
                          </TableCell>
                          <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                            {customer.lastPurchase}
                          </TableCell>
                          <TableCell sx={{ color: '#22C55E', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>
                            {formatCurrency(customer.ltv)}
                          </TableCell>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                            <Button
                              size="small"
                              sx={{
                                color: '#A78BFA',
                                textTransform: 'none',
                                '&:hover': { bgcolor: 'rgba(167, 139, 250, 0.1)' },
                              }}
                            >
                              Retain
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>

        {/* Model Info */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(167, 139, 250, 0.2)', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Box sx={{ p: 1.5, bgcolor: 'rgba(167, 139, 250, 0.15)', borderRadius: 2 }}>
              <Typography sx={{ fontSize: 24 }}>🤖</Typography>
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
                XGBoost Classification Model
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Trained on customer behavior patterns with SMOTE for class imbalance
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Accuracy</Typography>
              <Typography variant="body2" sx={{ color: '#22C55E', fontWeight: 600 }}>{modelMetrics.accuracy}%</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Precision</Typography>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>{modelMetrics.precision}%</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Recall</Typography>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>{modelMetrics.recall}%</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">F1 Score</Typography>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>{modelMetrics.f1Score}%</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Training Samples</Typography>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>45,620</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Last Trained</Typography>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>Feb 8, 2026</Typography>
            </Box>
          </Box>
        </Paper>
      </Box>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Layout>
  );
};

export default Churn;
