import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
  CircularProgress,
  LinearProgress,
  Avatar,
  useTheme,
} from '@mui/material';
import {
  ShoppingCart,
  LocalOffer,
  TrendingUp,
  Star,
} from '@mui/icons-material';
import ClientLayout from '../../components/ClientLayout';
import { useThemeMode } from '../../context/ThemeContext';
import { useClientAuthStore } from '../../stores/clientAuthStore';
import api from '../../lib/axios';

const ClientDashboard = () => {
  useTheme();
  const { chartColors } = useThemeMode();
  const { clientUser } = useClientAuthStore();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    pointsEarned: 0,
    avgRating: 4.5,
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/transactions', {
          params: { customerId: clientUser?.customerId, limit: 5 },
        });
        const transactions = response.data?.data || response.data || [];
        
        const customerTransactions = transactions.filter(
          (t: any) => t.customerId === clientUser?.customerId
        );

        const totalSpent = customerTransactions.reduce(
          (sum: number, t: any) => sum + (Number(t.totalAmount) || 0), 0
        );

        setStats({
          totalOrders: customerTransactions.length,
          totalSpent,
          pointsEarned: clientUser?.totalPoints || Math.floor(totalSpent / 10),
          avgRating: 4.5,
        });

        setRecentOrders(customerTransactions.slice(0, 5));
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (clientUser?.customerId) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [clientUser]);

  const getMembershipProgress = () => {
    const tiers = ['BRONZE', 'SILVER', 'GOLD', 'PLATINUM'];
    const currentIndex = tiers.indexOf(clientUser?.membershipTier || 'BRONZE');
    return ((currentIndex + 1) / tiers.length) * 100;
  };

  const getNextTier = () => {
    const tiers = ['BRONZE', 'SILVER', 'GOLD', 'PLATINUM'];
    const currentIndex = tiers.indexOf(clientUser?.membershipTier || 'BRONZE');
    return currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : null;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  if (loading) {
    return (
      <ClientLayout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <CircularProgress sx={{ color: '#06B6D4' }} />
        </Box>
      </ClientLayout>
    );
  }

  return (
    <ClientLayout>
      <Box sx={{ p: 0 }}>
        {/* Welcome Header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
            Welcome back, {clientUser?.firstName}! 👋
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Here's an overview of your account
          </Typography>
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
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'rgba(6, 182, 212, 0.15)', width: 48, height: 48 }}>
                <ShoppingCart sx={{ color: '#06B6D4' }} />
              </Avatar>
              <Box>
                <Typography variant="body2" color="text.secondary">Total Orders</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                  {stats.totalOrders}
                </Typography>
              </Box>
            </Box>
          </Paper>

          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.15)', width: 48, height: 48 }}>
                <TrendingUp sx={{ color: '#22C55E' }} />
              </Avatar>
              <Box>
                <Typography variant="body2" color="text.secondary">Total Spent</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
                  {formatCurrency(stats.totalSpent)}
                </Typography>
              </Box>
            </Box>
          </Paper>

          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'rgba(245, 158, 11, 0.15)', width: 48, height: 48 }}>
                <LocalOffer sx={{ color: '#F59E0B' }} />
              </Avatar>
              <Box>
                <Typography variant="body2" color="text.secondary">Points Balance</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                  {stats.pointsEarned.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Paper>

          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'rgba(167, 139, 250, 0.15)', width: 48, height: 48 }}>
                <Star sx={{ color: '#A78BFA' }} />
              </Avatar>
              <Box>
                <Typography variant="body2" color="text.secondary">Membership</Typography>
                <Chip
                  label={clientUser?.membershipTier || 'BRONZE'}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    bgcolor: 'rgba(167, 139, 250, 0.15)',
                    color: '#A78BFA',
                  }}
                />
              </Box>
            </Box>
          </Paper>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5 }}>
          {/* Recent Orders */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 2 }}>
              Recent Orders
            </Typography>
            
            {recentOrders.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <ShoppingCart sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
                <Typography color="text.secondary">No orders yet</Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {recentOrders.map((order) => (
                  <Box
                    key={order.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      p: 2,
                      bgcolor: 'rgba(6, 182, 212, 0.05)',
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                        Order #{order.id?.slice(0, 8)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(order.transactionDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#06B6D4' }}>
                        {formatCurrency(order.totalAmount)}
                      </Typography>
                      <Chip
                        label={order.status || 'COMPLETED'}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: 10,
                          bgcolor: 'rgba(34, 197, 94, 0.15)',
                          color: '#22C55E',
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Paper>

          {/* Membership Progress */}
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 2 }}>
              Membership Progress
            </Typography>

            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                <CircularProgress
                  variant="determinate"
                  value={getMembershipProgress()}
                  size={120}
                  thickness={4}
                  sx={{ color: '#06B6D4' }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                  }}
                >
                  <Typography variant="body2" color="text.secondary">Current</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#06B6D4' }}>
                    {clientUser?.membershipTier || 'BRONZE'}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {getNextTier() && (
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Progress to {getNextTier()}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                    {Math.min(75, Math.floor(Math.random() * 30) + 50)}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={Math.min(75, Math.floor(Math.random() * 30) + 50)}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'rgba(6, 182, 212, 0.1)',
                    '& .MuiLinearProgress-bar': { bgcolor: '#06B6D4', borderRadius: 4 },
                  }}
                />
              </Box>
            )}

            <Box sx={{ p: 2, bgcolor: 'rgba(6, 182, 212, 0.08)', borderRadius: 2 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 1 }}>
                Tier Benefits
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="caption" color="text.secondary">✓ Earn 1 point per ₹10 spent</Typography>
                <Typography variant="caption" color="text.secondary">✓ Birthday bonus points</Typography>
                <Typography variant="caption" color="text.secondary">✓ Exclusive member discounts</Typography>
                {(clientUser?.membershipTier === 'GOLD' || clientUser?.membershipTier === 'PLATINUM') && (
                  <Typography variant="caption" color="text.secondary">✓ Priority customer support</Typography>
                )}
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>
    </ClientLayout>
  );
};

export default ClientDashboard;
