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

// Daily dispute data
const dailyDisputeData = [
  { day: '1', count: 8, resolved: 5 },
  { day: '2', count: 12, resolved: 7 },
  { day: '3', count: 6, resolved: 4 },
  { day: '4', count: 15, resolved: 9 },
  { day: '5', count: 9, resolved: 6 },
  { day: '6', count: 11, resolved: 8 },
  { day: '7', count: 7, resolved: 5 },
  { day: '8', count: 14, resolved: 10 },
  { day: '9', count: 10, resolved: 7 },
  { day: '10', count: 8, resolved: 6 },
];

// Monthly dispute data
const monthlyDisputeData = [
  { month: 'Jan', count: 45, resolved: 38 },
  { month: 'Feb', count: 52, resolved: 44 },
  { month: 'Mar', count: 38, resolved: 32 },
  { month: 'Apr', count: 61, resolved: 48 },
  { month: 'May', count: 48, resolved: 41 },
  { month: 'Jun', count: 55, resolved: 47 },
  { month: 'Jul', count: 42, resolved: 36 },
  { month: 'Aug', count: 67, resolved: 54 },
  { month: 'Sep', count: 53, resolved: 45 },
  { month: 'Oct', count: 49, resolved: 42 },
  { month: 'Nov', count: 58, resolved: 51 },
  { month: 'Dec', count: 44, resolved: 39 },
];

// Status distribution
const statusData = [
  { name: 'Open', value: 28, color: '#3B82F6' },
  { name: 'In Progress', value: 35, color: '#F59E0B' },
  { name: 'Resolved', value: 30, color: '#22C55E' },
  { name: 'Escalated', value: 7, color: '#EF4444' },
];

// Priority distribution
const priorityData = [
  { name: 'Critical', value: 12, color: '#EF4444' },
  { name: 'High', value: 28, color: '#F59E0B' },
  { name: 'Medium', value: 42, color: '#FBBF24' },
  { name: 'Low', value: 18, color: '#22C55E' },
];

// Sample dispute records
const sampleDisputes = [
  { id: 1, date: '2026-02-10', customer: 'Rahul Sharma', type: 'Product Quality', description: 'Received damaged electronic item, screen cracked on arrival', priority: 'HIGH', status: 'OPEN', amount: 45999 },
  { id: 2, date: '2026-02-10', customer: 'Priya Patel', type: 'Wrong Item', description: 'Ordered blue dress but received red color', priority: 'MEDIUM', status: 'IN_PROGRESS', amount: 2500 },
  { id: 3, date: '2026-02-09', customer: 'Amit Kumar', type: 'Refund Issue', description: 'Refund not received after 15 days of return', priority: 'HIGH', status: 'ESCALATED', amount: 89750 },
  { id: 4, date: '2026-02-09', customer: 'Sneha Reddy', type: 'Delivery Delay', description: 'Order delayed by 2 weeks, no updates provided', priority: 'LOW', status: 'RESOLVED', amount: 3200 },
  { id: 5, date: '2026-02-08', customer: 'Vikram Singh', type: 'Billing Error', description: 'Charged twice for single purchase', priority: 'CRITICAL', status: 'OPEN', amount: 27800 },
  { id: 6, date: '2026-02-08', customer: 'Anita Desai', type: 'Service Issue', description: 'Installation service not provided as promised', priority: 'MEDIUM', status: 'IN_PROGRESS', amount: 15600 },
  { id: 7, date: '2026-02-07', customer: 'Rajesh Gupta', type: 'Product Quality', description: 'Laptop overheating issue, fan not working', priority: 'HIGH', status: 'OPEN', amount: 67500 },
  { id: 8, date: '2026-02-07', customer: 'Meera Nair', type: 'Missing Items', description: 'Partial delivery - 2 books missing from order', priority: 'LOW', status: 'RESOLVED', amount: 1800 },
  { id: 9, date: '2026-02-06', customer: 'Suresh Menon', type: 'Wrong Item', description: 'Received different furniture model than ordered', priority: 'MEDIUM', status: 'IN_PROGRESS', amount: 34200 },
  { id: 10, date: '2026-02-06', customer: 'Kavita Joshi', type: 'Refund Issue', description: 'Partial refund received, ₹5000 still pending', priority: 'HIGH', status: 'ESCALATED', amount: 52300 },
];

