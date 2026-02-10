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
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Avatar,
  Divider,
  IconButton,
  Snackbar,
  Alert,
  LinearProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import CardMembershipIcon from '@mui/icons-material/CardMembership';
import StarIcon from '@mui/icons-material/Star';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import WarningIcon from '@mui/icons-material/Warning';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import CloseIcon from '@mui/icons-material/Close';
import Layout from '../components/Layout';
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
} from 'recharts';
import api from '../lib/axios';

// Segment distribution
const segmentData = [
  { name: 'VIP', value: 245, color: '#A78BFA' },
  { name: 'Premium', value: 892, color: '#3B82F6' },
  { name: 'Regular', value: 2156, color: '#22C55E' },
  { name: 'New', value: 1023, color: '#F59E0B' },
  { name: 'At-Risk', value: 246, color: '#EF4444' },
];

// Monthly customer growth
const customerGrowthData = [
  { month: 'Jan', new: 145, churned: 23 },
  { month: 'Feb', new: 178, churned: 31 },
  { month: 'Mar', new: 212, churned: 28 },
  { month: 'Apr', new: 189, churned: 35 },
  { month: 'May', new: 256, churned: 29 },
  { month: 'Jun', new: 234, churned: 41 },
  { month: 'Jul', new: 298, churned: 38 },
  { month: 'Aug', new: 267, churned: 33 },
  { month: 'Sep', new: 312, churned: 45 },
  { month: 'Oct', new: 345, churned: 42 },
  { month: 'Nov', new: 289, churned: 37 },
  { month: 'Dec', new: 378, churned: 48 },
];

