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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
  Alert,
  Snackbar,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Layout from '../components/Layout';
import { useThemeMode } from '../context/ThemeContext';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// Historical + Forecasted Sales Data
const forecastData = [
  // Historical (Jan-Oct 2025)
  { month: 'Jan', actual: 3257680, forecast: null, type: 'historical' },
  { month: 'Feb', actual: 4538800, forecast: null, type: 'historical' },
  { month: 'Mar', actual: 5174000, forecast: null, type: 'historical' },
  { month: 'Apr', actual: 4084200, forecast: null, type: 'historical' },
  { month: 'May', actual: 6898560, forecast: null, type: 'historical' },
  { month: 'Jun', actual: 5809200, forecast: null, type: 'historical' },
  { month: 'Jul', actual: 8168400, forecast: null, type: 'historical' },
  { month: 'Aug', actual: 7350000, forecast: null, type: 'historical' },
  { month: 'Sep', actual: 9529800, forecast: null, type: 'historical' },
  { month: 'Oct', actual: 10710000, forecast: null, type: 'historical' },
  // Forecasted (Nov 2025 - Apr 2026)
  { month: 'Nov', actual: null, forecast: 11250000, lower: 10125000, upper: 12375000, type: 'forecast' },
  { month: 'Dec', actual: null, forecast: 14850000, lower: 13365000, upper: 16335000, type: 'forecast' },
  { month: 'Jan\'26', actual: null, forecast: 9720000, lower: 8748000, upper: 10692000, type: 'forecast' },
  { month: 'Feb\'26', actual: null, forecast: 11340000, lower: 10206000, upper: 12474000, type: 'forecast' },
  { month: 'Mar\'26', actual: null, forecast: 12960000, lower: 11664000, upper: 14256000, type: 'forecast' },
  { month: 'Apr\'26', actual: null, forecast: 11880000, lower: 10692000, upper: 13068000, type: 'forecast' },
];

// Category-wise forecast
const categoryForecast = [
  { category: 'Electronics', current: 18906480, forecast: 22687776, growth: 20 },
  { category: 'Clothing', current: 12706400, forecast: 14612360, growth: 15 },
  { category: 'Home Decor', current: 6353200, forecast: 7618400, growth: 20 },
  { category: 'Books', current: 4719520, forecast: 5191472, growth: 10 },
];

// Weekly forecast for the next 4 weeks
const weeklyForecast = [
  { week: 'Week 1', forecast: 2835000, confidence: 92 },
  { week: 'Week 2', forecast: 3024000, confidence: 88 },
  { week: 'Week 3', forecast: 2646000, confidence: 85 },
  { week: 'Week 4', forecast: 3213000, confidence: 82 },
];

