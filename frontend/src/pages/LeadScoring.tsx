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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';

// Score Distribution
const scoreDistribution = [
  { name: 'Hot (80-100)', value: 342, percent: 12.8, color: '#EF4444' },
  { name: 'Warm (60-79)', value: 856, percent: 32.1, color: '#F59E0B' },
  { name: 'Moderate (40-59)', value: 1023, percent: 38.4, color: '#3B82F6' },
  { name: 'Cold (0-39)', value: 445, percent: 16.7, color: '#6B7280' },
];

// Scoring Factors
const scoringFactors = [
  { factor: 'Engagement', weight: 30 },
  { factor: 'Value', weight: 30 },
  { factor: 'Loyalty', weight: 25 },
  { factor: 'Recency', weight: 15 },
];



// Top Scored Customers
const topScoredCustomers = [
  {
    id: 'CUS-1001',
    name: 'Rajesh Mehta',
    email: 'rajesh.m@enterprise.com',
    score: 96,
    segment: 'VIP',
    engagement: 98,
    value: 95,
    loyalty: 94,
    recommendation: 'Exclusive VIP offer',
  },
  {
    id: 'CUS-1045',
    name: 'Anita Sharma',
    email: 'anita.s@corp.in',
    score: 92,
    segment: 'VIP',
    engagement: 90,
    value: 94,
    loyalty: 91,
    recommendation: 'Premium membership upgrade',
  },
  {
    id: 'CUS-2034',
    name: 'Suresh Patel',
    email: 'suresh.p@business.com',
    score: 88,
    segment: 'Regular',
    engagement: 85,
    value: 92,
    loyalty: 86,
    recommendation: 'Loyalty reward program',
  },
  {
    id: 'CUS-1892',
    name: 'Meera Reddy',
    email: 'meera.r@company.in',
    score: 85,
    segment: 'VIP',
    engagement: 88,
    value: 82,
    loyalty: 85,
    recommendation: 'Personal shopping assistant',
  },
  {
    id: 'CUS-3201',
    name: 'Vikram Singh',
    email: 'vikram.s@firm.com',
    score: 82,
    segment: 'Regular',
    engagement: 80,
    value: 85,
    loyalty: 80,
    recommendation: 'Cross-sell opportunity',
  },
];

// Radar data for selected customer
const radarData = [
  { attribute: 'Engagement', score: 98, fullMark: 100 },
  { attribute: 'Value', score: 95, fullMark: 100 },
  { attribute: 'Loyalty', score: 94, fullMark: 100 },
  { attribute: 'Recency', score: 92, fullMark: 100 },
  { attribute: 'Frequency', score: 90, fullMark: 100 },
];