// Sample customer data with comprehensive details
const sampleCustomers = [
  {
    id: 'CUS-0001',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    phone: '+91 98765 43210',
    email: 'rajesh.kumar@email.com',
    segment: 'VIP',
    membership: { active: true, tier: 'Platinum', since: '2023-03-15', expiry: '2027-03-15' },
    points: { current: 12450, lifetime: 45600, redeemed: 33150 },
    score: 92,
    churnRisk: 'Low',
    totalPurchases: 156,
    totalSpent: 892500,
    avgOrderValue: 5721,
    lastVisit: '2026-02-09',
    registeredDate: '2022-06-12',
    purchases: [
      { id: 'TXN-8821', date: '2026-02-09', items: 'Samsung Galaxy S24 Ultra', amount: 134999, status: 'Completed' },
      { id: 'TXN-8756', date: '2026-01-28', items: 'Sony WH-1000XM5', amount: 29990, status: 'Completed' },
      { id: 'TXN-8634', date: '2026-01-15', items: 'MacBook Air M3', amount: 114900, status: 'Completed' },
    ],
    disputes: [
      { id: 'DSP-0234', date: '2025-11-20', type: 'Product Quality', status: 'Resolved', amount: 45999 },
    ],
    warranties: [
      { id: 'WRN-1123', product: 'Samsung Galaxy S24 Ultra', purchaseDate: '2026-02-09', expiryDate: '2028-02-09', status: 'Active' },
      { id: 'WRN-1089', product: 'MacBook Air M3', purchaseDate: '2026-01-15', expiryDate: '2028-01-15', status: 'Active' },
    ],
  },
  {
    id: 'CUS-0002',
    firstName: 'Priya',
    lastName: 'Sharma',
    phone: '+91 87654 32109',
    email: 'priya.sharma@email.com',
    segment: 'Premium',
    membership: { active: true, tier: 'Gold', since: '2024-01-10', expiry: '2026-01-10' },
    points: { current: 5680, lifetime: 18900, redeemed: 13220 },
    score: 78,
    churnRisk: 'Medium',
    totalPurchases: 45,
    totalSpent: 234500,
    avgOrderValue: 5211,
    lastVisit: '2026-02-05',
    registeredDate: '2023-08-22',
    purchases: [
      { id: 'TXN-8745', date: '2026-02-05', items: 'iPhone 15 Pro', amount: 134900, status: 'Completed' },
      { id: 'TXN-8612', date: '2026-01-12', items: 'AirPods Pro 2', amount: 24900, status: 'Completed' },
    ],
    disputes: [],
    warranties: [
      { id: 'WRN-1098', product: 'iPhone 15 Pro', purchaseDate: '2026-02-05', expiryDate: '2027-02-05', status: 'Active' },
    ],
  },
  {
    id: 'CUS-0003',
    firstName: 'Amit',
    lastName: 'Patel',
    phone: '+91 76543 21098',
    email: 'amit.patel@email.com',
    segment: 'Regular',
    membership: { active: false, tier: null, since: null, expiry: null },
    points: { current: 1250, lifetime: 4500, redeemed: 3250 },
    score: 65,
    churnRisk: 'Low',
    totalPurchases: 23,
    totalSpent: 89600,
    avgOrderValue: 3896,
    lastVisit: '2026-01-28',
    registeredDate: '2024-02-15',
    purchases: [
      { id: 'TXN-8689', date: '2026-01-28', items: 'Dell Monitor 27"', amount: 24999, status: 'Completed' },
      { id: 'TXN-8534', date: '2025-12-18', items: 'Logitech MX Master 3', amount: 8995, status: 'Completed' },
    ],
    disputes: [
      { id: 'DSP-0312', date: '2025-12-22', type: 'Delivery Delay', status: 'Resolved', amount: 24999 },
    ],
    warranties: [
      { id: 'WRN-1056', product: 'Dell Monitor 27"', purchaseDate: '2026-01-28', expiryDate: '2029-01-28', status: 'Active' },
    ],
  },
  {
    id: 'CUS-0004',
    firstName: 'Sneha',
    lastName: 'Reddy',
    phone: '+91 65432 10987',
    email: 'sneha.reddy@email.com',
    segment: 'New',
    membership: { active: false, tier: null, since: null, expiry: null },
    points: { current: 320, lifetime: 320, redeemed: 0 },
    score: 58,
    churnRisk: 'Medium',
    totalPurchases: 3,
    totalSpent: 12800,
    avgOrderValue: 4267,
    lastVisit: '2026-02-08',
    registeredDate: '2026-01-05',
    purchases: [
      { id: 'TXN-8801', date: '2026-02-08', items: 'Kindle Paperwhite', amount: 14999, status: 'Completed' },
    ],
    disputes: [],
    warranties: [],
  },
  {
    id: 'CUS-0005',
    firstName: 'Vikram',
    lastName: 'Singh',
    phone: '+91 54321 09876',
    email: 'vikram.singh@email.com',
    segment: 'At-Risk',
    membership: { active: true, tier: 'Silver', since: '2024-06-20', expiry: '2026-06-20' },
    points: { current: 890, lifetime: 12400, redeemed: 11510 },
    score: 42,
    churnRisk: 'High',
    totalPurchases: 67,
    totalSpent: 312000,
    avgOrderValue: 4657,
    lastVisit: '2025-11-15',
    registeredDate: '2022-11-08',
    purchases: [
      { id: 'TXN-7234', date: '2025-11-15', items: 'Samsung TV 55"', amount: 89999, status: 'Completed' },
      { id: 'TXN-7156', date: '2025-10-22', items: 'LG Soundbar', amount: 34990, status: 'Completed' },
    ],
    disputes: [
      { id: 'DSP-0289', date: '2025-11-20', type: 'Product Quality', status: 'Open', amount: 89999 },
      { id: 'DSP-0256', date: '2025-09-12', type: 'Refund Issue', status: 'Escalated', amount: 34990 },
    ],
    warranties: [
      { id: 'WRN-0987', product: 'Samsung TV 55"', purchaseDate: '2025-11-15', expiryDate: '2027-11-15', status: 'Active' },
    ],
  },
  {
    id: 'CUS-0006',
    firstName: 'Anita',
    lastName: 'Desai',
    phone: '+91 43210 98765',
    email: 'anita.desai@email.com',
    segment: 'VIP',
    membership: { active: true, tier: 'Platinum', since: '2022-08-10', expiry: '2027-08-10' },
    points: { current: 18900, lifetime: 67500, redeemed: 48600 },
    score: 95,
    churnRisk: 'Low',
    totalPurchases: 234,
    totalSpent: 1456000,
    avgOrderValue: 6222,
    lastVisit: '2026-02-10',
    registeredDate: '2021-03-18',
    purchases: [
      { id: 'TXN-8856', date: '2026-02-10', items: 'Apple Watch Ultra 2', amount: 89900, status: 'Completed' },
      { id: 'TXN-8823', date: '2026-02-06', items: 'iPad Pro 12.9"', amount: 112900, status: 'Completed' },
      { id: 'TXN-8789', date: '2026-01-30', items: 'Dyson V15 Detect', amount: 62900, status: 'Completed' },
    ],
    disputes: [],
    warranties: [
      { id: 'WRN-1134', product: 'Apple Watch Ultra 2', purchaseDate: '2026-02-10', expiryDate: '2028-02-10', status: 'Active' },
      { id: 'WRN-1128', product: 'iPad Pro 12.9"', purchaseDate: '2026-02-06', expiryDate: '2028-02-06', status: 'Active' },
    ],
  },
  {
    id: 'CUS-0007',
    firstName: 'Rahul',
    lastName: 'Gupta',
    phone: '+91 32109 87654',
    email: 'rahul.gupta@email.com',
    segment: 'Premium',
    membership: { active: true, tier: 'Gold', since: '2023-11-25', expiry: '2025-11-25' },
    points: { current: 7850, lifetime: 28900, redeemed: 21050 },
    score: 82,
    churnRisk: 'Low',
    totalPurchases: 89,
    totalSpent: 456700,
    avgOrderValue: 5131,
    lastVisit: '2026-02-07',
    registeredDate: '2022-09-14',
    purchases: [
      { id: 'TXN-8778', date: '2026-02-07', items: 'Canon EOS R6 Mark II', amount: 225990, status: 'Completed' },
      { id: 'TXN-8654', date: '2026-01-18', items: 'DJI Mini 4 Pro', amount: 104900, status: 'Completed' },
    ],
    disputes: [
      { id: 'DSP-0198', date: '2025-08-15', type: 'Wrong Item', status: 'Resolved', amount: 15999 },
    ],
    warranties: [
      { id: 'WRN-1112', product: 'Canon EOS R6 Mark II', purchaseDate: '2026-02-07', expiryDate: '2028-02-07', status: 'Active' },
    ],
  },
  {
    id: 'CUS-0008',
    firstName: 'Meera',
    lastName: 'Nair',
    phone: '+91 21098 76543',
    email: 'meera.nair@email.com',
    segment: 'Regular',
    membership: { active: false, tier: null, since: null, expiry: null },
    points: { current: 2340, lifetime: 8900, redeemed: 6560 },
    score: 71,
    churnRisk: 'Low',
    totalPurchases: 34,
    totalSpent: 178500,
    avgOrderValue: 5250,
    lastVisit: '2026-02-03',
    registeredDate: '2023-05-28',
    purchases: [
      { id: 'TXN-8712', date: '2026-02-03', items: 'Nintendo Switch OLED', amount: 34999, status: 'Completed' },
      { id: 'TXN-8598', date: '2025-12-28', items: 'PS5 Controller', amount: 5990, status: 'Completed' },
    ],
    disputes: [],
    warranties: [
      { id: 'WRN-1078', product: 'Nintendo Switch OLED', purchaseDate: '2026-02-03', expiryDate: '2027-02-03', status: 'Active' },
    ],
  },
];