const Forecast = () => {
  const theme = useTheme();
  const { chartColors, isDark } = useThemeMode();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'info' });
  const [forecastPeriod, setForecastPeriod] = useState<'monthly' | 'weekly'>('monthly');
  const [modelAccuracy] = useState({
    mape: 8.2,
    rmse: 452000,
    r2Score: 0.94,
  });

  const handleRefreshForecast = async () => {
    setRefreshing(true);
    setSnackbar({ open: true, message: 'Refreshing forecast model...', severity: 'info' });
    // Simulate API call to ML service
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
    setSnackbar({ open: true, message: 'Forecast updated successfully!', severity: 'success' });
  };

  useEffect(() => {
    // Simulate API call to ML service
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const formatCurrency = (num: number) => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress sx={{ color: '#A78BFA', mb: 2 }} />
            <Typography color="text.secondary">Loading forecast model...</Typography>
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
              Sales Forecast
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              AI-powered predictions using Prophet time series model
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel sx={{ color: 'text.secondary' }}>Period</InputLabel>
              <Select
                value={forecastPeriod}
                label="Period"
                onChange={(e) => setForecastPeriod(e.target.value as 'monthly' | 'weekly')}
              >
                <MenuItem value="monthly">Monthly</MenuItem>
                <MenuItem value="weekly">Weekly</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              onClick={handleRefreshForecast}
              disabled={refreshing}
              sx={{
                bgcolor: '#A78BFA',
                '&:hover': { bgcolor: '#8B5CF6' },
                textTransform: 'none',
                fontWeight: 600,
                minWidth: 150,
              }}
            >
              {refreshing ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Refresh Forecast'}
            </Button>
          </Box>
        </Box>

        {/* Model Accuracy Stats */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
            gap: 2.5,
            mb: 3,
          }}
        >
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Next Month Forecast</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#A78BFA' }}>
                ₹1.49Cr
              </Typography>
              <Chip label="+39%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Quarterly Forecast</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                ₹3.59Cr
              </Typography>
              <Chip label="+28%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Model Accuracy (MAPE)</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
                {modelAccuracy.mape}%
              </Typography>
              <Chip label="Excellent" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>R² Score</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#3B82F6' }}>
                {modelAccuracy.r2Score}
              </Typography>
              <Chip label="94%" size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', fontWeight: 600 }} />
            </Box>
          </Paper>
        </Box>

        {/* Forecast Chart */}
        <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Sales Trend & Forecast
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                Historical vs Predicted
              </Typography>
            </Box>
            <Alert severity="info" sx={{ bgcolor: 'rgba(59, 130, 246, 0.1)', py: 0, '& .MuiAlert-message': { fontSize: '0.75rem' } }}>
              Shaded area shows 90% confidence interval
            </Alert>
          </Box>

          <Box sx={{ height: 350, mt: 3 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData}>
                <defs>
                  <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={isDark ? 0.4 : 0.3} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A78BFA" stopOpacity={isDark ? 0.4 : 0.3} />
                    <stop offset="100%" stopColor="#A78BFA" stopOpacity={0} />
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
                  tickFormatter={(value) => `${(value / 10000000).toFixed(1)}Cr`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: chartColors.tooltip.background,
                    border: `1px solid ${chartColors.tooltip.border}`,
                    borderRadius: 8,
                    color: chartColors.tooltip.text,
                  }}
                  formatter={(value) => value ? [`₹${Number(value).toLocaleString('en-IN')}`, ''] : ['-', '']}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  fill="url(#actualGradient)"
                  name="Actual Sales"
                  dot={{ fill: '#3B82F6', strokeWidth: 0, r: 4 }}
                  connectNulls={false}
                />
                <Area
                  type="monotone"
                  dataKey="upper"
                  stroke="transparent"
                  fill="#A78BFA"
                  fillOpacity={0.1}
                  name="Upper Bound"
                />
                <Area
                  type="monotone"
                  dataKey="lower"
                  stroke="transparent"
                  fill={theme.palette.background.paper}
                  name="Lower Bound"
                />
                <Line
                  type="monotone"
                  dataKey="forecast"
                  stroke="#A78BFA"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Forecast"
                  dot={{ fill: '#A78BFA', strokeWidth: 0, r: 4 }}
                  connectNulls={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </Paper>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Category Forecast */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Category-wise Forecast
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Next Quarter by Category
            </Typography>

            <Box sx={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryForecast} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid.stroke} strokeOpacity={0.3} />
                  <XAxis
                    type="number"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 12 }}
                    tickFormatter={(value) => `${(value / 10000000).toFixed(1)}Cr`}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 12 }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                    formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
                  />
                  <Bar dataKey="current" fill="#3B82F6" name="Current" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="forecast" fill="#A78BFA" name="Forecast" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Weekly Predictions */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Weekly Predictions
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Next 4 Weeks
            </Typography>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: 'text.secondary' }}>Week</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Forecast</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Confidence</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {weeklyForecast.map((week) => (
                    <TableRow key={week.week}>
                      <TableCell sx={{ color: chartColors.text.primary }}>{week.week}</TableCell>
                      <TableCell sx={{ color: '#A78BFA', fontWeight: 600 }}>
                        {formatCurrency(week.forecast)}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box
                            sx={{
                              width: 60,
                              height: 6,
                              bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                              borderRadius: 1,
                              overflow: 'hidden',
                            }}
                          >
                            <Box
                              sx={{
                                width: `${week.confidence}%`,
                                height: '100%',
                                bgcolor: week.confidence > 85 ? '#22C55E' : '#F59E0B',
                                borderRadius: 1,
                              }}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary">{week.confidence}%</Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>

        {/* Model Info */}
        <Paper sx={{ p: 3, border: '1px solid rgba(167, 139, 250, 0.2)', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Box sx={{ p: 1.5, bgcolor: 'rgba(167, 139, 250, 0.15)', borderRadius: 2 }}>
              <Typography sx={{ fontSize: 24 }}>🧠</Typography>
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                Prophet Time Series Model
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Trained on 2 years of historical sales data with seasonal decomposition
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Training Period</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Jan 2024 - Oct 2025</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Data Points</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>730 daily records</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Last Updated</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Feb 10, 2026</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Seasonality</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Weekly + Yearly</Typography>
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

export default Forecast;
