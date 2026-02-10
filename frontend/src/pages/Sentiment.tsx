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
  CircularProgress,
  Alert,
  Snackbar,
  useTheme,
} from '@mui/material';
import Layout from '../components/Layout';
import { useThemeMode } from '../context/ThemeContext';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from 'recharts';

// Sentiment Distribution
const sentimentDistribution = [
  { name: 'Positive', value: 1847, percent: 58.2, color: '#22C55E' },
  { name: 'Neutral', value: 892, percent: 28.1, color: '#6B7280' },
  { name: 'Negative', value: 435, percent: 13.7, color: '#EF4444' },
];

// Sentiment Trend
const sentimentTrend = [
  { month: 'Aug', positive: 55, neutral: 30, negative: 15 },
  { month: 'Sep', positive: 52, neutral: 32, negative: 16 },
  { month: 'Oct', positive: 58, neutral: 28, negative: 14 },
  { month: 'Nov', positive: 60, neutral: 27, negative: 13 },
  { month: 'Dec', positive: 56, neutral: 29, negative: 15 },
  { month: 'Jan', positive: 62, neutral: 26, negative: 12 },
];

// Category Sentiment
const categorySentiment = [
  { category: 'Product Quality', positive: 78, negative: 22 },
  { category: 'Customer Service', positive: 65, negative: 35 },
  { category: 'Delivery', positive: 58, negative: 42 },
  { category: 'Price', positive: 52, negative: 48 },
  { category: 'Returns', positive: 45, negative: 55 },
];

// Recent Feedback with Sentiment
const recentFeedback = [
  {
    id: 'FDB-001',
    customer: 'Rahul Verma',
    text: 'Excellent product quality and fast delivery. Very satisfied!',
    sentiment: 'Positive',
    score: 0.89,
    date: '2 hours ago',
    rating: 5,
  },
  {
    id: 'FDB-002',
    customer: 'Priya Singh',
    text: 'Product was okay but delivery took longer than expected.',
    sentiment: 'Neutral',
    score: 0.12,
    date: '5 hours ago',
    rating: 3,
  },
  {
    id: 'FDB-003',
    customer: 'Amit Kumar',
    text: 'Terrible experience. Product was damaged and no response from support.',
    sentiment: 'Negative',
    score: -0.78,
    date: '1 day ago',
    rating: 1,
  },
  {
    id: 'FDB-004',
    customer: 'Sneha Reddy',
    text: 'Great value for money! Will definitely buy again.',
    sentiment: 'Positive',
    score: 0.72,
    date: '1 day ago',
    rating: 5,
  },
  {
    id: 'FDB-005',
    customer: 'Vikram Patel',
    text: 'Decent product, nothing special but does the job.',
    sentiment: 'Neutral',
    score: 0.05,
    date: '2 days ago',
    rating: 3,
  },
];

