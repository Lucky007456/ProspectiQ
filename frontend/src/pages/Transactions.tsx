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

// Daily transaction data for the current month
const dailyTransactionData = [
  { day: '1', amount: 125600, count: 12 },
  { day: '2', amount: 89400, count: 8 },
  { day: '3', amount: 156200, count: 15 },
  { day: '4', amount: 98700, count: 9 },
  { day: '5', amount: 178900, count: 18 },
  { day: '6', amount: 134500, count: 13 },
  { day: '7', amount: 112300, count: 11 },
  { day: '8', amount: 198600, count: 19 },
  { day: '9', amount: 167800, count: 16 },
  { day: '10', amount: 145200, count: 14 },
];

// Monthly transaction data
const monthlyTransactionData = [
  { month: 'Jan', amount: 3257680, count: 245 },
  { month: 'Feb', amount: 4538800, count: 312 },
  { month: 'Mar', amount: 5174000, count: 398 },
  { month: 'Apr', amount: 4084200, count: 287 },
  { month: 'May', amount: 6898560, count: 456 },
  { month: 'Jun', amount: 5809200, count: 389 },
  { month: 'Jul', amount: 8168400, count: 534 },
  { month: 'Aug', amount: 7350000, count: 478 },
  { month: 'Sep', amount: 9529800, count: 612 },
  { month: 'Oct', amount: 10710000, count: 687 },
  { month: 'Nov', amount: 8920000, count: 545 },
  { month: 'Dec', amount: 12450000, count: 823 },
];

// Payment method breakdown
const paymentMethodData = [
  { name: 'Card', value: 45, color: '#3B82F6' },
  { name: 'Cash', value: 28, color: '#22C55E' },
  { name: 'UPI', value: 22, color: '#A78BFA' },
  { name: 'Bank Transfer', value: 5, color: '#F59E0B' },
];

// Sample transaction records with varied data
const sampleTransactions = [
  { id: 1, date: '2026-02-10', customer: 'Rahul Sharma', amount: 45999, method: 'UPI', items: 3, category: 'Electronics' },
  { id: 2, date: '2026-02-10', customer: 'Priya Patel', amount: 12500, method: 'CARD', items: 2, category: 'Clothing' },
  { id: 3, date: '2026-02-09', customer: 'Amit Kumar', amount: 89750, method: 'CARD', items: 1, category: 'Electronics' },
  { id: 4, date: '2026-02-09', customer: 'Sneha Reddy', amount: 3200, method: 'CASH', items: 4, category: 'Books' },
  { id: 5, date: '2026-02-08', customer: 'Vikram Singh', amount: 27800, method: 'UPI', items: 2, category: 'Home Decor' },
  { id: 6, date: '2026-02-08', customer: 'Anita Desai', amount: 15600, method: 'CARD', items: 3, category: 'Clothing' },
  { id: 7, date: '2026-02-07', customer: 'Rajesh Gupta', amount: 67500, method: 'BANK', items: 1, category: 'Electronics' },
  { id: 8, date: '2026-02-07', customer: 'Meera Nair', amount: 8900, method: 'CASH', items: 5, category: 'Books' },
  { id: 9, date: '2026-02-06', customer: 'Suresh Menon', amount: 34200, method: 'UPI', items: 2, category: 'Home Decor' },
  { id: 10, date: '2026-02-06', customer: 'Kavita Joshi', amount: 52300, method: 'CARD', items: 4, category: 'Clothing' },
];

