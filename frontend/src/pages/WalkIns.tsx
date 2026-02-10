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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert,
  Avatar,
} from '@mui/material';
import Layout from '../components/Layout';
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
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import api from '../lib/axios';

// Daily walk-in data
const dailyWalkInData = [
  { day: '1', visitors: 45, converted: 18 },
  { day: '2', visitors: 52, converted: 22 },
  { day: '3', visitors: 38, converted: 14 },
  { day: '4', visitors: 61, converted: 28 },
  { day: '5', visitors: 48, converted: 19 },
  { day: '6', visitors: 55, converted: 24 },
  { day: '7', visitors: 42, converted: 17 },
  { day: '8', visitors: 67, converted: 31 },
  { day: '9', visitors: 53, converted: 23 },
  { day: '10', visitors: 49, converted: 21 },
];

// Monthly walk-in data
const monthlyWalkInData = [
  { month: 'Jan', visitors: 1245, converted: 498 },
  { month: 'Feb', visitors: 1389, converted: 583 },
  { month: 'Mar', visitors: 1567, converted: 689 },
  { month: 'Apr', visitors: 1234, converted: 518 },
  { month: 'May', visitors: 1678, converted: 772 },
  { month: 'Jun', visitors: 1456, converted: 641 },
  { month: 'Jul', visitors: 1823, converted: 838 },
  { month: 'Aug', visitors: 1654, converted: 760 },
  { month: 'Sep', visitors: 1934, converted: 928 },
  { month: 'Oct', visitors: 2156, converted: 1035 },
  { month: 'Nov', visitors: 1867, converted: 896 },
  { month: 'Dec', visitors: 2345, converted: 1172 },
];

// Source distribution
const sourceData = [
  { name: 'Direct Walk-in', value: 42, color: '#3B82F6' },
  { name: 'Referral', value: 25, color: '#22C55E' },
  { name: 'Advertisement', value: 18, color: '#F59E0B' },
  { name: 'Social Media', value: 15, color: '#A78BFA' },
];

// Outcome distribution
const outcomeData = [
  { name: 'Converted', value: 45, color: '#22C55E' },
  { name: 'Follow-up', value: 32, color: '#F59E0B' },
  { name: 'Lost', value: 23, color: '#EF4444' },
];

// Sample walk-in records
const sampleWalkIns = [
  { id: 1, date: '2026-02-10', time: '10:30 AM', customer: 'Rajesh Kumar', source: 'Walk-in', purpose: 'Product Inquiry', duration: 25, outcome: 'Converted', conversionProb: 0.89 },
  { id: 2, date: '2026-02-10', time: '11:15 AM', customer: 'Anita Sharma', source: 'Referral', purpose: 'Price Comparison', duration: 18, outcome: 'Follow-up', conversionProb: 0.65 },
  { id: 3, date: '2026-02-10', time: '12:45 PM', customer: 'Vikram Singh', source: 'Advertisement', purpose: 'New Purchase', duration: 35, outcome: 'Converted', conversionProb: 0.92 },
  { id: 4, date: '2026-02-09', time: '09:20 AM', customer: 'Priya Patel', source: 'Social Media', purpose: 'Service Query', duration: 12, outcome: 'Lost', conversionProb: 0.28 },
  { id: 5, date: '2026-02-09', time: '02:30 PM', customer: 'Amit Desai', source: 'Walk-in', purpose: 'Product Demo', duration: 45, outcome: 'Converted', conversionProb: 0.95 },
  { id: 6, date: '2026-02-09', time: '04:15 PM', customer: 'Sneha Reddy', source: 'Referral', purpose: 'Warranty Inquiry', duration: 15, outcome: 'Follow-up', conversionProb: 0.52 },
  { id: 7, date: '2026-02-08', time: '11:00 AM', customer: 'Rahul Gupta', source: 'Walk-in', purpose: 'Exchange', duration: 30, outcome: 'Converted', conversionProb: 0.78 },
  { id: 8, date: '2026-02-08', time: '03:45 PM', customer: 'Meera Nair', source: 'Advertisement', purpose: 'New Purchase', duration: 40, outcome: 'Converted', conversionProb: 0.88 },
  { id: 9, date: '2026-02-07', time: '10:00 AM', customer: 'Suresh Menon', source: 'Social Media', purpose: 'Product Inquiry', duration: 20, outcome: 'Lost', conversionProb: 0.35 },
  { id: 10, date: '2026-02-07', time: '01:30 PM', customer: 'Kavita Joshi', source: 'Walk-in', purpose: 'Bulk Purchase', duration: 55, outcome: 'Converted', conversionProb: 0.91 },
];

