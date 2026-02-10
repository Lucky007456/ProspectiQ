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
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CardMembershipIcon from '@mui/icons-material/CardMembership';
import StarIcon from '@mui/icons-material/Star';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import RedeemIcon from '@mui/icons-material/Redeem';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import Layout from '../components/Layout';
import {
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

// Membership tier distribution
const tierData = [
  { name: 'Platinum', value: 245, color: '#A78BFA', minSpend: 500000 },
  { name: 'Gold', value: 892, color: '#F59E0B', minSpend: 200000 },
  { name: 'Silver', value: 1456, color: '#9CA3AF', minSpend: 50000 },
  { name: 'Bronze', value: 2134, color: '#CD7F32', minSpend: 0 },
];

// Monthly points activity
const pointsActivityData = [
  { month: 'Jan', earned: 145000, redeemed: 42000 },
  { month: 'Feb', earned: 178000, redeemed: 56000 },
  { month: 'Mar', earned: 212000, redeemed: 78000 },
  { month: 'Apr', earned: 189000, redeemed: 62000 },
  { month: 'May', earned: 256000, redeemed: 89000 },
  { month: 'Jun', earned: 234000, redeemed: 76000 },
  { month: 'Jul', earned: 298000, redeemed: 112000 },
  { month: 'Aug', earned: 267000, redeemed: 95000 },
  { month: 'Sep', earned: 312000, redeemed: 124000 },
  { month: 'Oct', earned: 345000, redeemed: 138000 },
  { month: 'Nov', earned: 289000, redeemed: 108000 },
  { month: 'Dec', earned: 378000, redeemed: 156000 },
];

// Sample members data
const sampleMembers = [
  {
    id: 'MEM-0001',
    customerId: 'CUS-0001',
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'rajesh.kumar@email.com',
    tier: 'Platinum',
    currentPoints: 12450,
    lifetimePoints: 45600,
    redeemedPoints: 33150,
    totalSpent: 892500,
    joinDate: '2023-03-15',
    expiryDate: '2027-03-15',
    status: 'Active',
    lastActivity: '2026-02-09',
  },
  {
    id: 'MEM-0002',
    customerId: 'CUS-0002',
    name: 'Priya Sharma',
    phone: '+91 87654 32109',
    email: 'priya.sharma@email.com',
    tier: 'Gold',
    currentPoints: 5680,
    lifetimePoints: 18900,
    redeemedPoints: 13220,
    totalSpent: 234500,
    joinDate: '2024-01-10',
    expiryDate: '2026-01-10',
    status: 'Expiring Soon',
    lastActivity: '2026-02-05',
  },
  {
    id: 'MEM-0003',
    customerId: 'CUS-0005',
    name: 'Vikram Singh',
    phone: '+91 54321 09876',
    email: 'vikram.singh@email.com',
    tier: 'Silver',
    currentPoints: 890,
    lifetimePoints: 12400,
    redeemedPoints: 11510,
    totalSpent: 156000,
    joinDate: '2024-06-20',
    expiryDate: '2026-06-20',
    status: 'Active',
    lastActivity: '2025-11-15',
  },
  {
    id: 'MEM-0004',
    customerId: 'CUS-0006',
    name: 'Anita Desai',
    phone: '+91 43210 98765',
    email: 'anita.desai@email.com',
    tier: 'Platinum',
    currentPoints: 18900,
    lifetimePoints: 67500,
    redeemedPoints: 48600,
    totalSpent: 1456000,
    joinDate: '2022-08-10',
    expiryDate: '2027-08-10',
    status: 'Active',
    lastActivity: '2026-02-10',
  },
  {
    id: 'MEM-0005',
    customerId: 'CUS-0007',
    name: 'Rahul Gupta',
    phone: '+91 32109 87654',
    email: 'rahul.gupta@email.com',
    tier: 'Gold',
    currentPoints: 7850,
    lifetimePoints: 28900,
    redeemedPoints: 21050,
    totalSpent: 456700,
    joinDate: '2023-11-25',
    expiryDate: '2025-11-25',
    status: 'Expiring Soon',
    lastActivity: '2026-02-07',
  },
  {
    id: 'MEM-0006',
    customerId: 'CUS-0010',
    name: 'Deepika Nair',
    phone: '+91 12345 67890',
    email: 'deepika.nair@email.com',
    tier: 'Bronze',
    currentPoints: 1250,
    lifetimePoints: 4500,
    redeemedPoints: 3250,
    totalSpent: 45000,
    joinDate: '2025-06-15',
    expiryDate: '2027-06-15',
    status: 'Active',
    lastActivity: '2026-02-08',
  },
  {
    id: 'MEM-0007',
    customerId: 'CUS-0012',
    name: 'Karthik Menon',
    phone: '+91 23456 78901',
    email: 'karthik.m@email.com',
    tier: 'Silver',
    currentPoints: 3450,
    lifetimePoints: 15600,
    redeemedPoints: 12150,
    totalSpent: 98000,
    joinDate: '2024-09-01',
    expiryDate: '2026-09-01',
    status: 'Active',
    lastActivity: '2026-02-03',
  },
  {
    id: 'MEM-0008',
    customerId: 'CUS-0015',
    name: 'Sunita Rao',
    phone: '+91 34567 89012',
    email: 'sunita.rao@email.com',
    tier: 'Gold',
    currentPoints: 6200,
    lifetimePoints: 22800,
    redeemedPoints: 16600,
    totalSpent: 312000,
    joinDate: '2023-07-20',
    expiryDate: '2025-07-20',
    status: 'Expired',
    lastActivity: '2025-05-12',
  },
];

const Membership = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [pointsDialogOpen, setPointsDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<typeof sampleMembers[0] | null>(null);
  const [pointsAction, setPointsAction] = useState({ type: 'add', amount: 0, reason: '' });
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'info' });
  const [newEnrollment, setNewEnrollment] = useState({ customerId: '', tier: 'Bronze' });

  const stats = {
    totalMembers: 4727,
    activeMembers: 4156,
    totalPointsCirculation: 2456000,
    avgPointsPerMember: 520,
    expiringThisMonth: 134,
    pointsRedemptionRate: 68.5,
  };

  const getTierColor = (tier: string) => {
    const colors: Record<string, string> = {
      Platinum: '#A78BFA',
      Gold: '#F59E0B',
      Silver: '#9CA3AF',
      Bronze: '#CD7F32',
    };
    return colors[tier] || '#6B7280';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; color: string }> = {
      Active: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' },
      'Expiring Soon': { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' },
      Expired: { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' },
      Suspended: { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' },
    };
    return colors[status] || { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' };
  };

  const handlePointsAction = (member: typeof sampleMembers[0], type: 'add' | 'redeem') => {
    setSelectedMember(member);
    setPointsAction({ type, amount: 0, reason: '' });
    setPointsDialogOpen(true);
  };

  const handleSubmitPointsAction = () => {
    if (pointsAction.amount <= 0) {
      setSnackbar({ open: true, message: 'Please enter a valid amount', severity: 'error' });
      return;
    }
    if (pointsAction.type === 'redeem' && selectedMember && pointsAction.amount > selectedMember.currentPoints) {
      setSnackbar({ open: true, message: 'Insufficient points balance', severity: 'error' });
      return;
    }
    setPointsDialogOpen(false);
    setSnackbar({ 
      open: true, 
      message: `Successfully ${pointsAction.type === 'add' ? 'added' : 'redeemed'} ${pointsAction.amount} points`, 
      severity: 'success' 
    });
  };

  const handleEnroll = () => {
    if (!newEnrollment.customerId) {
      setSnackbar({ open: true, message: 'Please enter customer ID', severity: 'error' });
      return;
    }
    setEnrollDialogOpen(false);
    setSnackbar({ open: true, message: 'Customer enrolled in membership program!', severity: 'success' });
    setNewEnrollment({ customerId: '', tier: 'Bronze' });
  };

  const filteredMembers = sampleMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.phone.includes(searchQuery) ||
                         member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.customerId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = tierFilter === 'all' || member.tier === tierFilter;
    return matchesSearch && matchesTier;
  });

  return (
    <Layout>
      <Box sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
            Membership & Points
          </Typography>
          <Button
            variant="contained"
            startIcon={<CardMembershipIcon />}
            onClick={() => setEnrollDialogOpen(true)}
            sx={{
              bgcolor: '#A78BFA',
              '&:hover': { bgcolor: '#8B5CF6' },
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Enroll Customer
          </Button>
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(167, 139, 250, 0.15)', borderRadius: 2 }}>
                <CardMembershipIcon sx={{ color: '#A78BFA' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Total Members</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#A78BFA' }}>
                  {stats.totalMembers.toLocaleString()}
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
                <Typography variant="body2" color="text.secondary">Points in Circulation</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                  {(stats.totalPointsCirculation / 1000).toFixed(0)}K
                </Typography>
              </Box>
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(34, 197, 94, 0.15)', borderRadius: 2 }}>
                <TrendingUpIcon sx={{ color: '#22C55E' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Redemption Rate</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#22C55E' }}>
                  {stats.pointsRedemptionRate}%
                </Typography>
              </Box>
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(239, 68, 68, 0.15)', borderRadius: 2 }}>
                <RedeemIcon sx={{ color: '#EF4444' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Expiring This Month</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#EF4444' }}>
                  {stats.expiringThisMonth}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Tier Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
          {tierData.map((tier) => (
            <Paper
              key={tier.name}
              sx={{
                p: 2.5,
                bgcolor: '#0D1117',
                border: `1px solid ${tier.color}40`,
                borderRadius: 2,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, bgcolor: tier.color }} />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <WorkspacePremiumIcon sx={{ color: tier.color, fontSize: 32 }} />
                <Box>
                  <Typography variant="h6" sx={{ color: tier.color, fontWeight: 700 }}>{tier.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Min. Spend: ₹{tier.minSpend.toLocaleString()}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>{tier.value}</Typography>
              <Typography variant="body2" color="text.secondary">Active Members</Typography>
            </Paper>
          ))}
        </Box>

        {/* Charts Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Points Activity */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Points Analytics
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Earned vs Redeemed
            </Typography>
            <Box sx={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pointsActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis dataKey="month" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(v) => `${v/1000}K`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: 8, color: '#fff' }}
                    formatter={(value: number) => [`${(value/1000).toFixed(0)}K`, '']}
                  />
                  <Bar dataKey="earned" fill="#22C55E" name="Earned" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="redeemed" fill="#F59E0B" name="Redeemed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Tier Distribution */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Membership Tiers
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Distribution
            </Typography>
            <Box sx={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tierData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {tierData.map((entry, index) => (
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
              {tierData.map((item) => (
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

        {/* Search and Filter */}
        <Paper sx={{ p: 2, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              placeholder="Search by name, phone, email, or customer ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel sx={{ color: 'text.secondary' }}>Tier</InputLabel>
              <Select
                value={tierFilter}
                label="Tier"
                onChange={(e) => setTierFilter(e.target.value)}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="all">All Tiers</MenuItem>
                <MenuItem value="Platinum">Platinum</MenuItem>
                <MenuItem value="Gold">Gold</MenuItem>
                <MenuItem value="Silver">Silver</MenuItem>
                <MenuItem value="Bronze">Bronze</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Paper>

        {/* Members Table */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
          <Typography variant="body2" color="text.secondary">Membership Directory</Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>All Members</Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Member</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Tier</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Current Points</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Lifetime Points</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Total Spent</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredMembers.map((member) => (
                  <TableRow key={member.id} hover>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 36, height: 36, bgcolor: getTierColor(member.tier), fontSize: 14 }}>
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                            {member.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">{member.customerId}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        icon={<WorkspacePremiumIcon sx={{ fontSize: 14, color: `${getTierColor(member.tier)} !important` }} />}
                        label={member.tier}
                        size="small"
                        sx={{
                          bgcolor: `${getTierColor(member.tier)}20`,
                          color: getTierColor(member.tier),
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <StarIcon sx={{ fontSize: 16, color: '#F59E0B' }} />
                        <Typography variant="body2" sx={{ color: '#F59E0B', fontWeight: 700 }}>
                          {member.currentPoints.toLocaleString()}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {member.lifetimePoints.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: '#22C55E', fontWeight: 600, borderColor: 'rgba(255,255,255,0.06)' }}>
                      ₹{member.totalSpent.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={member.status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(member.status).bg,
                          color: getStatusColor(member.status).color,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          size="small"
                          startIcon={<AddIcon />}
                          onClick={() => handlePointsAction(member, 'add')}
                          sx={{
                            color: '#22C55E',
                            textTransform: 'none',
                            fontSize: 12,
                            minWidth: 'auto',
                            px: 1,
                          }}
                        >
                          Add
                        </Button>
                        <Button
                          size="small"
                          startIcon={<RemoveIcon />}
                          onClick={() => handlePointsAction(member, 'redeem')}
                          sx={{
                            color: '#F59E0B',
                            textTransform: 'none',
                            fontSize: 12,
                            minWidth: 'auto',
                            px: 1,
                          }}
                        >
                          Redeem
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      {/* Points Action Dialog */}
      <Dialog
        open={pointsDialogOpen}
        onClose={() => setPointsDialogOpen(false)}
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', minWidth: 400 },
        }}
      >
        <DialogTitle sx={{ color: '#fff', fontWeight: 600 }}>
          {pointsAction.type === 'add' ? 'Add Points' : 'Redeem Points'}
        </DialogTitle>
        <DialogContent>
          {selectedMember && (
            <Box sx={{ pt: 1 }}>
              <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2, mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: getTierColor(selectedMember.tier) }}>
                    {selectedMember.name.split(' ').map(n => n[0]).join('')}
                  </Avatar>
                  <Box>
                    <Typography variant="body1" sx={{ color: '#fff', fontWeight: 500 }}>{selectedMember.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Current Balance: <span style={{ color: '#F59E0B', fontWeight: 600 }}>{selectedMember.currentPoints.toLocaleString()} pts</span>
                    </Typography>
                  </Box>
                </Box>
              </Paper>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Points Amount"
                  type="number"
                  value={pointsAction.amount || ''}
                  onChange={(e) => setPointsAction({ ...pointsAction, amount: parseInt(e.target.value) || 0 })}
                  fullWidth
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                    '& .MuiInputLabel-root': { color: 'text.secondary' },
                  }}
                />
                <TextField
                  label="Reason"
                  value={pointsAction.reason}
                  onChange={(e) => setPointsAction({ ...pointsAction, reason: e.target.value })}
                  fullWidth
                  size="small"
                  placeholder={pointsAction.type === 'add' ? 'e.g., Purchase reward, Bonus points' : 'e.g., Discount redemption, Gift card'}
                  sx={{
                    '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                    '& .MuiInputLabel-root': { color: 'text.secondary' },
                  }}
                />
                {pointsAction.type === 'redeem' && pointsAction.amount > 0 && (
                  <Paper sx={{ p: 2, bgcolor: 'rgba(245, 158, 11, 0.1)', borderRadius: 2 }}>
                    <Typography variant="body2" sx={{ color: '#F59E0B' }}>
                      💰 Redemption Value: ₹{(pointsAction.amount / 10).toLocaleString()} (10 pts = ₹1)
                    </Typography>
                  </Paper>
                )}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setPointsDialogOpen(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmitPointsAction}
            sx={{
              bgcolor: pointsAction.type === 'add' ? '#22C55E' : '#F59E0B',
              '&:hover': { bgcolor: pointsAction.type === 'add' ? '#16A34A' : '#D97706' },
            }}
          >
            {pointsAction.type === 'add' ? 'Add Points' : 'Redeem Points'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Enroll Customer Dialog */}
      <Dialog
        open={enrollDialogOpen}
        onClose={() => setEnrollDialogOpen(false)}
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', minWidth: 400 },
        }}
      >
        <DialogTitle sx={{ color: '#fff', fontWeight: 600 }}>Enroll in Membership</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Customer ID"
              value={newEnrollment.customerId}
              onChange={(e) => setNewEnrollment({ ...newEnrollment, customerId: e.target.value })}
              fullWidth
              size="small"
              placeholder="e.g., CUS-0001"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Starting Tier</InputLabel>
              <Select
                value={newEnrollment.tier}
                label="Starting Tier"
                onChange={(e) => setNewEnrollment({ ...newEnrollment, tier: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="Bronze">Bronze (Free)</MenuItem>
                <MenuItem value="Silver">Silver (₹50K+ spend)</MenuItem>
                <MenuItem value="Gold">Gold (₹2L+ spend)</MenuItem>
                <MenuItem value="Platinum">Platinum (₹5L+ spend)</MenuItem>
              </Select>
            </FormControl>
            <Paper sx={{ p: 2, bgcolor: 'rgba(167, 139, 250, 0.1)', borderRadius: 2 }}>
              <Typography variant="body2" sx={{ color: '#A78BFA' }}>
                💎 New members receive 500 welcome bonus points!
              </Typography>
            </Paper>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setEnrollDialogOpen(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleEnroll}
            sx={{ bgcolor: '#A78BFA', '&:hover': { bgcolor: '#8B5CF6' } }}
          >
            Enroll Customer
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

export default Membership;