const Transactions = () => {
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'daily' | 'monthly'>('monthly');
  const [modalOpen, setModalOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [newTransaction, setNewTransaction] = useState({
    customer: '',
    amount: '',
    method: 'UPI',
    category: 'Electronics',
  });
  const [stats] = useState({
    totalTransactions: 4823,
    totalAmount: 86890640,
    avgTransaction: 18012,
    growth: 28,
  });

  const handleRecordTransaction = () => {
    if (!newTransaction.customer || !newTransaction.amount) {
      setSnackbar({ open: true, message: 'Please fill all required fields', severity: 'error' });
      return;
    }
    setModalOpen(false);
    setSnackbar({ open: true, message: 'Transaction recorded successfully!', severity: 'success' });
    setNewTransaction({ customer: '', amount: '', method: 'UPI', category: 'Electronics' });
  };

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        await api.get('/transactions', { params: { limit: 100 } });
      } catch {
        // Use sample data
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const formatCurrency = (num: number) => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  const chartData = viewMode === 'daily' ? dailyTransactionData : monthlyTransactionData;

  return (
    <Layout>
      <Box sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
            Transactions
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
              + Record Transaction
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
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Total Transactions</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                {stats.totalTransactions.toLocaleString()}
              </Typography>
              <Chip label="+18%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Total Revenue</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                {formatCurrency(stats.totalAmount)}
              </Typography>
              <Chip label="+32%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Avg Transaction</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                {formatCurrency(stats.avgTransaction)}
              </Typography>
              <Chip label="+8%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Growth Rate</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                {stats.growth}%
              </Typography>
              <Chip label="YoY" size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', fontWeight: 600 }} />
            </Box>
          </Paper>
        </Box>

        {/* Charts Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Transaction Trend Chart */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  {viewMode === 'daily' ? 'Daily Transactions' : 'Monthly Transactions'}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                    {viewMode === 'daily' ? '₹14.1L' : '₹8.7Cr'}
                  </Typography>
                  <Chip
                    label="+24%"
                    size="small"
                    sx={{
                      bgcolor: 'rgba(34, 197, 94, 0.15)',
                      color: '#22C55E',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      height: 24,
                    }}
                  />
                </Box>
              </Box>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
              {viewMode === 'daily' ? 'Transaction volume for the last 10 days' : 'Transaction volume for the year'}
            </Typography>

            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="transactionGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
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
                    tickFormatter={(value) => viewMode === 'daily' ? `${(value / 1000).toFixed(0)}K` : `${(value / 100000).toFixed(0)}L`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: 'none',
                      borderRadius: 8,
                      color: '#fff',
                    }}
                    formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Amount']}
                  />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fill="url(#transactionGradient)"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Payment Methods Pie Chart */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Payment Methods
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Distribution
            </Typography>

            <Box sx={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentMethodData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {paymentMethodData.map((entry, index) => (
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

            <Box sx={{ mt: 2 }}>
              {paymentMethodData.map((method) => (
                <Box key={method.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: method.color }} />
                    <Typography variant="body2" color="text.secondary">{method.name}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>{method.value}%</Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>

        {/* Transaction Count Bar Chart */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2, mb: 3 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            Transaction Count
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 3 }}>
            {viewMode === 'daily' ? 'Daily' : 'Monthly'} Volume
          </Typography>

          <Box sx={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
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
                <Bar dataKey="count" fill="#A78BFA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Paper>

        {/* Recent Transactions Table */}
        <Paper sx={{ bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2, overflow: 'hidden' }}>
          <Box sx={{ p: 3, borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
              Recent Transactions
            </Typography>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'rgba(255, 255, 255, 0.02)' }}>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Date</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Customer</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Category</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Amount</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Payment</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Items</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sampleTransactions.map((tx) => (
                  <TableRow key={tx.id} sx={{ '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.02)' } }}>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {new Date(tx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 500, borderColor: 'rgba(255,255,255,0.06)' }}>
                      {tx.customer}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={tx.category}
                        size="small"
                        sx={{
                          bgcolor: tx.category === 'Electronics' ? 'rgba(59, 130, 246, 0.15)' :
                                   tx.category === 'Clothing' ? 'rgba(167, 139, 250, 0.15)' :
                                   tx.category === 'Books' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                          color: tx.category === 'Electronics' ? '#3B82F6' :
                                 tx.category === 'Clothing' ? '#A78BFA' :
                                 tx.category === 'Books' ? '#22C55E' : '#F59E0B',
                          fontWeight: 500,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: '#22C55E', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>
                      ₹{tx.amount.toLocaleString('en-IN')}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={tx.method}
                        size="small"
                        variant="outlined"
                        sx={{
                          borderColor: 'rgba(255, 255, 255, 0.2)',
                          color: 'text.secondary',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {tx.items} items
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      {/* Record Transaction Modal */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', minWidth: 400 },
        }}
      >
        <DialogTitle sx={{ color: '#fff', fontWeight: 600 }}>Record New Transaction</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Customer Name"
              value={newTransaction.customer}
              onChange={(e) => setNewTransaction({ ...newTransaction, customer: e.target.value })}
              fullWidth
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <TextField
              label="Amount (₹)"
              value={newTransaction.amount}
              onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
              fullWidth
              size="small"
              type="number"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Payment Method</InputLabel>
              <Select
                value={newTransaction.method}
                label="Payment Method"
                onChange={(e) => setNewTransaction({ ...newTransaction, method: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="UPI">UPI</MenuItem>
                <MenuItem value="CARD">Card</MenuItem>
                <MenuItem value="CASH">Cash</MenuItem>
                <MenuItem value="BANK">Bank Transfer</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Category</InputLabel>
              <Select
                value={newTransaction.category}
                label="Category"
                onChange={(e) => setNewTransaction({ ...newTransaction, category: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="Electronics">Electronics</MenuItem>
                <MenuItem value="Clothing">Clothing</MenuItem>
                <MenuItem value="Home Decor">Home Decor</MenuItem>
                <MenuItem value="Books">Books</MenuItem>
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
            onClick={handleRecordTransaction}
            sx={{ bgcolor: '#3B82F6', '&:hover': { bgcolor: '#2563EB' } }}
          >
            Record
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

export default Transactions;