const WalkIns = () => {
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'daily' | 'monthly'>('monthly');
  const [modalOpen, setModalOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [newWalkIn, setNewWalkIn] = useState({
    customer: '',
    source: 'Walk-in',
    purpose: '',
    duration: '',
    outcome: 'Follow-up',
  });
  const [stats] = useState({
    totalVisitors: 20348,
    todayVisitors: 67,
    conversionRate: 46.8,
    avgDuration: 28,
    converted: 9523,
    followUp: 6511,
    lost: 4314,
  });

  useEffect(() => {
    const fetchWalkIns = async () => {
      try {
        await api.get('/walk-ins', { params: { limit: 100 } });
      } catch {
        // Use sample data
      } finally {
        setLoading(false);
      }
    };
    fetchWalkIns();
  }, []);

  const handleLogWalkIn = () => {
    if (!newWalkIn.customer || !newWalkIn.purpose) {
      setSnackbar({ open: true, message: 'Please fill all required fields', severity: 'error' });
      return;
    }
    setModalOpen(false);
    setSnackbar({ open: true, message: 'Walk-in logged successfully!', severity: 'success' });
    setNewWalkIn({ customer: '', source: 'Walk-in', purpose: '', duration: '', outcome: 'Follow-up' });
  };

  const chartData = viewMode === 'daily' ? dailyWalkInData : monthlyWalkInData;

  const getOutcomeColor = (outcome: string) => {
    const colors: Record<string, { bg: string; color: string }> = {
      Converted: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' },
      'Follow-up': { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' },
      Lost: { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' },
    };
    return colors[outcome] || { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' };
  };

  const getConversionColor = (prob: number) => {
    if (prob >= 0.7) return '#22C55E';
    if (prob >= 0.5) return '#F59E0B';
    return '#EF4444';
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <Typography color="text.secondary">Loading walk-ins...</Typography>
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
            Walk-Ins
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel sx={{ color: 'text.secondary' }}>View</InputLabel>
              <Select
                value={viewMode}
                label="View"
                onChange={(e) => setViewMode(e.target.value as 'daily' | 'monthly')}
                sx={{
                  bgcolor: '#0D1117',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.1)' },
                }}
              >
                <MenuItem value="daily">Daily</MenuItem>
                <MenuItem value="monthly">Monthly</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              onClick={() => setModalOpen(true)}
              sx={{
                bgcolor: '#3B82F6',
                '&:hover': { bgcolor: '#2563EB' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              + Log Walk-In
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
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Total Visitors</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                {stats.totalVisitors.toLocaleString()}
              </Typography>
              <Chip label="+12%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Today's Visitors</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#3B82F6' }}>
                {stats.todayVisitors}
              </Typography>
              <Chip label="+8" size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Conversion Rate</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
                {stats.conversionRate}%
              </Typography>
              <Chip label="+3.2%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Avg. Visit Duration</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                {stats.avgDuration} min
              </Typography>
            </Box>
          </Paper>
        </Box>

        {/* Charts Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Walk-in Trend Chart */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Visitor Analytics
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>
                  Walk-in Trends
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#3B82F6' }} />
                  <Typography variant="caption" color="text.secondary">Visitors</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#22C55E' }} />
                  <Typography variant="caption" color="text.secondary">Converted</Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{ height: 280, mt: 2 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="convertedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis
                    dataKey={viewMode === 'daily' ? 'day' : 'month'}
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
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fill="url(#visitorsGradient)"
                    name="Visitors"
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

          {/* Outcome Distribution */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Conversion Breakdown
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Outcomes
            </Typography>
            <Box sx={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={outcomeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {outcomeData.map((entry, index) => (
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
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Box sx={{ mt: 1 }}>
              {outcomeData.map((item) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: item.color }} />
                    <Typography variant="body2" color="text.secondary">{item.name}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: item.color }}>
                    {item.value}%
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>

        {/* Source & Volume Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Source Distribution */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Traffic Sources
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Where Visitors Come From
            </Typography>
            <Box sx={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sourceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis type="number" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
                  <YAxis type="category" dataKey="name" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 11 }} width={110} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: 'none',
                      borderRadius: 8,
                      color: '#fff',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Share']}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Conversion Stats */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Conversion Statistics
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 3 }}>
              Customer Journey
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Converted</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#22C55E' }}>{stats.converted.toLocaleString()}</Typography>
                </Box>
                <Chip label="46.8%" sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', color: '#22C55E', fontWeight: 600 }} />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: 'rgba(245, 158, 11, 0.1)', borderRadius: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Follow-up Required</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#F59E0B' }}>{stats.followUp.toLocaleString()}</Typography>
                </Box>
                <Chip label="32.0%" sx={{ bgcolor: 'rgba(245, 158, 11, 0.2)', color: '#F59E0B', fontWeight: 600 }} />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: 'rgba(239, 68, 68, 0.1)', borderRadius: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Lost</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#EF4444' }}>{stats.lost.toLocaleString()}</Typography>
                </Box>
                <Chip label="21.2%" sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', color: '#EF4444', fontWeight: 600 }} />
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Recent Walk-ins Table */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            Recent Activity
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
            Walk-in Details
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Customer</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Date & Time</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Source</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Purpose</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Duration</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Outcome</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Conv. Prob</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sampleWalkIns.map((walkIn) => (
                  <TableRow key={walkIn.id} hover>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: '#3B82F6', fontSize: 14 }}>
                          {walkIn.customer.split(' ').map(n => n[0]).join('')}
                        </Avatar>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                          {walkIn.customer}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Typography variant="body2">{walkIn.date}</Typography>
                      <Typography variant="caption" color="text.secondary">{walkIn.time}</Typography>
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={walkIn.source}
                        size="small"
                        variant="outlined"
                        sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: 'text.secondary' }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {walkIn.purpose}
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {walkIn.duration} min
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={walkIn.outcome}
                        size="small"
                        sx={{
                          bgcolor: getOutcomeColor(walkIn.outcome).bg,
                          color: getOutcomeColor(walkIn.outcome).color,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: getConversionColor(walkIn.conversionProb) }}
                      >
                        {Math.round(walkIn.conversionProb * 100)}%
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      {/* Log Walk-In Modal */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', minWidth: 450 },
        }}
      >
        <DialogTitle sx={{ color: '#fff', fontWeight: 600 }}>Log New Walk-In</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Customer Name"
              value={newWalkIn.customer}
              onChange={(e) => setNewWalkIn({ ...newWalkIn, customer: e.target.value })}
              fullWidth
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Source</InputLabel>
              <Select
                value={newWalkIn.source}
                label="Source"
                onChange={(e) => setNewWalkIn({ ...newWalkIn, source: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="Walk-in">Direct Walk-in</MenuItem>
                <MenuItem value="Referral">Referral</MenuItem>
                <MenuItem value="Advertisement">Advertisement</MenuItem>
                <MenuItem value="Social Media">Social Media</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Purpose"
              value={newWalkIn.purpose}
              onChange={(e) => setNewWalkIn({ ...newWalkIn, purpose: e.target.value })}
              fullWidth
              size="small"
              placeholder="e.g., Product Inquiry"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <TextField
              label="Duration (minutes)"
              value={newWalkIn.duration}
              onChange={(e) => setNewWalkIn({ ...newWalkIn, duration: e.target.value })}
              fullWidth
              size="small"
              type="number"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Outcome</InputLabel>
              <Select
                value={newWalkIn.outcome}
                label="Outcome"
                onChange={(e) => setNewWalkIn({ ...newWalkIn, outcome: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="Converted">Converted</MenuItem>
                <MenuItem value="Follow-up">Follow-up</MenuItem>
                <MenuItem value="Lost">Lost</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setModalOpen(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleLogWalkIn}
            sx={{ bgcolor: '#3B82F6', '&:hover': { bgcolor: '#2563EB' } }}
          >
            Log Walk-In
          </Button>
        </DialogActions>
      </Dialog>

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

export default WalkIns;
