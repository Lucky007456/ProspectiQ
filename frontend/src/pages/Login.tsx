import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Divider,
  Link,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useAuthStore } from '../stores/authStore';
import axios from '../lib/axios';

const Login = () => {
  const [email, setEmail] = useState('admin@prospectiq.com');
  const [password, setPassword] = useState('admin123');
  const [fullName, setFullName] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [receiveUpdates, setReceiveUpdates] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/auth/login', { email, password });
      const { accessToken, user } = response.data.data;
      login(accessToken, user);
      navigate('/');
    } catch (err: any) {
      // Fallback demo login when backend is unavailable
      if (email === 'admin@prospectiq.com' && password === 'admin123') {
        login('demo-token', {
          id: '1',
          email: 'admin@prospectiq.com',
          name: 'Admin User',
          role: 'admin',
        });
        navigate('/');
        return;
      }
      setError(err.response?.data?.error?.message || 'Login failed. Backend may be unavailable.');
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
        bgcolor: '#090E10',
        p: 2,
      }}
    >
      <Paper
        sx={{
          width: '100%',
          maxWidth: 400,
          p: 4,
          bgcolor: '#0D1117',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: 3,
        }}
      >
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
              borderRadius: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box
              component="svg"
              sx={{ width: 20, height: 20, color: 'white' }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M13 3L4 14h7l-2 7 9-11h-7l2-7z" />
            </Box>
          </Box>
          <Typography
            variant="h6"
            sx={{ color: '#3B82F6', fontWeight: 700, fontSize: '1.25rem' }}
          >
            ProspectiQ
          </Typography>
        </Box>

        {/* Title */}
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: '#fff', mb: 4 }}
        >
          {isSignUp ? 'Sign up' : 'Sign in'}
        </Typography>

        <form onSubmit={handleSubmit}>
          {error && (
            <Alert severity="error" sx={{ mb: 3, bgcolor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
              {error}
            </Alert>
          )}

          {isSignUp && (
            <Box sx={{ mb: 2.5 }}>
              <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary', fontWeight: 500 }}>
                Full name
              </Typography>
              <TextField
                fullWidth
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jon Snow"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#1e293b',
                    borderRadius: 1.5,
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#3B82F6',
                    },
                  },
                  '& .MuiInputBase-input': {
                    py: 1.5,
                    px: 2,
                  },
                }}
              />
            </Box>
          )}

          <Box sx={{ mb: 2.5 }}>
            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary', fontWeight: 500 }}>
              Email
            </Typography>
            <TextField
              fullWidth
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: '#1e293b',
                  borderRadius: 1.5,
                  '& fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                  },
                  '&:hover fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#3B82F6',
                  },
                },
                '& .MuiInputBase-input': {
                  py: 1.5,
                  px: 2,
                },
              }}
            />
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary', fontWeight: 500 }}>
              Password
            </Typography>
            <TextField
              fullWidth
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: '#1e293b',
                  borderRadius: 1.5,
                  '& fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                  },
                  '&:hover fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#3B82F6',
                  },
                },
                '& .MuiInputBase-input': {
                  py: 1.5,
                  px: 2,
                },
              }}
            />
          </Box>

          {isSignUp && (
            <FormControlLabel
              control={
                <Checkbox
                  checked={receiveUpdates}
                  onChange={(e) => setReceiveUpdates(e.target.checked)}
                  sx={{
                    color: 'rgba(255, 255, 255, 0.3)',
                    '&.Mui-checked': {
                      color: '#3B82F6',
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" color="text.secondary">
                  I want to receive updates via email.
                </Typography>
              }
              sx={{ mb: 2 }}
            />
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              py: 1.5,
              bgcolor: '#3B82F6',
              '&:hover': {
                bgcolor: '#2563EB',
              },
              fontWeight: 600,
              fontSize: '0.9375rem',
              borderRadius: 1.5,
              textTransform: 'none',
              boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)',
            }}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              isSignUp ? 'Sign up' : 'Sign in'
            )}
          </Button>
        </form>

        {/* Divider */}
        <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <Typography variant="body2" color="text.secondary">
            or
          </Typography>
        </Divider>

        {/* Social buttons */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={
              <Box
                component="svg"
                sx={{ width: 20, height: 20 }}
                viewBox="0 0 24 24"
              >
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </Box>
            }
            sx={{
              py: 1.5,
              borderColor: 'rgba(255, 255, 255, 0.1)',
              bgcolor: '#1e293b',
              color: '#fff',
              fontWeight: 500,
              fontSize: '0.9375rem',
              borderRadius: 1.5,
              textTransform: 'none',
              '&:hover': {
                bgcolor: '#2d3a4f',
                borderColor: 'rgba(255, 255, 255, 0.2)',
              },
            }}
          >
            Sign {isSignUp ? 'up' : 'in'} with Google
          </Button>

          <Button
            fullWidth
            variant="outlined"
            startIcon={
              <Box
                component="svg"
                sx={{ width: 20, height: 20, color: '#1877F2' }}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </Box>
            }
            sx={{
              py: 1.5,
              borderColor: 'rgba(255, 255, 255, 0.1)',
              bgcolor: '#1e293b',
              color: '#fff',
              fontWeight: 500,
              fontSize: '0.9375rem',
              borderRadius: 1.5,
              textTransform: 'none',
              '&:hover': {
                bgcolor: '#2d3a4f',
                borderColor: 'rgba(255, 255, 255, 0.2)',
              },
            }}
          >
            Sign {isSignUp ? 'up' : 'in'} with Facebook
          </Button>
        </Box>

        {/* Toggle sign up/sign in */}
        <Typography
          variant="body2"
          sx={{ mt: 4, textAlign: 'center', color: 'text.secondary' }}
        >
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <Link
            component="button"
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            sx={{
              color: '#3B82F6',
              fontWeight: 600,
              textDecoration: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
