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
  IconButton,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SendIcon from '@mui/icons-material/Send';
import EmailIcon from '@mui/icons-material/Email';
import SmsIcon from '@mui/icons-material/Sms';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import Layout from '../components/Layout';
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from 'recharts';

// Lead sources data
const sourceData = [
  { name: 'Website', value: 345, color: '#3B82F6' },
  { name: 'Walk-In', value: 289, color: '#22C55E' },
  { name: 'Referral', value: 178, color: '#A78BFA' },
  { name: 'Social Media', value: 234, color: '#F59E0B' },
  { name: 'Events', value: 89, color: '#EF4444' },
];

// Monthly lead conversion
const conversionData = [
  { month: 'Jan', leads: 145, converted: 42 },
  { month: 'Feb', leads: 178, converted: 56 },
  { month: 'Mar', leads: 212, converted: 78 },
  { month: 'Apr', leads: 189, converted: 62 },
  { month: 'May', leads: 256, converted: 89 },
  { month: 'Jun', leads: 234, converted: 76 },
  { month: 'Jul', leads: 298, converted: 112 },
  { month: 'Aug', leads: 267, converted: 95 },
  { month: 'Sep', leads: 312, converted: 124 },
  { month: 'Oct', leads: 345, converted: 138 },
  { month: 'Nov', leads: 289, converted: 108 },
  { month: 'Dec', leads: 378, converted: 156 },
];

// Sample leads data
const sampleLeads = [
  {
    id: 'LEAD-0001',
    name: 'Arjun Mehta',
    phone: '+91 98123 45678',
    email: 'arjun.mehta@email.com',
    source: 'Website',
    status: 'Hot',
    interest: 'Electronics',
    score: 85,
    lastContact: '2026-02-10',
    createdAt: '2026-02-05',
    notes: 'Interested in Samsung Galaxy S24',
  },
  {
    id: 'LEAD-0002',
    name: 'Kavitha Rajan',
    phone: '+91 87654 32109',
    email: 'kavitha.r@email.com',
    source: 'Walk-In',
    status: 'Warm',
    interest: 'Home Appliances',
    score: 72,
    lastContact: '2026-02-09',
    createdAt: '2026-02-03',
    notes: 'Looking for washing machine',
  },
  {
    id: 'LEAD-0003',
    name: 'Suresh Iyer',
    phone: '+91 76543 21098',
    email: 'suresh.iyer@email.com',
    source: 'Referral',
    status: 'Hot',
    interest: 'Laptops',
    score: 92,
    lastContact: '2026-02-10',
    createdAt: '2026-01-28',
    notes: 'Referred by Rajesh Kumar - wants MacBook Pro',
  },
  {
    id: 'LEAD-0004',
    name: 'Neha Sharma',
    phone: '+91 65432 10987',
    email: 'neha.sharma@email.com',
    source: 'Social Media',
    status: 'Cold',
    interest: 'Accessories',
    score: 35,
    lastContact: '2026-01-25',
    createdAt: '2026-01-20',
    notes: 'Enquired about AirPods via Instagram',
  },
  {
    id: 'LEAD-0005',
    name: 'Vijay Krishnan',
    phone: '+91 54321 09876',
    email: 'vijay.k@email.com',
    source: 'Events',
    status: 'Warm',
    interest: 'Smart Home',
    score: 68,
    lastContact: '2026-02-08',
    createdAt: '2026-02-01',
    notes: 'Met at Tech Expo - interested in smart devices',
  },
  {
    id: 'LEAD-0006',
    name: 'Priyanka Das',
    phone: '+91 43210 98765',
    email: 'priyanka.das@email.com',
    source: 'Website',
    status: 'Hot',
    interest: 'Gaming',
    score: 88,
    lastContact: '2026-02-10',
    createdAt: '2026-02-07',
    notes: 'Wants PS5 bundle - ready to purchase',
  },
  {
    id: 'LEAD-0007',
    name: 'Mohammed Farhan',
    phone: '+91 32109 87654',
    email: 'm.farhan@email.com',
    source: 'Walk-In',
    status: 'New',
    interest: 'Cameras',
    score: 55,
    lastContact: '2026-02-10',
    createdAt: '2026-02-10',
    notes: 'First visit - browsing DSLR cameras',
  },
  {
    id: 'LEAD-0008',
    name: 'Lakshmi Venkat',
    phone: '+91 21098 76543',
    email: 'lakshmi.v@email.com',
    source: 'Referral',
    status: 'Converted',
    interest: 'Electronics',
    score: 100,
    lastContact: '2026-02-09',
    createdAt: '2026-01-15',
    notes: 'Purchased iPhone 15 Pro Max',
  },
];