const Sentiment = () => {
  const theme = useTheme();
  const { chartColors, isDark } = useThemeMode();
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'info' });
  const [alertCount, setAlertCount] = useState(12);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleAnalyzeAll = async () => {
    setAnalyzing(true);
    setSnackbar({ open: true, message: 'Analyzing all feedback...', severity: 'info' });
    await new Promise(resolve => setTimeout(resolve, 2000));
    setAnalyzing(false);
    setSnackbar({ open: true, message: 'Analysis complete! 3 new alerts detected.', severity: 'success' });
    setAlertCount(prev => prev + 3);
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'Positive': return { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' };
      case 'Negative': return { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' };
      default: return { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' };
    }
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress sx={{ color: '#22C55E', mb: 2 }} />
            <Typography color="text.secondary">Loading sentiment analysis...</Typography>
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
              Sentiment Analysis
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              VADER-powered real-time feedback sentiment analysis
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              sx={{
                borderColor: 'rgba(239, 68, 68, 0.5)',
                color: '#EF4444',
                '&:hover': { borderColor: '#EF4444', bgcolor: 'rgba(239, 68, 68, 0.1)' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              {alertCount} Alerts
            </Button>
            <Button
              variant="contained"
              onClick={handleAnalyzeAll}
              disabled={analyzing}
              sx={{
                bgcolor: '#22C55E',
                '&:hover': { bgcolor: '#16A34A' },
                textTransform: 'none',
                fontWeight: 600,
                minWidth: 140,
              }}
            >
              {analyzing ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Analyze All'}
            </Button>
          </Box>
        </Box>

        {/* Stats Cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
            gap: 2.5,
            mb: 3,
          }}
        >
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Total Feedback</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                3,174
              </Typography>
              <Chip label="+156 today" size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Positive Rate</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
                58.2%
              </Typography>
              <Chip label="+3.2%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Negative Alerts</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#EF4444' }}>
                {alertCount}
              </Typography>
              <Chip label="Action Required" size="small" sx={{ bgcolor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Avg Sentiment Score</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#3B82F6' }}>
                0.42
              </Typography>
              <Chip label="Positive" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Sentiment Trend */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Sentiment Trend
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Monthly Distribution
            </Typography>

            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sentimentTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid.stroke} strokeOpacity={0.3} />
                  <XAxis
                    dataKey="month"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 12 }}
                    axisLine={{ stroke: theme.palette.divider }}
                  />
                  <YAxis
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 12 }}
                    axisLine={{ stroke: theme.palette.divider }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="positive" stroke="#22C55E" strokeWidth={2} dot={{ fill: '#22C55E', r: 4 }} name="Positive" />
                  <Line type="monotone" dataKey="neutral" stroke="#6B7280" strokeWidth={2} dot={{ fill: '#6B7280', r: 4 }} name="Neutral" />
                  <Line type="monotone" dataKey="negative" stroke="#EF4444" strokeWidth={2} dot={{ fill: '#EF4444', r: 4 }} name="Negative" />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Distribution Pie */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Overall Distribution
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 2 }}>
              Sentiment Breakdown
            </Typography>

            <Box sx={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {sentimentDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                    formatter={(value: number, name: string) => [value.toLocaleString(), name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>

            <Box sx={{ mt: 2 }}>
              {sentimentDistribution.map((item) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: item.color }} />
                    <Typography variant="body2" color="text.secondary">{item.name}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                    {item.value.toLocaleString()} ({item.percent}%)
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 2fr' }, gap: 2.5, mb: 3 }}>
          {/* Category Sentiment */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              By Category
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Category Sentiment
            </Typography>

            <Box sx={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categorySentiment} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid.stroke} strokeOpacity={0.3} />
                  <XAxis
                    type="number"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 11 }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 10 }}
                    width={100}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                  <Bar dataKey="positive" fill="#22C55E" name="Positive" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="negative" fill="#EF4444" name="Negative" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Recent Feedback */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Live Analysis
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Recent Feedback
            </Typography>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: 'text.secondary' }}>Customer</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Feedback</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Sentiment</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Score</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentFeedback.map((fb) => {
                    const colors = getSentimentColor(fb.sentiment);
                    return (
                      <TableRow key={fb.id}>
                        <TableCell sx={{ color: chartColors.text.primary }}>{fb.customer}</TableCell>
                        <TableCell sx={{ color: 'text.secondary', maxWidth: 250 }}>
                          <Typography variant="body2" noWrap>{fb.text}</Typography>
                        </TableCell>
                        <TableCell>
                          <Chip label={fb.sentiment} size="small" sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 600 }} />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box
                              sx={{
                                width: 50,
                                height: 6,
                                bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                                borderRadius: 1,
                                overflow: 'hidden',
                              }}
                            >
                              <Box
                                sx={{
                                  width: `${Math.abs(fb.score) * 100}%`,
                                  height: '100%',
                                  bgcolor: fb.score >= 0 ? '#22C55E' : '#EF4444',
                                  borderRadius: 1,
                                }}
                              />
                            </Box>
                            <Typography variant="body2" sx={{ color: fb.score >= 0 ? '#22C55E' : '#EF4444', fontWeight: 600 }}>
                              {fb.score.toFixed(2)}
                            </Typography>
                          </Box>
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
        <Paper sx={{ p: 3, border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Box sx={{ p: 1.5, bgcolor: 'rgba(34, 197, 94, 0.15)', borderRadius: 2 }}>
              <Typography sx={{ fontSize: 24 }}>💬</Typography>
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                VADER Sentiment Analysis
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lexicon and rule-based sentiment analysis optimized for social media text
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Analysis Type</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Real-time</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Accuracy</Typography>
              <Typography variant="body2" sx={{ color: '#22C55E', fontWeight: 500 }}>94.2%</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Processing</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>&lt;10ms per text</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Features</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Emoji & Slang Support</Typography>
            </Box>
          </Box>
        </Paper>
      </Box>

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

export default Sentiment;
