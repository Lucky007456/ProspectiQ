import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Switch,
  Divider,
  Button,
  TextField,
  Avatar,
  Chip,
  Alert,
  Snackbar,
  useTheme,
} from '@mui/material';
import Layout from '../components/Layout';
import { useThemeMode } from '../context/ThemeContext';
import { useAuthStore } from '../stores/authStore';

const Settings = () => {
  useTheme();
  const { chartColors, themeMode, setThemeMode } = useThemeMode();
  const { user } = useAuthStore();
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    churnAlerts: true,
    conversionAlerts: true,
    sentimentAlerts: true,
  });

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Settings saved successfully!', severity: 'success' });
  };

  return (
    <Layout>
      <Box sx={{ p: 0, maxWidth: 900 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
            Settings
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Manage your account and application preferences
          </Typography>
        </Box>

        {/* Profile Section */}
        <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 3 }}>
            Profile
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
            <Avatar
              sx={{ width: 80, height: 80, bgcolor: '#3B82F6', fontSize: 28, fontWeight: 600 }}
            >
              {user?.name?.split(' ').map(n => n[0]).join('') || 'AD'}
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ color: chartColors.text.primary }}>
                {user?.name || 'Admin User'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email || 'admin@prospectiq.com'}
              </Typography>
              <Chip label="Administrator" size="small" sx={{ mt: 1, bgcolor: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6' }} />
            </Box>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <TextField
              label="Full Name"
              defaultValue={user?.name || 'Admin User'}
              size="small"
              fullWidth
            />
            <TextField
              label="Email"
              defaultValue={user?.email || 'admin@prospectiq.com'}
              size="small"
              fullWidth
            />
          </Box>
        </Paper>

        {/* Appearance Section */}
        <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 3 }}>
            Appearance
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body1" sx={{ color: chartColors.text.primary }}>Theme</Typography>
              <Typography variant="body2" color="text.secondary">Choose your preferred theme</Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {(['light', 'system', 'dark'] as const).map((mode) => (
                <Button
                  key={mode}
                  variant={themeMode === mode ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setThemeMode(mode)}
                  sx={{
                    textTransform: 'capitalize',
                    ...(themeMode === mode
                      ? { bgcolor: '#3B82F6', '&:hover': { bgcolor: '#2563EB' } }
                      : { borderColor: 'rgba(107, 114, 128, 0.3)', color: 'text.secondary' }),
                  }}
                >
                  {mode}
                </Button>
              ))}
            </Box>
          </Box>
        </Paper>

        {/* Notifications Section */}
        <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 3 }}>
            Notifications
          </Typography>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body1" sx={{ color: chartColors.text.primary }}>Email Notifications</Typography>
              <Typography variant="body2" color="text.secondary">Receive updates via email</Typography>
            </Box>
            <Switch
              checked={notifications.email}
              onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
              color="primary"
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body1" sx={{ color: chartColors.text.primary }}>Push Notifications</Typography>
              <Typography variant="body2" color="text.secondary">Browser push notifications</Typography>
            </Box>
            <Switch
              checked={notifications.push}
              onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })}
              color="primary"
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body1" sx={{ color: chartColors.text.primary }}>SMS Alerts</Typography>
              <Typography variant="body2" color="text.secondary">Critical alerts via SMS</Typography>
            </Box>
            <Switch
              checked={notifications.sms}
              onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })}
              color="primary"
            />
          </Box>

          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle2" sx={{ color: chartColors.text.primary, mb: 2 }}>AI Alerts</Typography>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body1" sx={{ color: chartColors.text.primary }}>Churn Risk Alerts</Typography>
              <Typography variant="body2" color="text.secondary">Notify when high-risk customers detected</Typography>
            </Box>
            <Switch
              checked={notifications.churnAlerts}
              onChange={(e) => setNotifications({ ...notifications, churnAlerts: e.target.checked })}
              color="primary"
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body1" sx={{ color: chartColors.text.primary }}>Conversion Opportunities</Typography>
              <Typography variant="body2" color="text.secondary">Notify for high-probability conversions</Typography>
            </Box>
            <Switch
              checked={notifications.conversionAlerts}
              onChange={(e) => setNotifications({ ...notifications, conversionAlerts: e.target.checked })}
              color="primary"
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="body1" sx={{ color: chartColors.text.primary }}>Negative Sentiment Alerts</Typography>
              <Typography variant="body2" color="text.secondary">Alert on negative feedback detected</Typography>
            </Box>
            <Switch
              checked={notifications.sentimentAlerts}
              onChange={(e) => setNotifications({ ...notifications, sentimentAlerts: e.target.checked })}
              color="primary"
            />
          </Box>
        </Paper>

        {/* API & Integration */}
        <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 3 }}>
            API & Integrations
          </Typography>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>API Endpoint</Typography>
            <TextField
              value="http://localhost:3000/api"
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>ML Service</Typography>
            <TextField
              value="http://localhost:8000"
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Chip label="Backend: Connected" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' }} />
            <Chip label="ML Service: Connected" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' }} />
            <Chip label="Database: Connected" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' }} />
          </Box>
        </Paper>

        {/* Save Button */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button
            variant="outlined"
            sx={{ borderColor: 'rgba(107, 114, 128, 0.3)', color: 'text.secondary' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{ bgcolor: '#3B82F6', '&:hover': { bgcolor: '#2563EB' } }}
          >
            Save Changes
          </Button>
        </Box>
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

export default Settings;
