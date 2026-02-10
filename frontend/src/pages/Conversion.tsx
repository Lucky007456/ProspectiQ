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
  CircularProgress,
  Alert,
  Snackbar,
  LinearProgress,
  useTheme,
} from '@mui/material';
import Layout from '../components/Layout';
import { useThemeMode } from '../context/ThemeContext';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';



// Conversion Trend
const conversionTrend = [
  { month: 'Aug', walkIns: 180, converted: 58, rate: 32.2 },
  { month: 'Sep', walkIns: 195, converted: 65, rate: 33.3 },
  { month: 'Oct', walkIns: 210, converted: 72, rate: 34.3 },
  { month: 'Nov', walkIns: 225, converted: 82, rate: 36.4 },
  { month: 'Dec', walkIns: 250, converted: 95, rate: 38.0 },
  { month: 'Jan', walkIns: 185, converted: 74, rate: 40.0 },
];

// Conversion Factors
const conversionFactors = [
  { factor: 'Interaction Time', impact: 28, description: '15+ min = +15% conversion' },
  { factor: 'Products Viewed', impact: 22, description: '3+ products = +12% conversion' },
  { factor: 'Past Purchases', impact: 20, description: 'Returning customer boost' },
  { factor: 'Recent Activity', impact: 18, description: 'Active within 30 days' },
  { factor: 'Staff Assisted', impact: 12, description: 'Staff engagement factor' },
];

// Active Walk-ins with Predictions
const activeWalkIns = [
  {
    id: 'WLK-4521',
    customer: 'Amit Sharma',
    isNew: false,
    timeInStore: 18,
    productsViewed: 4,
    conversionProb: 0.85,
    factors: ['Long interaction', 'Multiple products', 'Returning customer'],
    recommendation: 'Offer loyalty discount',
  },
  {
    id: 'WLK-4522',
    customer: 'New Visitor',
    isNew: true,
    timeInStore: 12,
    productsViewed: 2,
    conversionProb: 0.62,
    factors: ['Moderate time', 'Showing interest'],
    recommendation: 'Staff assistance needed',
  },
  {
    id: 'WLK-4523',
    customer: 'Priya Patel',
    isNew: false,
    timeInStore: 25,
    productsViewed: 6,
    conversionProb: 0.92,
    factors: ['Extended visit', 'High engagement', 'VIP customer'],
    recommendation: 'Personal shopping offer',
  },
  {
    id: 'WLK-4524',
    customer: 'New Visitor',
    isNew: true,
    timeInStore: 5,
    productsViewed: 1,
    conversionProb: 0.35,
    factors: ['Brief visit', 'Low engagement'],
    recommendation: 'Greeting & assistance',
  },
  {
    id: 'WLK-4525',
    customer: 'Rahul Verma',
    isNew: false,
    timeInStore: 15,
    productsViewed: 3,
    conversionProb: 0.78,
    factors: ['Good engagement', 'Regular customer'],
    recommendation: 'Cross-sell suggestion',
  },
];

// Hourly Conversion Rate
const hourlyConversion = [
  { hour: '10AM', rate: 28, walkIns: 12 },
  { hour: '11AM', rate: 35, walkIns: 18 },
  { hour: '12PM', rate: 32, walkIns: 22 },
  { hour: '1PM', rate: 38, walkIns: 25 },
  { hour: '2PM', rate: 42, walkIns: 28 },
  { hour: '3PM', rate: 45, walkIns: 32 },
  { hour: '4PM', rate: 48, walkIns: 35 },
  { hour: '5PM', rate: 52, walkIns: 40 },
  { hour: '6PM', rate: 55, walkIns: 38 },
  { hour: '7PM', rate: 50, walkIns: 30 },
];