const LeadScoring = () => {
  useTheme();
  const { chartColors, isDark } = useThemeMode();
  const [loading, setLoading] = useState(true);
  const [scoring, setScoring] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'info' });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleScoreAll = async () => {
    setScoring(true);
    setSnackbar({ open: true, message: 'Scoring all customers...', severity: 'info' });
    await new Promise(resolve => setTimeout(resolve, 2500));
    setScoring(false);
    setSnackbar({ open: true, message: 'Scoring complete! 156 customers re-scored.', severity: 'success' });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', label: 'Hot' };
    if (score >= 60) return { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', label: 'Warm' };
    if (score >= 40) return { bg: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', label: 'Moderate' };
    return { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280', label: 'Cold' };
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress sx={{ color: '#F59E0B', mb: 2 }} />
            <Typography color="text.secondary">Loading scoring model...</Typography>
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
              Lead Scoring
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Multi-factor customer scoring with engagement, value & loyalty metrics
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              sx={{
                borderColor: 'rgba(245, 158, 11, 0.5)',
                color: '#F59E0B',
                '&:hover': { borderColor: '#F59E0B', bgcolor: 'rgba(245, 158, 11, 0.1)' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Export Scores
            </Button>
            <Button
              variant="contained"
              onClick={handleScoreAll}
              disabled={scoring}
              sx={{
                bgcolor: '#F59E0B',
                '&:hover': { bgcolor: '#D97706' },
                textTransform: 'none',
                fontWeight: 600,
                minWidth: 140,
              }}
            >
              {scoring ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Score All'}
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
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Total Scored</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                2,666
              </Typography>
              <Chip label="100%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Hot Leads</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#EF4444' }}>
                342
              </Typography>
              <Chip label="12.8%" size="small" sx={{ bgcolor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Avg Score</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                62.4
              </Typography>
              <Chip label="Warm" size="small" sx={{ bgcolor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>VIP Customers</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#A78BFA' }}>
                189
              </Typography>
              <Chip label="7.1%" size="small" sx={{ bgcolor: 'rgba(167, 139, 250, 0.15)', color: '#A78BFA', fontWeight: 600 }} />
            </Box>
          </Paper>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Score Distribution */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Score Distribution
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 2 }}>
              Lead Categories
            </Typography>

            <Box sx={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={scoreDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {scoreDistribution.map((entry, index) => (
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
              {scoreDistribution.map((item) => (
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

          {/* Customer Profile Radar */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Top Customer Profile
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 2 }}>
              Rajesh Mehta (Score: 96)
            </Typography>

            <Box sx={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke={chartColors.grid.stroke} />
                  <PolarAngleAxis dataKey="attribute" tick={{ fill: chartColors.axis.tick, fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: chartColors.axis.tick, fontSize: 10 }} />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="#F59E0B"
                    fill="#F59E0B"
                    fillOpacity={0.3}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 2fr' }, gap: 2.5, mb: 3 }}>
          {/* Scoring Factors */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Model Weights
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Scoring Factors
            </Typography>

            <Box sx={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoringFactors} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid.stroke} strokeOpacity={0.3} />
                  <XAxis
                    type="number"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 11 }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="factor"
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
                    formatter={(value: number) => [`${value}%`, 'Weight']}
                  />
                  <Bar dataKey="weight" fill="#F59E0B" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Top Scored Table */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Priority List
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary, mb: 3 }}>
              Top Scored Customers
            </Typography>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: 'text.secondary' }}>Customer</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Score</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Breakdown</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>Recommendation</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topScoredCustomers.map((customer) => {
                    const colors = getScoreColor(customer.score);
                    return (
                      <TableRow key={customer.id}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ width: 32, height: 32, bgcolor: colors.color, fontSize: 14 }}>
                              {customer.name.split(' ').map((n) => n[0]).join('')}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>
                                {customer.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {customer.segment}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Chip
                              label={customer.score}
                              size="small"
                              sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700, mb: 0.5 }}
                            />
                            <LinearProgress
                              variant="determinate"
                              value={customer.score}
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
                          <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <Chip label={`E:${customer.engagement}`} size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', fontSize: 10 }} />
                            <Chip label={`V:${customer.value}`} size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontSize: 10 }} />
                            <Chip label={`L:${customer.loyalty}`} size="small" sx={{ bgcolor: 'rgba(167, 139, 250, 0.15)', color: '#A78BFA', fontSize: 10 }} />
                          </Box>
                        </TableCell>
                        <TableCell sx={{ color: 'text.secondary', maxWidth: 150 }}>
                          <Typography variant="body2" noWrap>{customer.recommendation}</Typography>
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
        <Paper sx={{ p: 3, border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Box sx={{ p: 1.5, bgcolor: 'rgba(245, 158, 11, 0.15)', borderRadius: 2 }}>
              <Typography sx={{ fontSize: 24 }}>📊</Typography>
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                Multi-Factor Scoring Model
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Weighted scoring based on engagement, value, loyalty, and recency metrics
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Algorithm</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Weighted Average</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Factors</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>4 Dimensions</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Update Frequency</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Real-time</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Data Sources</Typography>
              <Typography variant="body2" sx={{ color: chartColors.text.primary, fontWeight: 500 }}>Transactions, Walk-ins, Feedback</Typography>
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

export default LeadScoring;
