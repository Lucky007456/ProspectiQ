import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff, Person, Lock } from '@mui/icons-material';
import { useClientAuthStore } from '../../stores/clientAuthStore';
import api from '../../lib/axios';

const ClientLogin = () => {
  const navigate = useNavigate();
  const { clientLogin } = useClientAuthStore();
  const [email, setEmail] = useState('client1@prospectiq.com');
  const [password, setPassword] = useState('client123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // For demo: Check if customer exists by email
      const response = await api.get('/customers');
      const customers = response.data?.data || response.data || [];
      
      const customer = customers.find((c: any) => 
        c.email?.toLowerCase() === email.toLowerCase()
      );

      if (customer) {
        // Demo password check (in production, use proper auth)
        if (password === 'client123' || password === customer.phone?.slice(-4)) {
          clientLogin({
            id: customer.id,
            email: customer.email,
            firstName: customer.firstName,
            lastName: customer.lastName,
            phone: customer.phone,
            membershipTier: customer.membershipTier,
            totalPoints: customer.totalPoints,
            customerId: customer.id,
          });
          navigate('/client-portal');
        } else {
          setError('Invalid password. Use "client123" or last 4 digits of phone.');
        }
      } else {
        setError('Customer not found. Please check your email.');
      }
    } catch (err: any) {
      // Fallback demo login when backend is unavailable
      if (email === 'client1@prospectiq.com' && password === 'client123') {
        clientLogin({
          id: 'demo-1',
          email: 'client1@prospectiq.com',
          firstName: 'John',
          lastName: 'Doe',
          phone: '+91 98765 43210',
          membershipTier: 'GOLD',
          totalPoints: 2450,
          customerId: 'demo-1',
          createdAt: '2024-01-15',
          totalOrders: 28,
          totalSpent: 45600,
        });
        navigate('/client-portal');
        return;
      }
      setError('Login failed. Try demo: client1@prospectiq.com / client123');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1E3A5F 0%, #0D1B2A 50%, #1B263B 100%)',
        p: 2,
      }}
    >
      <Paper
        sx={{
          p: 4,
          maxWidth: 420,
          width: '100%',
          bgcolor: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 3,
        }}
      >
        {/* Logo */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
            }}
          >
            <Person sx={{ fontSize: 32, color: 'white' }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>
            Client Portal
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)', mt: 0.5 }}>
            Access your account & order history
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3, bgcolor: 'rgba(239, 68, 68, 0.1)', color: '#EF4444' }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{ mb: 3 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff sx={{ color: 'rgba(255, 255, 255, 0.5)' }} /> : <Visibility sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              py: 1.5,
              bgcolor: '#06B6D4',
              '&:hover': { bgcolor: '#0891B2' },
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            {loading ? <CircularProgress size={24} sx={{ color: '#fff' }} /> : 'Sign In'}
          </Button>
        </form>

        <Box sx={{ mt: 3, p: 2, bgcolor: 'rgba(6, 182, 212, 0.1)', borderRadius: 2 }}>
          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)', display: 'block', mb: 1 }}>
            Demo Credentials:
          </Typography>
          <Typography variant="body2" sx={{ color: '#06B6D4', fontFamily: 'monospace' }}>
            Email: (any customer email)
          </Typography>
          <Typography variant="body2" sx={{ color: '#06B6D4', fontFamily: 'monospace' }}>
            Password: client123
          </Typography>
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
            Staff member?{' '}
            <Box
              component="a"
              href="/login"
              sx={{ color: '#3B82F6', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
            >
              Admin Login
            </Box>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default ClientLogin;