const Conversion = () => {
  const theme = useTheme();
  const { chartColors, isDark } = useThemeMode();
  const [loading, setLoading] = useState(true);
  const [predicting, setPredicting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'info' });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handlePredictAll = async () => {
    setPredicting(true);
    setSnackbar({ open: true, message: 'Predicting conversions for active walk-ins...', severity: 'info' });
    await new Promise(resolve => setTimeout(resolve, 2000));
    setPredicting(false);
    setSnackbar({ open: true, message: 'Predictions updated! 3 high-probability conversions identified.', severity: 'success' });
  };

  const getProbColor = (prob: number) => {
    if (prob >= 0.75) return { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', label: 'High' };
    if (prob >= 0.50) return { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', label: 'Medium' };
    return { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', label: 'Low' };
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress sx={{ color: '#6366F1', mb: 2 }} />
            <Typography color="text.secondary">Loading conversion model...</Typography>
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
              Conversion Prediction
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Real-time walk-in to sale conversion probability prediction
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              sx={{
                borderColor: 'rgba(99, 102, 241, 0.5)',
                color: '#6366F1',
                '&:hover': { borderColor: '#6366F1', bgcolor: 'rgba(99, 102, 241, 0.1)' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              5 Active Walk-ins
            </Button>
            <Button
              variant="contained"
              onClick={handlePredictAll}
              disabled={predicting}
              sx={{
                bgcolor: '#6366F1',
                '&:hover': { bgcolor: '#4F46E5' },
                textTransform: 'none',
                fontWeight: 600,
                minWidth: 140,
              }}
            >
              {predicting ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Predict All'}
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
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Today's Walk-ins</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                47
              </Typography>
              <Chip label="+12 vs avg" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Conversion Rate</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
                40.0%
              </Typography>
              <Chip label="+3.6%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>High Probability</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#6366F1' }}>
                3
              </Typography>
              <Chip label="≥75% likely" size="small" sx={{ bgcolor: 'rgba(99, 102, 241, 0.15)', color: '#6366F1', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Avg Time in Store</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                15m
              </Typography>
              <Chip label="Optimal" size="small" sx={{ bgcolor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', fontWeight: 600 }} />
            </Box>
          </Paper>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Conversion Trend */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Conversion Analysis
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Monthly Trend
            </Typography>

            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={conversionTrend}>
                  <defs>
                    <linearGradient id="walkInGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={isDark ? 0.3 : 0.2} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="convertedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={isDark ? 0.3 : 0.2} />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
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
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="walkIns"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fill="url(#walkInGradient)"
                    name="Walk-ins"
                  />
                  <Area
                    type="monotone"
                    dataKey="converted"
                    stroke="#22C55E"
                    strokeWidth={2}
                    fill="url(#convertedGradient)"
                    name="Converted"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Hourly Performance */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Peak Hours
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Hourly Conversion
            </Typography>

            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyConversion}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid.stroke} strokeOpacity={0.3} />
                  <XAxis
                    dataKey="hour"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 10 }}
                  />
                  <YAxis
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 11 }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                    formatter={(value: number, name: string) => [name === 'rate' ? `${value}%` : value, name === 'rate' ? 'Conv. Rate' : 'Walk-ins']}
                  />
                  <Bar dataKey="rate" fill="#6366F1" radius={[4, 4, 0, 0]} name="rate" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 2fr' }, gap: 2.5, mb: 3 }}>
          {/* Conversion Factors */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Key Drivers
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Conversion Factors
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {conversionFactors.map((item) => (
                <Box key={item.factor}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>
                      {item.factor}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#6366F1', fontWeight: 600 }}>
                      {item.impact}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={item.impact}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                      '& .MuiLinearProgress-bar': { bgcolor: '#6366F1', borderRadius: 4 },
                    }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    {item.description}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>

          {/* Active Walk-ins */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Real-time Predictions
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Active Walk-ins
            </Typography>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: 'text.secondary' }}>Customer</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Time</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Products</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Probability</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {activeWalkIns.map((walkIn) => {
                    const colors = getProbColor(walkIn.conversionProb);
                    return (
                      <TableRow key={walkIn.id}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ width: 32, height: 32, bgcolor: walkIn.isNew ? '#6B7280' : '#6366F1', fontSize: 12 }}>
                              {walkIn.isNew ? 'N' : walkIn.customer.split(' ').map((n) => n[0]).join('')}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>
                                {walkIn.customer}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {walkIn.isNew ? 'New Visitor' : 'Returning'}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip label={`${walkIn.timeInStore}m`} size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', fontWeight: 600 }} />
                        </TableCell>
                        <TableCell sx={{ color: chartColors.text.primary }}>{walkIn.productsViewed}</TableCell>
                        <TableCell>
                          <Box>
                            <Chip
                              label={`${(walkIn.conversionProb * 100).toFixed(0)}%`}
                              size="small"
                              sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700, mb: 0.5 }}
                            />
                            <LinearProgress
                              variant="determinate"
                              value={walkIn.conversionProb * 100}
                              sx={{
                                height: 4,
                                borderRadius: 2,
                                bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                                '& .MuiLinearProgress-bar': { bgcolor: colors.color },
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ color: '#6366F1', fontWeight: 500 }}>
                            {walkIn.recommendation}
                          </Typography>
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
        <Paper sx={{ p: 3, border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Box sx={{ p: 1.5, bgcolor: 'rgba(99, 102, 241, 0.15)', borderRadius: 2 }}>
              <Typography sx={{ fontSize: 24 }}>🎯</Typography>
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                Conversion Prediction Model
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Multi-factor prediction based on engagement indicators and historical patterns
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Model Type</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Rule-based + Historical</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Accuracy</Typography>
              <Typography variant="body2" sx={{ color: '#22C55E', fontWeight: 500 }}>87.3%</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Update Frequency</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Real-time</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Factors Considered</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>5 Key Indicators</Typography>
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

export default Conversion;
