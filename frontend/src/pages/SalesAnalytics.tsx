import { useState } from 'react';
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Snackbar,
  Alert,
} from '@mui/material';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import ReceiptIcon from '@mui/icons-material/Receipt';
import DownloadIcon from '@mui/icons-material/Download';
import CategoryIcon from '@mui/icons-material/Category';
import StorefrontIcon from '@mui/icons-material/Storefront';
import Layout from '../components/Layout';
import {
  BarChart,
  Bar,
  Area,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// Daily ABQ and ABV data
const dailyData = [
  { date: 'Feb 1', abq: 2.4, abv: 5420, transactions: 145 },
  { date: 'Feb 2', abq: 2.6, abv: 5890, transactions: 167 },
  { date: 'Feb 3', abq: 2.3, abv: 5120, transactions: 134 },
  { date: 'Feb 4', abq: 2.8, abv: 6340, transactions: 189 },
  { date: 'Feb 5', abq: 3.1, abv: 7120, transactions: 212 },
  { date: 'Feb 6', abq: 2.9, abv: 6780, transactions: 198 },
  { date: 'Feb 7', abq: 3.2, abv: 7450, transactions: 234 },
  { date: 'Feb 8', abq: 3.4, abv: 7890, transactions: 256 },
  { date: 'Feb 9', abq: 3.1, abv: 7230, transactions: 223 },
  { date: 'Feb 10', abq: 3.3, abv: 7650, transactions: 245 },
];

// Monthly comparison data
const monthlyData = [
  { month: 'Jan', abq: 2.5, abv: 5600, revenue: 4560000 },
  { month: 'Feb', abq: 2.8, abv: 6200, revenue: 5120000 },
  { month: 'Mar', abq: 2.6, abv: 5800, revenue: 4890000 },
  { month: 'Apr', abq: 2.9, abv: 6500, revenue: 5340000 },
  { month: 'May', abq: 3.1, abv: 6900, revenue: 5780000 },
  { month: 'Jun', abq: 2.8, abv: 6100, revenue: 5020000 },
  { month: 'Jul', abq: 3.0, abv: 6700, revenue: 5560000 },
  { month: 'Aug', abq: 2.9, abv: 6400, revenue: 5230000 },
  { month: 'Sep', abq: 3.2, abv: 7100, revenue: 6010000 },
  { month: 'Oct', abq: 3.4, abv: 7500, revenue: 6450000 },
  { month: 'Nov', abq: 3.1, abv: 6800, revenue: 5890000 },
  { month: 'Dec', abq: 3.6, abv: 8200, revenue: 7120000 },
];

// Category-wise ABQ/ABV
const categoryData = [
  { category: 'Electronics', abq: 1.8, abv: 45600, transactions: 456, revenue: 20793600 },
  { category: 'Home Appliances', abq: 2.2, abv: 28900, transactions: 312, revenue: 9016800 },
  { category: 'Mobile Phones', abq: 1.4, abv: 52300, transactions: 567, revenue: 29654100 },
  { category: 'Accessories', abq: 4.2, abv: 3200, transactions: 1234, revenue: 3948800 },
  { category: 'Gaming', abq: 2.8, abv: 18500, transactions: 234, revenue: 4329000 },
  { category: 'Cameras', abq: 1.6, abv: 67800, transactions: 89, revenue: 6034200 },
  { category: 'Wearables', abq: 2.1, abv: 12400, transactions: 345, revenue: 4278000 },
  { category: 'Smart Home', abq: 3.4, abv: 8900, transactions: 278, revenue: 2474200 },
];

// Hourly sales pattern
const hourlyData = [
  { hour: '9 AM', transactions: 23, abv: 4500 },
  { hour: '10 AM', transactions: 45, abv: 5200 },
  { hour: '11 AM', transactions: 67, abv: 5800 },
  { hour: '12 PM', transactions: 89, abv: 6200 },
  { hour: '1 PM', transactions: 78, abv: 5900 },
  { hour: '2 PM', transactions: 92, abv: 6500 },
  { hour: '3 PM', transactions: 105, abv: 7100 },
  { hour: '4 PM', transactions: 118, abv: 7600 },
  { hour: '5 PM', transactions: 134, abv: 8200 },
  { hour: '6 PM', transactions: 156, abv: 8900 },
  { hour: '7 PM', transactions: 145, abv: 8400 },
  { hour: '8 PM', transactions: 112, abv: 7200 },
  { hour: '9 PM', transactions: 67, abv: 5600 },
];

// Top billing transactions
const topTransactions = [
  { id: 'TXN-9012', customer: 'Rajesh Kumar', items: 8, amount: 234500, datetime: '2026-02-10 18:45' },
  { id: 'TXN-9008', customer: 'Anita Desai', items: 5, amount: 189900, datetime: '2026-02-10 16:30' },
  { id: 'TXN-9003', customer: 'Vikram Singh', items: 3, amount: 156700, datetime: '2026-02-10 14:15' },
  { id: 'TXN-8997', customer: 'Priya Sharma', items: 4, amount: 134800, datetime: '2026-02-10 12:22' },
  { id: 'TXN-8991', customer: 'Rahul Gupta', items: 6, amount: 112500, datetime: '2026-02-10 11:08' },
];

const SalesAnalytics = () => {
  const [timeRange, setTimeRange] = useState('today');
  const [view, setView] = useState<'daily' | 'monthly'>('daily');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  const stats = {
    todayABQ: 3.3,
    todayABV: 7650,
    todayTransactions: 245,
    todayRevenue: 1874250,
    abqChange: 8.5,
    abvChange: 12.3,
    transactionsChange: 15.2,
    revenueChange: 18.7,
    avgItemsPerBasket: 3.3,
    avgBasketValue: 7650,
    peakHour: '6 PM',
    topCategory: 'Mobile Phones',
  };

  const formatCurrency = (num: number) => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting sales analytics report...', severity: 'success' });
  };

  return (
    <Layout>
      <Box sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
              Sales Analytics
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ABQ & ABV Performance Tracking
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <FormControl size="small" sx={{ minWidth: 130 }}>
              <InputLabel sx={{ color: 'text.secondary' }}>Period</InputLabel>
              <Select
                value={timeRange}
                label="Period"
                onChange={(e) => setTimeRange(e.target.value)}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="today">Today</MenuItem>
                <MenuItem value="week">This Week</MenuItem>
                <MenuItem value="month">This Month</MenuItem>
                <MenuItem value="quarter">This Quarter</MenuItem>
                <MenuItem value="year">This Year</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleExport}
              sx={{
                bgcolor: '#3B82F6',
                '&:hover': { bgcolor: '#2563EB' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Export Report
            </Button>
          </Box>
        </Box>

        {/* Key Metrics */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
            gap: 2.5,
            mb: 3,
          }}
        >
          {/* ABQ Card */}
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1.5, bgcolor: 'rgba(167, 139, 250, 0.15)', borderRadius: 2 }}>
                  <ShoppingBasketIcon sx={{ color: '#A78BFA' }} />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Avg Basket Qty (ABQ)</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#A78BFA' }}>
                    {stats.todayABQ}
                  </Typography>
                </Box>
              </Box>
              <Chip
                icon={stats.abqChange > 0 ? <TrendingUpIcon sx={{ fontSize: 14 }} /> : <TrendingDownIcon sx={{ fontSize: 14 }} />}
                label={`${stats.abqChange > 0 ? '+' : ''}${stats.abqChange}%`}
                size="small"
                sx={{
                  bgcolor: stats.abqChange > 0 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: stats.abqChange > 0 ? '#22C55E' : '#EF4444',
                  fontWeight: 600,
                }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Items per transaction
            </Typography>
          </Paper>

          {/* ABV Card */}
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1.5, bgcolor: 'rgba(34, 197, 94, 0.15)', borderRadius: 2 }}>
                  <AttachMoneyIcon sx={{ color: '#22C55E' }} />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Avg Basket Value (ABV)</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
                    ₹{stats.todayABV.toLocaleString()}
                  </Typography>
                </Box>
              </Box>
              <Chip
                icon={stats.abvChange > 0 ? <TrendingUpIcon sx={{ fontSize: 14 }} /> : <TrendingDownIcon sx={{ fontSize: 14 }} />}
                label={`${stats.abvChange > 0 ? '+' : ''}${stats.abvChange}%`}
                size="small"
                sx={{
                  bgcolor: stats.abvChange > 0 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: stats.abvChange > 0 ? '#22C55E' : '#EF4444',
                  fontWeight: 600,
                }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Value per transaction
            </Typography>
          </Paper>

          {/* Transactions Card */}
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1.5, bgcolor: 'rgba(59, 130, 246, 0.15)', borderRadius: 2 }}>
                  <ReceiptIcon sx={{ color: '#3B82F6' }} />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Transactions</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#3B82F6' }}>
                    {stats.todayTransactions}
                  </Typography>
                </Box>
              </Box>
              <Chip
                icon={stats.transactionsChange > 0 ? <TrendingUpIcon sx={{ fontSize: 14 }} /> : <TrendingDownIcon sx={{ fontSize: 14 }} />}
                label={`${stats.transactionsChange > 0 ? '+' : ''}${stats.transactionsChange}%`}
                size="small"
                sx={{
                  bgcolor: stats.transactionsChange > 0 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: stats.transactionsChange > 0 ? '#22C55E' : '#EF4444',
                  fontWeight: 600,
                }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Total bills generated
            </Typography>
          </Paper>

          {/* Revenue Card */}
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1.5, bgcolor: 'rgba(245, 158, 11, 0.15)', borderRadius: 2 }}>
                  <StorefrontIcon sx={{ color: '#F59E0B' }} />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Total Revenue</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                    {formatCurrency(stats.todayRevenue)}
                  </Typography>
                </Box>
              </Box>
              <Chip
                icon={stats.revenueChange > 0 ? <TrendingUpIcon sx={{ fontSize: 14 }} /> : <TrendingDownIcon sx={{ fontSize: 14 }} />}
                label={`${stats.revenueChange > 0 ? '+' : ''}${stats.revenueChange}%`}
                size="small"
                sx={{
                  bgcolor: stats.revenueChange > 0 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: stats.revenueChange > 0 ? '#22C55E' : '#EF4444',
                  fontWeight: 600,
                }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              ABQ × ABV × Transactions
            </Typography>
          </Paper>
        </Box>

        {/* Charts Row 1 */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* ABQ & ABV Trend */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Performance Metrics</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>
                  ABQ & ABV Trend
                </Typography>
              </Box>
              <ToggleButtonGroup
                value={view}
                exclusive
                onChange={(_, v) => v && setView(v)}
                size="small"
              >
                <ToggleButton value="daily" sx={{ color: 'text.secondary', '&.Mui-selected': { color: '#3B82F6', bgcolor: 'rgba(59, 130, 246, 0.15)' } }}>
                  Daily
                </ToggleButton>
                <ToggleButton value="monthly" sx={{ color: 'text.secondary', '&.Mui-selected': { color: '#3B82F6', bgcolor: 'rgba(59, 130, 246, 0.15)' } }}>
                  Monthly
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={view === 'daily' ? dailyData : monthlyData}>
                  <defs>
                    <linearGradient id="abvGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis dataKey={view === 'daily' ? 'date' : 'month'} stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis yAxisId="left" stroke="#A78BFA" tick={{ fill: '#A78BFA', fontSize: 12 }} domain={[0, 5]} />
                  <YAxis yAxisId="right" orientation="right" stroke="#22C55E" tick={{ fill: '#22C55E', fontSize: 12 }} tickFormatter={(v) => `₹${v/1000}K`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: 8, color: '#fff' }}
                    formatter={(value: number, name: string) => [
                      name === 'abq' ? value.toFixed(1) : `₹${value.toLocaleString()}`,
                      name === 'abq' ? 'ABQ (Items)' : 'ABV (Value)'
                    ]}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="abq" fill="#A78BFA" name="ABQ (Items)" radius={[4, 4, 0, 0]} />
                  <Area yAxisId="right" type="monotone" dataKey="abv" stroke="#22C55E" strokeWidth={2} fill="url(#abvGradient)" name="ABV (Value)" />
                </ComposedChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Hourly Pattern */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary">Peak Hours</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Sales Pattern
            </Typography>
            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis type="number" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 10 }} />
                  <YAxis dataKey="hour" type="category" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 10 }} width={50} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: 8, color: '#fff' }}
                  />
                  <Bar dataKey="transactions" fill="#3B82F6" name="Transactions" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
            <Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(59, 130, 246, 0.1)', borderRadius: 2 }}>
              <Typography variant="body2" sx={{ color: '#3B82F6' }}>
                🕕 Peak Hour: <strong>{stats.peakHour}</strong> with highest footfall
              </Typography>
            </Box>
          </Paper>
        </Box>

        {/* Category Performance */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body2" color="text.secondary">Category Analysis</Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>
                ABQ & ABV by Category
              </Typography>
            </Box>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Category</TableCell>
                  <TableCell align="center" sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>ABQ (Avg Items)</TableCell>
                  <TableCell align="center" sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>ABV (Avg Value)</TableCell>
                  <TableCell align="center" sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Transactions</TableCell>
                  <TableCell align="right" sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Revenue</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categoryData.map((cat) => (
                  <TableRow key={cat.category} hover>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ p: 1, bgcolor: 'rgba(59, 130, 246, 0.15)', borderRadius: 1 }}>
                          <CategoryIcon sx={{ color: '#3B82F6', fontSize: 18 }} />
                        </Box>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                          {cat.category}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="center" sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={cat.abq.toFixed(1)}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(167, 139, 250, 0.15)',
                          color: '#A78BFA',
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                    <TableCell align="center" sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Typography variant="body2" sx={{ color: '#22C55E', fontWeight: 600 }}>
                        ₹{cat.abv.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="center" sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {cat.transactions.toLocaleString()}
                    </TableCell>
                    <TableCell align="right" sx={{ color: '#F59E0B', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>
                      {formatCurrency(cat.revenue)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* Top Transactions */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary">Today's Highlights</Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
            Top Billing Transactions
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Transaction ID</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Customer</TableCell>
                  <TableCell align="center" sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Items</TableCell>
                  <TableCell align="right" sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Amount</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Date & Time</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {topTransactions.map((txn, index) => (
                  <TableRow key={txn.id} hover>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {index < 3 && (
                          <Chip
                            label={`#${index + 1}`}
                            size="small"
                            sx={{
                              bgcolor: index === 0 ? 'rgba(245, 158, 11, 0.2)' : index === 1 ? 'rgba(156, 163, 175, 0.2)' : 'rgba(205, 127, 50, 0.2)',
                              color: index === 0 ? '#F59E0B' : index === 1 ? '#9CA3AF' : '#CD7F32',
                              fontWeight: 700,
                              fontSize: 10,
                              height: 20,
                            }}
                          />
                        )}
                        <Typography variant="body2" sx={{ color: '#3B82F6', fontWeight: 500 }}>
                          {txn.id}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {txn.customer}
                    </TableCell>
                    <TableCell align="center" sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={txn.items}
                        size="small"
                        sx={{ bgcolor: 'rgba(167, 139, 250, 0.15)', color: '#A78BFA', fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ color: '#22C55E', fontWeight: 700, borderColor: 'rgba(255,255,255,0.06)' }}>
                      ₹{txn.amount.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {txn.datetime}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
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

export default SalesAnalytics;
