import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
  Button,
  LinearProgress,
  Alert,
  Snackbar,
  useTheme,
} from '@mui/material';
import {
  Star,
  EmojiEvents,
  CardGiftcard,
  Redeem,
} from '@mui/icons-material';
import ClientLayout from '../../components/ClientLayout';
import { useThemeMode } from '../../context/ThemeContext';
import { useClientAuthStore } from '../../stores/clientAuthStore';

const membershipTiers = [
  {
    name: 'BRONZE',
    minPoints: 0,
    benefits: ['1 point per ₹10 spent', 'Birthday bonus 50 points', 'Member-only sales'],
    color: '#CD7F32',
  },
  {
    name: 'SILVER',
    minPoints: 500,
    benefits: ['1.5 points per ₹10 spent', 'Birthday bonus 100 points', '5% extra discount', 'Early access to sales'],
    color: '#9CA3AF',
  },
  {
    name: 'GOLD',
    minPoints: 2000,
    benefits: ['2 points per ₹10 spent', 'Birthday bonus 200 points', '10% extra discount', 'Priority support', 'Free gift wrapping'],
    color: '#F59E0B',
  },
  {
    name: 'PLATINUM',
    minPoints: 5000,
    benefits: ['3 points per ₹10 spent', 'Birthday bonus 500 points', '15% extra discount', 'VIP support', 'Free shipping', 'Exclusive events'],
    color: '#A78BFA',
  },
];

const rewards = [
  { id: 1, name: '₹100 Off Voucher', points: 500, type: 'discount' },
  { id: 2, name: '₹250 Off Voucher', points: 1000, type: 'discount' },
  { id: 3, name: '₹500 Off Voucher', points: 1800, type: 'discount' },
  { id: 4, name: 'Free Product Sample', points: 300, type: 'gift' },
  { id: 5, name: '15% Off Next Purchase', points: 750, type: 'discount' },
  { id: 6, name: 'Premium Gift Box', points: 2500, type: 'gift' },
];

const ClientMembership = () => {
  useTheme();
  const { chartColors, isDark } = useThemeMode();
  const { clientUser } = useClientAuthStore();
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  const currentTierIndex = membershipTiers.findIndex(t => t.name === (clientUser?.membershipTier || 'BRONZE'));
  const currentTier = membershipTiers[currentTierIndex];
  const nextTier = membershipTiers[currentTierIndex + 1];
  const totalPoints = clientUser?.totalPoints || 0;
  
  const progressToNext = nextTier
    ? Math.min(100, ((totalPoints - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100)
    : 100;

  const pointsToNext = nextTier ? nextTier.minPoints - totalPoints : 0;

  const handleRedeem = (reward: typeof rewards[0]) => {
    if (totalPoints >= reward.points) {
      setSnackbar({ open: true, message: `Successfully redeemed "${reward.name}"! Check your email for details.` });
    } else {
      setSnackbar({ open: true, message: `Not enough points. You need ${reward.points - totalPoints} more points.` });
    }
  };

  return (
    <ClientLayout>
      <Box sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
            Membership & Rewards
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Manage your loyalty points and redeem rewards
          </Typography>
        </Box>

        {/* Current Membership Status */}
        <Paper
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 2,
            background: `linear-gradient(135deg, ${currentTier.color}20 0%, ${currentTier.color}10 100%)`,
            border: `1px solid ${currentTier.color}40`,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3, flexWrap: 'wrap' }}>
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                bgcolor: currentTier.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <EmojiEvents sx={{ fontSize: 40, color: 'white' }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                {currentTier.name} Member
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {clientUser?.firstName} {clientUser?.lastName}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                <Chip
                  icon={<Star sx={{ color: '#F59E0B !important' }} />}
                  label={`${totalPoints.toLocaleString()} Points`}
                  sx={{ bgcolor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', fontWeight: 700 }}
                />
              </Box>
            </Box>
          </Box>

          {nextTier && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Progress to {nextTier.name}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                  {pointsToNext.toLocaleString()} points to go
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={progressToNext}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  '& .MuiLinearProgress-bar': { bgcolor: nextTier.color, borderRadius: 5 },
                }}
              />
            </Box>
          )}
        </Paper>

        {/* Tier Benefits */}
        <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 2 }}>
          Membership Tiers
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 4 }}>
          {membershipTiers.map((tier, index) => (
            <Paper
              key={tier.name}
              sx={{
                p: 2.5,
                borderRadius: 2,
                border: currentTierIndex === index ? `2px solid ${tier.color}` : '1px solid',
                borderColor: currentTierIndex === index ? tier.color : 'divider',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {currentTierIndex === index && (
                <Chip
                  label="Current"
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    bgcolor: tier.color,
                    color: 'white',
                    fontWeight: 600,
                    fontSize: 10,
                  }}
                />
              )}
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 1,
                  bgcolor: `${tier.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2,
                }}
              >
                <Star sx={{ color: tier.color }} />
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: tier.color, mb: 0.5 }}>
                {tier.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                {tier.minPoints.toLocaleString()}+ points
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                {tier.benefits.map((benefit, i) => (
                  <Typography key={i} variant="caption" color="text.secondary">
                    ✓ {benefit}
                  </Typography>
                ))}
              </Box>
            </Paper>
          ))}
        </Box>

        {/* Rewards Redemption */}
        <Typography variant="h6" sx={{ fontWeight: 600, color: chartColors.text.primary, mb: 2 }}>
          Redeem Rewards
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: 2 }}>
          {rewards.map((reward) => {
            const canRedeem = totalPoints >= reward.points;
            return (
              <Paper
                key={reward.id}
                sx={{
                  p: 2.5,
                  borderRadius: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5,
                  opacity: canRedeem ? 1 : 0.6,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 1,
                      bgcolor: reward.type === 'discount' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(167, 139, 250, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {reward.type === 'discount' ? (
                      <CardGiftcard sx={{ color: '#22C55E' }} />
                    ) : (
                      <Redeem sx={{ color: '#A78BFA' }} />
                    )}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: chartColors.text.primary }}>
                      {reward.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#F59E0B', fontWeight: 600 }}>
                      {reward.points.toLocaleString()} points
                    </Typography>
                  </Box>
                </Box>
                <Button
                  variant={canRedeem ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => handleRedeem(reward)}
                  disabled={!canRedeem}
                  sx={{
                    ...(canRedeem
                      ? { bgcolor: '#06B6D4', '&:hover': { bgcolor: '#0891B2' } }
                      : { borderColor: 'divider', color: 'text.secondary' }),
                  }}
                >
                  {canRedeem ? 'Redeem Now' : `Need ${reward.points - totalPoints} more`}
                </Button>
              </Paper>
            );
          })}
        </Box>

        {/* Points History Notice */}
        <Alert
          severity="info"
          sx={{ mt: 3, bgcolor: 'rgba(6, 182, 212, 0.1)', color: '#06B6D4' }}
          icon={<Star sx={{ color: '#06B6D4' }} />}
        >
          Points are calculated automatically from your purchase history. Earn more points by shopping with us!
        </Alert>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </ClientLayout>
  );
};

export default ClientMembership;