const Leads = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [addLeadOpen, setAddLeadOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'info' });
  const [newLead, setNewLead] = useState({
    name: '',
    phone: '',
    email: '',
    source: 'Walk-In',
    interest: '',
    notes: '',
  });
  const [notification, setNotification] = useState({
    type: 'sms',
    message: '',
    offer: '',
  });

  const stats = {
    totalLeads: 1135,
    hotLeads: 234,
    conversionRate: 38.6,
    avgLeadScore: 67,
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; color: string }> = {
      Hot: { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' },
      Warm: { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' },
      Cold: { bg: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6' },
      New: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' },
      Converted: { bg: 'rgba(167, 139, 250, 0.15)', color: '#A78BFA' },
      Lost: { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' },
    };
    return colors[status] || { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' };
  };

  const getSourceColor = (source: string) => {
    const colors: Record<string, string> = {
      Website: '#3B82F6',
      'Walk-In': '#22C55E',
      Referral: '#A78BFA',
      'Social Media': '#F59E0B',
      Events: '#EF4444',
    };
    return colors[source] || '#6B7280';
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedLeads(filteredLeads.map(l => l.id));
    } else {
      setSelectedLeads([]);
    }
  };

  const handleSelectLead = (id: string) => {
    if (selectedLeads.includes(id)) {
      setSelectedLeads(selectedLeads.filter(l => l !== id));
    } else {
      setSelectedLeads([...selectedLeads, id]);
    }
  };

  const handleAddLead = () => {
    if (!newLead.name || !newLead.phone) {
      setSnackbar({ open: true, message: 'Please fill required fields', severity: 'error' });
      return;
    }
    setAddLeadOpen(false);
    setSnackbar({ open: true, message: 'Lead added successfully!', severity: 'success' });
    setNewLead({ name: '', phone: '', email: '', source: 'Walk-In', interest: '', notes: '' });
  };

  const handleSendNotification = () => {
    if (!notification.message) {
      setSnackbar({ open: true, message: 'Please enter a message', severity: 'error' });
      return;
    }
    setNotificationOpen(false);
    setSnackbar({ 
      open: true, 
      message: `Notification sent to ${selectedLeads.length} lead(s) via ${notification.type.toUpperCase()}!`, 
      severity: 'success' 
    });
    setSelectedLeads([]);
    setNotification({ type: 'sms', message: '', offer: '' });
  };

  const filteredLeads = sampleLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lead.phone.includes(searchQuery) ||
                         lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout>
      <Box sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
            Lead Management
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            {selectedLeads.length > 0 && (
              <Button
                variant="contained"
                startIcon={<SendIcon />}
                onClick={() => setNotificationOpen(true)}
                sx={{
                  bgcolor: '#22C55E',
                  '&:hover': { bgcolor: '#16A34A' },
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Send Notification ({selectedLeads.length})
              </Button>
            )}
            <Button
              variant="contained"
              startIcon={<PersonAddIcon />}
              onClick={() => setAddLeadOpen(true)}
              sx={{
                bgcolor: '#3B82F6',
                '&:hover': { bgcolor: '#2563EB' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              + Add Lead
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(59, 130, 246, 0.15)', borderRadius: 2 }}>
                <PersonAddIcon sx={{ color: '#3B82F6' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Total Leads</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.totalLeads.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(239, 68, 68, 0.15)', borderRadius: 2 }}>
                <LocalOfferIcon sx={{ color: '#EF4444' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Hot Leads</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#EF4444' }}>
                  {stats.hotLeads}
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
                <Typography variant="body2" color="text.secondary">Conversion Rate</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#22C55E' }}>
                  {stats.conversionRate}%
                </Typography>
              </Box>
            </Box>
          </Paper>
          <Paper sx={{ p: 2.5, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(167, 139, 250, 0.15)', borderRadius: 2 }}>
                <TrendingUpIcon sx={{ color: '#A78BFA' }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Avg Lead Score</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#A78BFA' }}>
                  {stats.avgLeadScore}/100
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Charts Row */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5, mb: 3 }}>
          {/* Lead Conversion Trend */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Lead Analytics
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Conversion Trend
            </Typography>
            <Box sx={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={conversionData}>
                  <defs>
                    <linearGradient id="leadsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="convertedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                  <XAxis dataKey="month" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <RechartsTooltip
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: 8, color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="leads" stroke="#3B82F6" strokeWidth={2} fill="url(#leadsGradient)" name="Total Leads" />
                  <Area type="monotone" dataKey="converted" stroke="#22C55E" strokeWidth={2} fill="url(#convertedGradient)" name="Converted" />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Lead Sources */}
          <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Lead Sources
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', mb: 2 }}>
              Distribution
            </Typography>
            <Box sx={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: 8, color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Box sx={{ mt: 1 }}>
              {sourceData.map((item) => (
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
              placeholder="Search leads by name, phone, or email..."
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
              <InputLabel sx={{ color: 'text.secondary' }}>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => setStatusFilter(e.target.value)}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="Hot">Hot</MenuItem>
                <MenuItem value="Warm">Warm</MenuItem>
                <MenuItem value="Cold">Cold</MenuItem>
                <MenuItem value="New">New</MenuItem>
                <MenuItem value="Converted">Converted</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Paper>

        {/* Leads Table */}
        <Paper sx={{ p: 3, bgcolor: '#0D1117', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body2" color="text.secondary">Lead Directory</Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>All Leads</Typography>
            </Box>
            {selectedLeads.length > 0 && (
              <Typography variant="body2" sx={{ color: '#3B82F6' }}>
                {selectedLeads.length} lead(s) selected
              </Typography>
            )}
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell padding="checkbox" sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    <Checkbox
                      checked={selectedLeads.length === filteredLeads.length && filteredLeads.length > 0}
                      indeterminate={selectedLeads.length > 0 && selectedLeads.length < filteredLeads.length}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      sx={{ color: 'text.secondary' }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Lead</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Contact</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Source</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Score</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Interest</TableCell>
                  <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)', fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredLeads.map((lead) => (
                  <TableRow key={lead.id} hover>
                    <TableCell padding="checkbox" sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Checkbox
                        checked={selectedLeads.includes(lead.id)}
                        onChange={() => handleSelectLead(lead.id)}
                        sx={{ color: 'text.secondary' }}
                      />
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 36, height: 36, bgcolor: getSourceColor(lead.source), fontSize: 14 }}>
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                            {lead.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">{lead.id}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Typography variant="body2" sx={{ color: '#fff' }}>{lead.phone}</Typography>
                      <Typography variant="caption" color="text.secondary">{lead.email}</Typography>
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={lead.source}
                        size="small"
                        sx={{
                          bgcolor: `${getSourceColor(lead.source)}20`,
                          color: getSourceColor(lead.source),
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Chip
                        label={lead.status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(lead.status).bg,
                          color: getStatusColor(lead.status).color,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box
                          sx={{
                            width: 60,
                            height: 6,
                            borderRadius: 3,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            overflow: 'hidden',
                          }}
                        >
                          <Box
                            sx={{
                              width: `${lead.score}%`,
                              height: '100%',
                              bgcolor: lead.score >= 80 ? '#22C55E' : lead.score >= 50 ? '#F59E0B' : '#EF4444',
                              borderRadius: 3,
                            }}
                          />
                        </Box>
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                          {lead.score}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', borderColor: 'rgba(255,255,255,0.06)' }}>
                      {lead.interest}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Tooltip title="Send SMS">
                          <IconButton size="small" sx={{ color: '#3B82F6' }}>
                            <SmsIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Send Email">
                          <IconButton size="small" sx={{ color: '#F59E0B' }}>
                            <EmailIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="WhatsApp">
                          <IconButton size="small" sx={{ color: '#22C55E' }}>
                            <WhatsAppIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      {/* Add Lead Dialog */}
      <Dialog
        open={addLeadOpen}
        onClose={() => setAddLeadOpen(false)}
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', minWidth: 450 },
        }}
      >
        <DialogTitle sx={{ color: '#fff', fontWeight: 600 }}>Add New Lead</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Full Name *"
              value={newLead.name}
              onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
              fullWidth
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <TextField
              label="Phone Number *"
              value={newLead.phone}
              onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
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
              value={newLead.email}
              onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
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
                value={newLead.source}
                label="Source"
                onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="Walk-In">Walk-In</MenuItem>
                <MenuItem value="Website">Website</MenuItem>
                <MenuItem value="Referral">Referral</MenuItem>
                <MenuItem value="Social Media">Social Media</MenuItem>
                <MenuItem value="Events">Events</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Interest/Product"
              value={newLead.interest}
              onChange={(e) => setNewLead({ ...newLead, interest: e.target.value })}
              fullWidth
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <TextField
              label="Notes"
              value={newLead.notes}
              onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })}
              fullWidth
              size="small"
              multiline
              rows={2}
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setAddLeadOpen(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleAddLead}
            sx={{ bgcolor: '#3B82F6', '&:hover': { bgcolor: '#2563EB' } }}
          >
            Add Lead
          </Button>
        </DialogActions>
      </Dialog>

      {/* Send Notification Dialog */}
      <Dialog
        open={notificationOpen}
        onClose={() => setNotificationOpen(false)}
        PaperProps={{
          sx: { bgcolor: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', minWidth: 500 },
        }}
      >
        <DialogTitle sx={{ color: '#fff', fontWeight: 600 }}>
          Send Notification to {selectedLeads.length} Lead(s)
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'text.secondary' }}>Notification Type</InputLabel>
              <Select
                value={notification.type}
                label="Notification Type"
                onChange={(e) => setNotification({ ...notification, type: e.target.value })}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              >
                <MenuItem value="sms">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <SmsIcon fontSize="small" /> SMS
                  </Box>
                </MenuItem>
                <MenuItem value="email">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <EmailIcon fontSize="small" /> Email
                  </Box>
                </MenuItem>
                <MenuItem value="whatsapp">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <WhatsAppIcon fontSize="small" /> WhatsApp
                  </Box>
                </MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Offer/Promotion (Optional)"
              value={notification.offer}
              onChange={(e) => setNotification({ ...notification, offer: e.target.value })}
              fullWidth
              size="small"
              placeholder="e.g., 20% off on Electronics"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <TextField
              label="Message *"
              value={notification.message}
              onChange={(e) => setNotification({ ...notification, message: e.target.value })}
              fullWidth
              size="small"
              multiline
              rows={4}
              placeholder="Hi {name}, we have an exclusive offer for you..."
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.05)' },
                '& .MuiInputLabel-root': { color: 'text.secondary' },
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Use {'{name}'} to personalize the message with lead's name
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setNotificationOpen(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            startIcon={<SendIcon />}
            onClick={handleSendNotification}
            sx={{ bgcolor: '#22C55E', '&:hover': { bgcolor: '#16A34A' } }}
          >
            Send Notification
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

export default Leads;
