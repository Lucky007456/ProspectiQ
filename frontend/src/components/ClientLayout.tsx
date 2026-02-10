import * as React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  AppBar,
  Toolbar,
  Avatar,
  IconButton,
  Chip,
  useTheme,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  ShoppingCart as OrdersIcon,
  CardMembership as MembershipIcon,
  Person as ProfileIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { useClientAuthStore } from '../stores/clientAuthStore';
import { useThemeMode } from '../context/ThemeContext';

const drawerWidth = 240;

interface ClientLayoutProps {
  children: React.ReactNode;
}

const ClientLayout = ({ children }: ClientLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const { chartColors } = useThemeMode();
  const { clientUser, clientLogout } = useClientAuthStore();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleLogout = () => {
    clientLogout();
    navigate('/client-login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/client-portal', icon: <DashboardIcon fontSize="small" /> },
    { name: 'My Orders', path: '/client-portal/orders', icon: <OrdersIcon fontSize="small" /> },
    { name: 'Membership', path: '/client-portal/membership', icon: <MembershipIcon fontSize="small" /> },
    { name: 'My Profile', path: '/client-portal/profile', icon: <ProfileIcon fontSize="small" /> },
  ];

  const getMembershipColor = (tier?: string) => {
    switch (tier) {
      case 'PLATINUM': return { bg: 'rgba(167, 139, 250, 0.2)', color: '#A78BFA' };
      case 'GOLD': return { bg: 'rgba(245, 158, 11, 0.2)', color: '#F59E0B' };
      case 'SILVER': return { bg: 'rgba(156, 163, 175, 0.2)', color: '#9CA3AF' };
      default: return { bg: 'rgba(59, 130, 246, 0.2)', color: '#3B82F6' };
    }
  };

  const membershipColors = getMembershipColor(clientUser?.membershipTier);

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: theme.palette.background.paper }}>
      {/* Logo */}
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
              borderRadius: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ProfileIcon sx={{ color: 'white', fontSize: 20 }} />
          </Box>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: chartColors.text.primary, lineHeight: 1.2 }}>
              Client Portal
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: 10 }}>
              ProspectiQ
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* User Info */}
      <Box sx={{ px: 2, py: 1.5, mx: 1, bgcolor: 'rgba(6, 182, 212, 0.08)', borderRadius: 2, mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ width: 40, height: 40, bgcolor: '#06B6D4', fontSize: 16 }}>
            {clientUser?.firstName?.[0]}{clientUser?.lastName?.[0]}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: chartColors.text.primary }} noWrap>
              {clientUser?.firstName} {clientUser?.lastName}
            </Typography>
            <Chip
              label={clientUser?.membershipTier || 'BRONZE'}
              size="small"
              sx={{ 
                height: 20, 
                fontSize: 10, 
                bgcolor: membershipColors.bg, 
                color: membershipColors.color,
                fontWeight: 600,
              }}
            />
          </Box>
        </Box>
        <Box sx={{ mt: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">Points Balance</Typography>
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#06B6D4' }}>
            {(clientUser?.totalPoints || 0).toLocaleString()}
          </Typography>
        </Box>
      </Box>

      {/* Navigation */}
      <List sx={{ px: 1, flex: 1 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.path}
            onClick={() => navigate(item.path)}
            selected={location.pathname === item.path}
            sx={{
              borderRadius: 1.5,
              mb: 0.5,
              '&.Mui-selected': {
                bgcolor: 'rgba(6, 182, 212, 0.15)',
                '&:hover': { bgcolor: 'rgba(6, 182, 212, 0.2)' },
              },
              '&:hover': { bgcolor: theme.palette.action.hover },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: location.pathname === item.path ? '#06B6D4' : 'text.secondary' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              primaryTypographyProps={{
                fontSize: 14,
                fontWeight: location.pathname === item.path ? 600 : 400,
                color: location.pathname === item.path ? '#06B6D4' : 'text.secondary',
              }}
            />
          </ListItemButton>
        ))}
      </List>

      {/* Logout */}
      <Box sx={{ p: 1.5 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 1.5,
            bgcolor: 'rgba(239, 68, 68, 0.1)',
            '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.2)' },
          }}
        >
          <ListItemIcon sx={{ minWidth: 36, color: '#EF4444' }}>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Sign Out"
            primaryTypographyProps={{ fontSize: 14, fontWeight: 500, color: '#EF4444' }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: theme.palette.background.default }}>
      {/* Mobile AppBar */}
      <AppBar
        position="fixed"
        sx={{
          display: { md: 'none' },
          bgcolor: theme.palette.background.paper,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
        elevation={0}
      >
        <Toolbar>
          <IconButton onClick={() => setMobileOpen(!mobileOpen)} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ color: chartColors.text.primary }}>
            Client Portal
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { width: drawerWidth, borderRight: `1px solid ${theme.palette.divider}` },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          mt: { xs: 8, md: 0 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default ClientLayout;