const Disputes = () => {
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'daily' | 'monthly'>('monthly');
  const [modalOpen, setModalOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [newDispute, setNewDispute] = useState({
    customer: '',
    type: 'Product Quality',
    description: '',
    priority: 'MEDIUM',
  });
  const [stats] = useState({
    totalDisputes: 612,
    openDisputes: 171,
    resolvedDisputes: 184,
    escalatedDisputes: 43,
    resolutionRate: 85,
    avgResolutionTime: 2.4,
  });

  const handleCreateDispute = () => {
    if (!newDispute.customer || !newDispute.description) {
      setSnackbar({ open: true, message: 'Please fill all required fields', severity: 'error' });
      return;
    }
    setModalOpen(false);
    setSnackbar({ open: true, message: 'Dispute created successfully!', severity: 'success' });
    setNewDispute({ customer: '', type: 'Product Quality', description: '', priority: 'MEDIUM' });
  };

  useEffect(() => {
    const fetchDisputes = async () => {
      try {
        await api.get('/disputes', { params: { limit: 100 } });
      } catch {
        // Use sample data
      } finally {
        setLoading(false);
      }
    };
    fetchDisputes();
  }, []);

  const chartData = viewMode === 'daily' ? dailyDisputeData : monthlyDisputeData;

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, { bg: string; color: string }> = {
      CRITICAL: { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' },
      HIGH: { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' },
      MEDIUM: { bg: 'rgba(251, 191, 36, 0.15)', color: '#FBBF24' },
      LOW: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' },
    };
    return colors[priority] || { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' };
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; color: string }> = {
      OPEN: { bg: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6' },
      IN_PROGRESS: { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' },
      RESOLVED: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' },
      ESCALATED: { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' },
      CLOSED: { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' },
    };
    return colors[status] || { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' };
  };

  return (
    <Layout>
      <Box sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
            Disputes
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
              + Create Dispute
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
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Total Disputes</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                {stats.totalDisputes}
              </Typography>
              <Chip label="-8%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Open Disputes</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#3B82F6' }}>
                {stats.openDisputes}
              </Typography>
              <Chip label="28%" size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Resolved</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
                {stats.resolvedDisputes}
              </Typography>
              <Chip label="+12%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Escalated</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#EF4444' }}>
                {stats.escalatedDisputes}
              </Typography>
              <Chip label="-15%" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', fontWeight: 600 }} />
            </Box>
          </Paper>
        </Box>

        {/* Charts Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Dispute Trend Chart */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  {viewMode === 'daily' ? 'Daily Disputes' : 'Monthly Disputes'}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                    {viewMode === 'daily' ? '100' : '612'}
                  </Typography>
                  <Chip
                    label="-8%"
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
              {viewMode === 'daily' ? 'Disputes filed in the last 10 days' : 'Disputes filed throughout the year'}
            </Typography>

            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="disputeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="resolvedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={0.4} />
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
                    dataKey="count"
                    stroke="#EF4444"
                    strokeWidth={2}
                    fill="url(#disputeGradient)"
                    dot={false}
                    name="Total"
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    stroke="#22C55E"
                    strokeWidth={2}
                    fill="url(#resolvedGradient)"
                    dot={false}
                    name="Resolved"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Status Distribution Pie Chart */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Status Distribution
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              By Status
            </Typography>

            <Box sx={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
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
              {statusData.map((item) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: item.color }} />
                    <Typography variant="body2" color="text.secondary">{item.name}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>{item.value}%</Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>

        {/* Priority Bar Chart */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2, mb: 3 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            Priority Breakdown
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 3 }}>
            Disputes by Priority
          </Typography>

          <Box sx={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                <XAxis type="number" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#6B7280"
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: 'none',
                    borderRadius: 8,
                    color: '#fff',
                  }}
                  formatter={(value: number) => [`${value}%`, 'Percentage']}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Paper>

        {/* Recent Disputes Table */}
        <Paper sx={{ bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2, overflow: 'hidden' }}>
          <Box sx={{ p: 3, borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
              Recent Disputes
            </Typography>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'rgba(255, 255, 255, 0.02)' }}>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Date</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Customer</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Type</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Description</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Amount</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Priority</TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sampleDisputes.map((dispute) => (
                  <TableRow key={dispute.id} sx={{ '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.02)' } }}>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {new Date(dispute.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 500, borderColor: 'rgba(255,255,255,0.06)' }}>
                      {dispute.customer}
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {dispute.type}
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', maxWidth: 200 }}>
                      <Typography variant="body2" noWrap title={dispute.description}>
                        {dispute.description}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 500, borderColor: 'rgba(255,255,255,0.06)' }}>
                      ₹{dispute.amount.toLocaleString('en-IN')}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={dispute.priority}
                        size="small"
                        sx={{
                          bgcolor: getPriorityColor(dispute.priority).bg,
                          color: getPriorityColor(dispute.priority).color,
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={dispute.status.replace('_', ' ')}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(dispute.status).bg,
                          color: getStatusColor(dispute.status).color,
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
      {/* Create Dispute Modal */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', minWidth: 450 },
        }}
      >
        <DialogTitle sx={{ color: '#fff', fontWeight: 600 }}>Create New Dispute</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Customer Name"
              value={newDispute.customer}
              onChange={(e) => setNewDispute({ ...newDispute, customer: e.target.value })}
              fullWidth
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Dispute Type</InputLabel>
              <Select
                value={newDispute.type}
                label="Dispute Type"
                onChange={(e) => setNewDispute({ ...newDispute, type: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="Product Quality">Product Quality</MenuItem>
                <MenuItem value="Wrong Item">Wrong Item</MenuItem>
                <MenuItem value="Refund Issue">Refund Issue</MenuItem>
                <MenuItem value="Delivery Delay">Delivery Delay</MenuItem>
                <MenuItem value="Billing Error">Billing Error</MenuItem>
                <MenuItem value="Service Issue">Service Issue</MenuItem>
                <MenuItem value="Missing Items">Missing Items</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Priority</InputLabel>
              <Select
                value={newDispute.priority}
                label="Priority"
                onChange={(e) => setNewDispute({ ...newDispute, priority: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="LOW">Low</MenuItem>
                <MenuItem value="MEDIUM">Medium</MenuItem>
                <MenuItem value="HIGH">High</MenuItem>
                <MenuItem value="CRITICAL">Critical</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Description"
              value={newDispute.description}
              onChange={(e) => setNewDispute({ ...newDispute, description: e.target.value })}
              fullWidth
              size="small"
              multiline
              rows={3}
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setModalOpen(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleCreateDispute}
            sx={{ bgcolor: '#3B82F6', '&:hover': { bgcolor: '#2563EB' } }}
          >
            Create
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
      </Snackbar>    </Layout>
  );
};

export default Disputes;