const Customers = () => {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<typeof sampleCustomers[0] | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [addCustomerOpen, setAddCustomerOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'info' });
  const [newCustomer, setNewCustomer] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    membership: false,
  });

  const [stats] = useState({
    totalCustomers: 4562,
    activeMembers: 1892,
    totalPointsIssued: 2456000,
    avgCustomerScore: 72,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        await api.get('/customers', { params: { limit: 100 } });
      } catch {
        // Use sample data
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatCurrency = (num: number) => {
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  const handleSearch = () => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
      setSnackbar({ open: true, message: 'Please enter a search term', severity: 'error' });
      return;
    }
    
    const found = sampleCustomers.find(
      c => c.id.toLowerCase() === query ||
           c.phone.replace(/\s+/g, '').includes(query.replace(/\s+/g, '')) ||
           c.email.toLowerCase() === query
    );
    
    if (found) {
      setSelectedCustomer(found);
      setDetailsOpen(true);
      setActiveTab(0);
    } else {
      setSnackbar({ open: true, message: 'No customer found with that ID/Phone/Email', severity: 'error' });
    }
  };

  const handleViewCustomer = (customer: typeof sampleCustomers[0]) => {
    setSelectedCustomer(customer);
    setDetailsOpen(true);
    setActiveTab(0);
  };

  const handleAddCustomer = () => {
    if (!newCustomer.firstName || !newCustomer.phone || !newCustomer.email) {
      setSnackbar({ open: true, message: 'Please fill all required fields', severity: 'error' });
      return;
    }
    setAddCustomerOpen(false);
    setSnackbar({ open: true, message: 'Customer added successfully!', severity: 'success' });
    setNewCustomer({ firstName: '', lastName: '', phone: '', email: '', membership: false });
  };

  const getSegmentColor = (segment: string) => {
    const colors: Record<string, { bg: string; color: string }> = {
      VIP: { bg: 'rgba(167, 139, 250, 0.15)', color: '#A78BFA' },
      Premium: { bg: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6' },
      Regular: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' },
      New: { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' },
      'At-Risk': { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' },
    };
    return colors[segment] || { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' };
  };

  const getChurnColor = (risk: string) => {
    const colors: Record<string, string> = {
      Low: '#22C55E',
      Medium: '#F59E0B',
      High: '#EF4444',
      Critical: '#DC2626',
    };
    return colors[risk] || '#6B7280';
  };

  const getMembershipColor = (tier: string | null) => {
    const colors: Record<string, string> = {
      Platinum: '#A78BFA',
      Gold: '#F59E0B',
      Silver: '#9CA3AF',
    };
    return tier ? colors[tier] || '#6B7280' : '#6B7280';
  };

  const filteredCustomers = sampleCustomers.filter(c => {
    const query = searchQuery.toLowerCase();
    return c.firstName.toLowerCase().includes(query) ||
           c.lastName.toLowerCase().includes(query) ||
           c.email.toLowerCase().includes(query) ||
           c.phone.includes(query) ||
           c.id.toLowerCase().includes(query);
  });

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <Typography color="text.secondary">Loading customers...</Typography>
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
            Clients
          </Typography>
          <Button
            variant="contained"
            onClick={() => setAddCustomerOpen(true)}
            sx={{
              bgcolor: '#3B82F6',
              '&:hover': { bgcolor: '#2563EB' },
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            + Add Customer
          </Button>
        </Box>

        {/* Search Bar */}
        <Paper sx={{ p: 2, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              placeholder="Search by Customer ID, Phone Number, or Email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(255,255,255,0.05)',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                },
              }}
            />
            <Button
              variant="contained"
              onClick={handleSearch}
              sx={{
                bgcolor: '#A78BFA',
                '&:hover': { bgcolor: '#8B5CF6' },
                textTransform: 'none',
                fontWeight: 600,
                minWidth: 120,
              }}
            >
              Find Customer
            </Button>
          </Box>
        </Paper>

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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(59, 130, 246, 0.15)', borderRadius: 2 }}>
                <PersonIcon sx={{ color: '#3B82F6' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Total Customers</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.totalCustomers.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(167, 139, 250, 0.15)', borderRadius: 2 }}>
                <CardMembershipIcon sx={{ color: '#A78BFA' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Active Members</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#A78BFA' }}>
                  {stats.activeMembers.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(245, 158, 11, 0.15)', borderRadius: 2 }}>
                <StarIcon sx={{ color: '#F59E0B' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Total Points Issued</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                  {(stats.totalPointsIssued / 1000).toFixed(0)}K
                </Typography>
              </Box>
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(34, 197, 94, 0.15)', borderRadius: 2 }}>
                <VerifiedUserIcon sx={{ color: '#22C55E' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Avg. Customer Score</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#22C55E' }}>
                  {stats.avgCustomerScore}/100
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Charts Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Customer Growth */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Customer Analytics
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Growth Trend
            </Typography>
            <Box sx={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={customerGrowthData}>
                  <defs>
                    <linearGradient id="newGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="churnGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis dataKey="month" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: 8, color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="new" stroke="#22C55E" strokeWidth={2} fill="url(#newGradient)" name="New Customers" />
                  <Area type="monotone" dataKey="churned" stroke="#EF4444" strokeWidth={2} fill="url(#churnGradient)" name="Churned" />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Segment Distribution */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Customer Segments
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Distribution
            </Typography>
            <Box sx={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={segmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {segmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: 8, color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Box sx={{ mt: 1 }}>
              {segmentData.map((item) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: item.color }} />
                    <Typography variant="caption" color="text.secondary">{item.name}</Typography>
                  </Box>
                  <Typography variant="caption" sx={{ fontWeight: 600, color: '#fff' }}>{item.value}</Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>

        {/* Customer Table */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            Customer Directory
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
            All Customers
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Customer</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>ID</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Phone</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Segment</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Membership</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Points</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Total Spent</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow key={customer.id} hover>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 36, height: 36, bgcolor: getSegmentColor(customer.segment).color, fontSize: 14 }}>
                          {customer.firstName[0]}{customer.lastName[0]}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                            {customer.firstName} {customer.lastName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">{customer.email}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: '#3B82F6', fontWeight: 500, borderColor: 'rgba(255,255,255,0.06)' }}>
                      {customer.id}
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {customer.phone}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={customer.segment}
                        size="small"
                        sx={{
                          bgcolor: getSegmentColor(customer.segment).bg,
                          color: getSegmentColor(customer.segment).color,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      {customer.membership.active ? (
                        <Chip
                          label={customer.membership.tier}
                          size="small"
                          sx={{
                            bgcolor: `${getMembershipColor(customer.membership.tier)}20`,
                            color: getMembershipColor(customer.membership.tier),
                            fontWeight: 600,
                          }}
                        />
                      ) : (
                        <Typography variant="caption" color="text.secondary">No Membership</Typography>
                      )}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <StarIcon sx={{ fontSize: 16, color: '#F59E0B' }} />
                        <Typography variant="body2" sx={{ color: '#F59E0B', fontWeight: 600 }}>
                          {customer.points.current.toLocaleString()}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: '#22C55E', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>
                      {formatCurrency(customer.totalSpent)}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Button
                        size="small"
                        onClick={() => handleViewCustomer(customer)}
                        sx={{ color: '#3B82F6', textTransform: 'none', fontWeight: 600 }}
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      {/* Customer Details Dialog */}
      <Dialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', maxHeight: '90vh' },
        }}
      >
        {selectedCustomer && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ width: 48, height: 48, bgcolor: getSegmentColor(selectedCustomer.segment).color, fontSize: 18 }}>
                  {selectedCustomer.firstName[0]}{selectedCustomer.lastName[0]}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
                    {selectedCustomer.firstName} {selectedCustomer.lastName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">{selectedCustomer.id}</Typography>
                </Box>
              </Box>
              <IconButton onClick={() => setDetailsOpen(false)} sx={{ color: 'text.secondary' }}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              {/* Quick Stats */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, mb: 3 }}>
                <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary">Segment</Typography>
                  <Chip
                    label={selectedCustomer.segment}
                    size="small"
                    sx={{
                      mt: 0.5,
                      bgcolor: getSegmentColor(selectedCustomer.segment).bg,
                      color: getSegmentColor(selectedCustomer.segment).color,
                      fontWeight: 600,
                    }}
                  />
                </Paper>
                <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary">Customer Score</Typography>
                  <Typography variant="h6" sx={{ color: '#22C55E', fontWeight: 700 }}>{selectedCustomer.score}/100</Typography>
                </Paper>
                <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary">Churn Risk</Typography>
                  <Typography variant="h6" sx={{ color: getChurnColor(selectedCustomer.churnRisk), fontWeight: 700 }}>
                    {selectedCustomer.churnRisk}
                  </Typography>
                </Paper>
                <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary">Total Spent</Typography>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>{formatCurrency(selectedCustomer.totalSpent)}</Typography>
                </Paper>
              </Box>

              <Tabs
                value={activeTab}
                onChange={(_, v) => setActiveTab(v)}
                sx={{
                  mb: 2,
                  '& .MuiTab-root': { color: 'text.secondary', textTransform: 'none', fontWeight: 500 },
                  '& .Mui-selected': { color: '#3B82F6' },
                  '& .MuiTabs-indicator': { bgcolor: '#3B82F6' },
                }}
              >
                <Tab label="Profile" />
                <Tab label="Membership & Points" />
                <Tab label="Purchase History" />
                <Tab label="Disputes" />
                <Tab label="Warranties" />
              </Tabs>

              {/* Profile Tab */}
              {activeTab === 0 && (
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>Contact Information</Typography>
                    <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">Customer ID</Typography>
                        <Typography variant="body1" sx={{ color: '#3B82F6', fontWeight: 600 }}>{selectedCustomer.id}</Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">Phone Number</Typography>
                        <Typography variant="body1" sx={{ color: '#fff' }}>{selectedCustomer.phone}</Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">Email Address</Typography>
                        <Typography variant="body1" sx={{ color: '#fff' }}>{selectedCustomer.email}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary">Registered Since</Typography>
                        <Typography variant="body1" sx={{ color: '#fff' }}>{selectedCustomer.registeredDate}</Typography>
                      </Box>
                    </Paper>
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>Activity Summary</Typography>
                    <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">Total Purchases</Typography>
                        <Typography variant="body1" sx={{ color: '#fff' }}>{selectedCustomer.totalPurchases} orders</Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">Average Order Value</Typography>
                        <Typography variant="body1" sx={{ color: '#fff' }}>₹{selectedCustomer.avgOrderValue.toLocaleString()}</Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">Last Visit</Typography>
                        <Typography variant="body1" sx={{ color: '#fff' }}>{selectedCustomer.lastVisit}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary">Active Disputes</Typography>
                        <Typography variant="body1" sx={{ color: selectedCustomer.disputes.filter(d => d.status !== 'Resolved').length > 0 ? '#EF4444' : '#22C55E' }}>
                          {selectedCustomer.disputes.filter(d => d.status !== 'Resolved').length}
                        </Typography>
                      </Box>
                    </Paper>
                  </Box>
                </Box>
              )}

              {/* Membership & Points Tab */}
              {activeTab === 1 && (
                <Box>
                  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, mb: 3 }}>
                    <Paper sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <CardMembershipIcon sx={{ color: getMembershipColor(selectedCustomer.membership.tier), fontSize: 32 }} />
                        <Box>
                          <Typography variant="subtitle2" color="text.secondary">Membership Status</Typography>
                          {selectedCustomer.membership.active ? (
                            <Chip
                              label={`${selectedCustomer.membership.tier} Member`}
                              sx={{
                                bgcolor: `${getMembershipColor(selectedCustomer.membership.tier)}20`,
                                color: getMembershipColor(selectedCustomer.membership.tier),
                                fontWeight: 600,
                              }}
                            />
                          ) : (
                            <Typography variant="body1" sx={{ color: '#6B7280' }}>No Active Membership</Typography>
                          )}
                        </Box>
                      </Box>
                      {selectedCustomer.membership.active && (
                        <>
                          <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }} />
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="caption" color="text.secondary">Member Since</Typography>
                            <Typography variant="body2" sx={{ color: '#fff' }}>{selectedCustomer.membership.since}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="caption" color="text.secondary">Expires On</Typography>
                            <Typography variant="body2" sx={{ color: '#fff' }}>{selectedCustomer.membership.expiry}</Typography>
                          </Box>
                        </>
                      )}
                    </Paper>
                    <Paper sx={{ p: 3, bgcolor: 'rgba(245, 158, 11, 0.1)', borderRadius: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <StarIcon sx={{ color: '#F59E0B', fontSize: 32 }} />
                        <Box>
                          <Typography variant="subtitle2" color="text.secondary">Current Points</Typography>
                          <Typography variant="h4" sx={{ color: '#F59E0B', fontWeight: 700 }}>
                            {selectedCustomer.points.current.toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                      <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="caption" color="text.secondary">Lifetime Points Earned</Typography>
                        <Typography variant="body2" sx={{ color: '#fff' }}>{selectedCustomer.points.lifetime.toLocaleString()}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="caption" color="text.secondary">Points Redeemed</Typography>
                        <Typography variant="body2" sx={{ color: '#fff' }}>{selectedCustomer.points.redeemed.toLocaleString()}</Typography>
                      </Box>
                    </Paper>
                  </Box>
                  <Paper sx={{ p: 2, bgcolor: 'rgba(167, 139, 250, 0.1)', borderRadius: 2 }}>
                    <Typography variant="body2" sx={{ color: '#A78BFA' }}>
                      💡 Points can be redeemed at ₹1 = 10 points. Current balance worth: ₹{(selectedCustomer.points.current / 10).toLocaleString()}
                    </Typography>
                  </Paper>
                </Box>
              )}

              {/* Purchase History Tab */}
              {activeTab === 2 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Transaction ID</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Date</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Items</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Amount</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedCustomer.purchases.map((purchase) => (
                        <TableRow key={purchase.id}>
                          <TableCell sx={{ color: '#3B82F6', borderColor: 'rgba(255,255,255,0.06)' }}>{purchase.id}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>{purchase.date}</TableCell>
                          <TableCell sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.06)' }}>{purchase.items}</TableCell>
                          <TableCell sx={{ color: '#22C55E', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>
                            ₹{purchase.amount.toLocaleString()}
                          </TableCell>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                            <Chip label={purchase.status} size="small" sx={{ bgcolor: 'rgba(34,197,94,0.15)', color: '#22C55E', fontWeight: 600 }} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {selectedCustomer.purchases.length === 0 && (
                    <Box sx={{ p: 3, textAlign: 'center' }}>
                      <Typography color="text.secondary">No purchase history</Typography>
                    </Box>
                  )}
                </TableContainer>
              )}

              {/* Disputes Tab */}
              {activeTab === 3 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Dispute ID</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Date</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Type</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Amount</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedCustomer.disputes.map((dispute) => (
                        <TableRow key={dispute.id}>
                          <TableCell sx={{ color: '#F59E0B', borderColor: 'rgba(255,255,255,0.06)' }}>{dispute.id}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>{dispute.date}</TableCell>
                          <TableCell sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.06)' }}>{dispute.type}</TableCell>
                          <TableCell sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.06)' }}>₹{dispute.amount.toLocaleString()}</TableCell>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                            <Chip
                              label={dispute.status}
                              size="small"
                              sx={{
                                bgcolor: dispute.status === 'Resolved' ? 'rgba(34,197,94,0.15)' : dispute.status === 'Escalated' ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)',
                                color: dispute.status === 'Resolved' ? '#22C55E' : dispute.status === 'Escalated' ? '#EF4444' : '#F59E0B',
                                fontWeight: 600,
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {selectedCustomer.disputes.length === 0 && (
                    <Box sx={{ p: 3, textAlign: 'center' }}>
                      <Typography color="text.secondary">No disputes recorded</Typography>
                    </Box>
                  )}
                </TableContainer>
              )}

              {/* Warranties Tab */}
              {activeTab === 4 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Warranty ID</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Product</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Purchase Date</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Expiry Date</TableCell>
                        <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedCustomer.warranties.map((warranty) => (
                        <TableRow key={warranty.id}>
                          <TableCell sx={{ color: '#A78BFA', borderColor: 'rgba(255,255,255,0.06)' }}>{warranty.id}</TableCell>
                          <TableCell sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.06)' }}>{warranty.product}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>{warranty.purchaseDate}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>{warranty.expiryDate}</TableCell>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                            <Chip
                              label={warranty.status}
                              size="small"
                              sx={{ bgcolor: 'rgba(34,197,94,0.15)', color: '#22C55E', fontWeight: 600 }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {selectedCustomer.warranties.length === 0 && (
                    <Box sx={{ p: 3, textAlign: 'center' }}>
                      <Typography color="text.secondary">No active warranties</Typography>
                    </Box>
                  )}
                </TableContainer>
              )}
            </DialogContent>
          </>
        )}
      </Dialog>

      {/* Add Customer Dialog */}
      <Dialog
        open={addCustomerOpen}
        onClose={() => setAddCustomerOpen(false)}
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', minWidth: 450 },
        }}
      >
        <DialogTitle sx={{ color: '#fff', fontWeight: 600 }}>Add New Customer</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="First Name"
                value={newCustomer.firstName}
                onChange={(e) => setNewCustomer({ ...newCustomer, firstName: e.target.value })}
                fullWidth
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                  '& .MuiInputLabel-root': { color: 'text.secondary' },
                }}
              />
              <TextField
                label="Last Name"
                value={newCustomer.lastName}
                onChange={(e) => setNewCustomer({ ...newCustomer, lastName: e.target.value })}
                fullWidth
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                  '& .MuiInputLabel-root': { color: 'text.secondary' },
                }}
              />
            </Box>
            <TextField
              label="Phone Number"
              value={newCustomer.phone}
              onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
              fullWidth
              size="small"
              placeholder="+91 98765 43210"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <TextField
              label="Email Address"
              value={newCustomer.email}
              onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
              fullWidth
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Membership</InputLabel>
              <Select
                value={newCustomer.membership ? 'yes' : 'no'}
                label="Membership"
                onChange={(e) => setNewCustomer({ ...newCustomer, membership: e.target.value === 'yes' })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="no">No Membership</MenuItem>
                <MenuItem value="yes">Enroll in Membership</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setAddCustomerOpen(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleAddCustomer}
            sx={{ bgcolor: '#3B82F6', '&:hover': { bgcolor: '#2563EB' } }}
          >
            Add Customer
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

export default Customers;
