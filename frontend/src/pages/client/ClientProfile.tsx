import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Avatar,
  Divider,
  Chip,
  Alert,
  Snackbar,
  useTheme,
} from '@mui/material';
import {
  Person,
  Email,
  CalendarMonth,
  Star,
  Edit,
  Save,
} from '@mui/icons-material';
import ClientLayout from '../../components/ClientLayout';
import { useThemeMode } from '../../context/ThemeContext';
import { useClientAuthStore } from '../../stores/clientAuthStore';

const ClientProfile = () => {
  useTheme();
  const { chartColors, isDark } = useThemeMode();
  const { clientUser } = useClientAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  
  const [formData, setFormData] = useState({
    firstName: clientUser?.firstName || '',
    lastName: clientUser?.lastName || '',
    email: clientUser?.email || '',
    phone: clientUser?.phone || '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // In a real app, this would call an API to update the customer info
    setIsEditing(false);
    setSnackbar({ open: true, message: 'Profile updated successfully!', severity: 'success' });
  };

  const formatDate = (dateStr: string | undefined) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'PLATINUM': return '#A78BFA';
      case 'GOLD': return '#F59E0B';
      case 'SILVER': return '#9CA3AF';
      default: return '#CD7F32';
    }
  };

  return (
    <ClientLayout>
      <Box sx={{ p: 0, maxWidth: 800, mx: 'auto' }}>
        {/* Header */}
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
              My Profile
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              View and manage your account information
            </Typography>
          </Box>
          <Button
            variant={isEditing ? 'contained' : 'outlined'}
            startIcon={isEditing ? <Save /> : <Edit />}
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            sx={isEditing ? { bgcolor: '#06B6D4', '&:hover': { bgcolor: '#0891B2' } } : { borderColor: '#06B6D4', color: '#06B6D4' }}
          >
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </Button>
        </Box>

        {/* Profile Card */}
        <Paper sx={{ p: 4, borderRadius: 2, mb: 3 }}>
          {/* Avatar Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4, flexWrap: 'wrap' }}>
            <Avatar
              sx={{
                width: 100,
                height: 100,
                bgcolor: '#06B6D4',
                fontSize: 36,
                fontWeight: 700,
              }}
            >
              {clientUser?.firstName?.[0]}{clientUser?.lastName?.[0]}
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                {clientUser?.firstName} {clientUser?.lastName}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1, flexWrap: 'wrap' }}>
                <Chip
                  icon={<Star sx={{ color: `${getTierColor(clientUser?.membershipTier || 'BRONZE')} !important` }} />}
                  label={`${clientUser?.membershipTier || 'BRONZE'} Member`}
                  size="small"
                  sx={{
                    bgcolor: `${getTierColor(clientUser?.membershipTier || 'BRONZE')}20`,
                    color: getTierColor(clientUser?.membershipTier || 'BRONZE'),
                    fontWeight: 600,
                  }}
                />
                <Chip
                  label={`${(clientUser?.totalPoints || 0).toLocaleString()} Points`}
                  size="small"
                  sx={{ bgcolor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', fontWeight: 600 }}
                />
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                Customer ID: #{clientUser?.id}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Personal Information */}
          <Typography variant="subtitle1" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Person sx={{ color: '#06B6D4' }} />
            Personal Information
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
            <TextField
              label="First Name"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              disabled={!isEditing}
              fullWidth
              InputProps={{
                sx: { bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' },
              }}
            />
            <TextField
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              disabled={!isEditing}
              fullWidth
              InputProps={{
                sx: { bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' },
              }}
            />
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Contact Information */}
          <Typography variant="subtitle1" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Email sx={{ color: '#06B6D4' }} />
            Contact Information
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
            <TextField
              label="Email Address"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              disabled={!isEditing}
              fullWidth
              type="email"
              InputProps={{
                sx: { bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' },
              }}
            />
            <TextField
              label="Phone Number"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              disabled={!isEditing}
              fullWidth
              InputProps={{
                sx: { bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' },
              }}
            />
          </Box>
        </Paper>

        {/* Account Stats */}
        <Paper sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarMonth sx={{ color: '#06B6D4' }} />
            Account Information
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 2 }}>
            <Box sx={{ p: 2, borderRadius: 1, bgcolor: isDark ? 'rgba(6, 182, 212, 0.1)' : 'rgba(6, 182, 212, 0.05)' }}>
              <Typography variant="caption" color="text.secondary">Member Since</Typography>
              <Typography variant="body1" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                {formatDate(clientUser?.createdAt)}
              </Typography>
            </Box>
            <Box sx={{ p: 2, borderRadius: 1, bgcolor: isDark ? 'rgba(34, 197, 94, 0.1)' : 'rgba(34, 197, 94, 0.05)' }}>
              <Typography variant="caption" color="text.secondary">Total Orders</Typography>
              <Typography variant="body1" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                {clientUser?.totalOrders || 0}
              </Typography>
            </Box>
            <Box sx={{ p: 2, borderRadius: 1, bgcolor: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)' }}>
              <Typography variant="caption" color="text.secondary">Total Spent</Typography>
              <Typography variant="body1" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                ₹{(clientUser?.totalSpent || 0).toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Security Notice */}
        <Alert
          severity="info"
          sx={{ mt: 3, bgcolor: 'rgba(6, 182, 212, 0.1)', color: '#06B6D4' }}
        >
          To change your password or email address for security purposes, please contact customer support.
        </Alert>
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
    </ClientLayout>
  );
};

export default ClientProfile;
