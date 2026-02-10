import * as React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  Typography,
  AppBar,
  Toolbar,
  IconButton,
  TextField,
  InputAdornment,
  Badge,
  Paper,
  ClickAwayListener,
  CircularProgress,
} from '@mui/material';
import {
  Home as HomeIcon,
  Analytics as AnalyticsIcon,
  People as PeopleIcon,
  Gavel as DisputeIcon,
  DirectionsWalk as WalkInIcon,
  Feedback as FeedbackIcon,
  Settings as SettingsIcon,
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  CalendarMonth as CalendarIcon,
  ChevronRight as ChevronRightIcon,
  Menu as MenuIcon,
  Logout as LogoutIcon,
  TrendingUp as ForecastIcon,
  Psychology as ChurnIcon,
  AutoAwesome as AIIcon,
  PersonAdd as LeadsIcon,
  CardMembership as MembershipIcon,
  BarChart as SalesIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  SettingsBrightness as SystemModeIcon,
  TrackChanges as ConversionIcon,
  SentimentSatisfied as SentimentIcon,
  Score as ScoreIcon,
} from '@mui/icons-material';
import { useAuthStore } from '../stores/authStore';
import { useThemeMode } from '../context/ThemeContext';
import { useTheme } from '@mui/material/styles';
import api from '../lib/axios';

const drawerWidth = 240;

interface SearchResult {
  type: 'customer' | 'transaction';
  id: string;
  title: string;
  subtitle: string;
}

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { themeMode, setThemeMode } = useThemeMode();
  const theme = useTheme();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [searchResults, setSearchResults] = React.useState<SearchResult[]>([]);
  const [searchLoading, setSearchLoading] = React.useState(false);
  const [searchAnchor, setSearchAnchor] = React.useState<HTMLElement | null>(null);
  const searchTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    try {
      const [customersRes, transactionsRes] = await Promise.all([
        api.get('/customers'),
        api.get('/transactions'),
      ]);

      const customers = customersRes.data?.data || customersRes.data || [];
      const transactions = transactionsRes.data?.data || transactionsRes.data || [];

      const queryLower = query.toLowerCase();
      const results: SearchResult[] = [];

      // Search customers by firstName, lastName, email, phone
      customers.forEach((c: any) => {
        const fullName = `${c.firstName || ''} ${c.lastName || ''}`.trim();
        if (
          fullName.toLowerCase().includes(queryLower) ||
          c.firstName?.toLowerCase().includes(queryLower) ||
          c.lastName?.toLowerCase().includes(queryLower) ||
          c.email?.toLowerCase().includes(queryLower) ||
          c.phone?.includes(query)
        ) {
          results.push({
            type: 'customer',
            id: c.id,
            title: fullName || 'Unknown',
            subtitle: c.email || c.phone || 'Customer',
          });
        }
      });

      // Search transactions by id or customer name
      transactions.forEach((t: any) => {
        const transactionId = t.id || '';
        const customerName = t.customer ? `${t.customer.firstName || ''} ${t.customer.lastName || ''}`.trim() : '';
        const totalAmount = t.totalAmount?.toString() || '';
        if (
          transactionId.toLowerCase().includes(queryLower) ||
          customerName.toLowerCase().includes(queryLower) ||
          totalAmount.includes(query)
        ) {
          results.push({
            type: 'transaction',
            id: t.id,
            title: `Transaction ${transactionId.slice(0, 8)}...`,
            subtitle: customerName || `₹${Number(t.totalAmount || 0).toLocaleString('en-IN')}`,
          });
        }
      });

      setSearchResults(results.slice(0, 8));
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setSearchAnchor(e.currentTarget);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      handleSearch(value);
    }, 300);
  };

  const handleResultClick = (result: SearchResult) => {
    setSearchQuery('');
    setSearchResults([]);
    setSearchAnchor(null);
    if (result.type === 'customer') {
      navigate('/customers');
    } else {
      navigate('/transactions');
    }
  };

  const handleSearchClose = () => {
    setSearchAnchor(null);
    setSearchResults([]);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getPageName = () => {
    switch (location.pathname) {
      case '/': return 'Home';
      case '/customers': return 'Clients';
      case '/transactions': return 'Transactions';
      case '/disputes': return 'Disputes';
      case '/walk-ins': return 'Walk-ins';
      case '/feedback': return 'Feedback';
      case '/forecast': return 'Sales Forecast';
      case '/churn': return 'Churn Prediction';
      case '/sentiment': return 'Sentiment Analysis';
      case '/lead-scoring': return 'Lead Scoring';
      case '/conversion': return 'Conversion Prediction';
      case '/leads': return 'Lead Management';
      case '/membership': return 'Membership & Points';
      case '/sales-analytics': return 'Sales Analytics';
      default: return 'Dashboard';
    }
  };

  const mainNav = [
    { name: 'Home', path: '/', icon: <HomeIcon fontSize="small" /> },
    { name: 'Transactions', path: '/transactions', icon: <AnalyticsIcon fontSize="small" /> },
    { name: 'Clients', path: '/customers', icon: <PeopleIcon fontSize="small" /> },
    { name: 'Leads', path: '/leads', icon: <LeadsIcon fontSize="small" /> },
    { name: 'Disputes', path: '/disputes', icon: <DisputeIcon fontSize="small" /> },
  ];

  const aiNav = [
    { name: 'Sales Forecast', path: '/forecast', icon: <ForecastIcon fontSize="small" /> },
    { name: 'Churn Prediction', path: '/churn', icon: <ChurnIcon fontSize="small" /> },
    { name: 'Sentiment', path: '/sentiment', icon: <SentimentIcon fontSize="small" /> },
    { name: 'Lead Scoring', path: '/lead-scoring', icon: <ScoreIcon fontSize="small" /> },
    { name: 'Conversion', path: '/conversion', icon: <ConversionIcon fontSize="small" /> },
  ];

  const businessNav = [
    { name: 'Sales Analytics', path: '/sales-analytics', icon: <SalesIcon fontSize="small" /> },
    { name: 'Membership', path: '/membership', icon: <MembershipIcon fontSize="small" /> },
  ];

  const secondaryNav = [
    { name: 'Walk-ins', path: '/walk-ins', icon: <WalkInIcon fontSize="small" /> },
    { name: 'Feedback', path: '/feedback', icon: <FeedbackIcon fontSize="small" /> },
    { name: 'Settings', path: '/settings', icon: <SettingsIcon fontSize="small" /> },
  ];

  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: theme.palette.background.paper }}>
      {/* Logo */}
      <Box sx={{ p: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              background: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
              borderRadius: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box
              component="svg"
              sx={{ width: 18, height: 18, color: 'white' }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M13 3L4 14h7l-2 7 9-11h-7l2-7z" />
            </Box>
          </Box>
          <Box>
            <Typography variant="subtitle1" sx={{ color: '#3B82F6', fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
              ProspectiQ
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
              AI-Powered CRM
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Main Navigation */}
      <List sx={{ px: 1.5, py: 1 }}>
        {mainNav.map((item) => (
          <ListItemButton
            key={item.name}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              py: 1,
              px: 1.5,
              mb: 0.5,
              borderRadius: 1.5,
              '&.Mui-selected': {
                bgcolor: 'rgba(59, 130, 246, 0.15)',
                '&:hover': {
                  bgcolor: 'rgba(59, 130, 246, 0.2)',
                },
              },
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.05)',
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 36,
                color: location.pathname === item.path ? '#3B82F6' : 'text.secondary',
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: location.pathname === item.path ? 600 : 400,
                color: location.pathname === item.path ? '#fff' : 'text.secondary',
              }}
            />
          </ListItemButton>
        ))}
      </List>

      {/* Secondary Navigation */}
      <List sx={{ px: 1.5, py: 1 }}>
        {secondaryNav.map((item) => (
          <ListItemButton
            key={item.name}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              py: 1,
              px: 1.5,
              mb: 0.5,
              borderRadius: 1.5,
              '&.Mui-selected': {
                bgcolor: 'rgba(59, 130, 246, 0.15)',
              },
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.05)',
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 36,
                color: location.pathname === item.path ? '#3B82F6' : 'text.secondary',
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: location.pathname === item.path ? 600 : 400,
                color: location.pathname === item.path ? '#fff' : 'text.secondary',
              }}
            />
          </ListItemButton>
        ))}
      </List>

      {/* AI Models Section */}
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.06)', mx: 1.5 }} />
      <Box sx={{ px: 2.5, py: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <AIIcon sx={{ fontSize: 16, color: '#A78BFA' }} />
          <Typography variant="caption" sx={{ color: '#A78BFA', fontWeight: 600, letterSpacing: '0.05em' }}>
            AI MODELS
          </Typography>
        </Box>
      </Box>
      <List sx={{ px: 1.5, py: 0 }}>
        {aiNav.map((item) => (
          <ListItemButton
            key={item.name}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              py: 1,
              px: 1.5,
              mb: 0.5,
              borderRadius: 1.5,
              '&.Mui-selected': {
                bgcolor: 'rgba(167, 139, 250, 0.15)',
                '&:hover': {
                  bgcolor: 'rgba(167, 139, 250, 0.2)',
                },
              },
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.05)',
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 36,
                color: location.pathname === item.path ? '#A78BFA' : 'text.secondary',
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: location.pathname === item.path ? 600 : 400,
                color: location.pathname === item.path ? '#fff' : 'text.secondary',
              }}
            />
          </ListItemButton>
        ))}
      </List>

      {/* Business Section */}
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.06)', mx: 1.5 }} />
      <Box sx={{ px: 2.5, py: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <SalesIcon sx={{ fontSize: 16, color: '#22C55E' }} />
          <Typography variant="caption" sx={{ color: '#22C55E', fontWeight: 600, letterSpacing: '0.05em' }}>
            BUSINESS
          </Typography>
        </Box>
      </Box>
      <List sx={{ px: 1.5, py: 0 }}>
        {businessNav.map((item) => (
          <ListItemButton
            key={item.name}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              py: 1,
              px: 1.5,
              mb: 0.5,
              borderRadius: 1.5,
              '&.Mui-selected': {
                bgcolor: 'rgba(34, 197, 94, 0.15)',
                '&:hover': {
                  bgcolor: 'rgba(34, 197, 94, 0.2)',
                },
              },
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.05)',
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 36,
                color: location.pathname === item.path ? '#22C55E' : 'text.secondary',
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: location.pathname === item.path ? 600 : 400,
                color: location.pathname === item.path ? '#fff' : 'text.secondary',
              }}
            />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Divider sx={{ mx: 2, borderColor: 'rgba(255, 255, 255, 0.06)' }} />

      {/* User Profile */}
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar
            sx={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, #f97316, #ec4899)',
              fontSize: '0.875rem',
              fontWeight: 600,
            }}
          >
            {user?.name?.charAt(0) || 'A'}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle2" sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#fff' }} noWrap>
              {user?.name || 'Admin User'}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', fontSize: '0.75rem' }}>
              {user?.email || 'admin@prospectiq.com'}
            </Typography>
          </Box>
          <IconButton
            size="small"
            onClick={handleLogout}
            sx={{ color: 'text.secondary', '&:hover': { color: '#ef4444' } }}
            title="Logout"
          >
            <LogoutIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: theme.palette.background.default }}>
      {/* Top AppBar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: theme.palette.background.default,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Toolbar sx={{ minHeight: '56px !important', px: { xs: 2, sm: 3 } }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Breadcrumb */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, minWidth: 'fit-content' }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
              Dashboard
            </Typography>
            <ChevronRightIcon sx={{ fontSize: 18, color: 'text.disabled' }} />
            <Typography variant="body2" fontWeight={600} sx={{ fontSize: '0.875rem' }}>
              {getPageName()}
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Centered Search */}
          <ClickAwayListener onClickAway={handleSearchClose}>
            <Box sx={{ position: 'relative', display: { xs: 'none', md: 'block' } }}>
              <TextField
                size="small"
                placeholder="Search customers, transactions..."
                value={searchQuery}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchLoading ? (
                    <InputAdornment position="end">
                      <CircularProgress size={16} sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ) : null,
                }}
                sx={{
                  width: 320,
                  '& .MuiOutlinedInput-root': {
                    height: 36,
                    fontSize: '0.875rem',
                    bgcolor: 'rgba(255, 255, 255, 0.03)',
                    borderRadius: 1.5,
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                  },
                }}
              />
              {searchResults.length > 0 && searchAnchor && (
                <Paper
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    mt: 0.5,
                    bgcolor: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 1.5,
                    maxHeight: 320,
                    overflow: 'auto',
                    zIndex: 1300,
                  }}
                >
                  {searchResults.map((result, index) => (
                    <Box
                      key={`${result.type}-${result.id}-${index}`}
                      onClick={() => handleResultClick(result)}
                      sx={{
                        p: 1.5,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        borderBottom: index < searchResults.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                        '&:hover': {
                          bgcolor: 'rgba(59, 130, 246, 0.1)',
                        },
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: result.type === 'customer' ? '#3B82F6' : '#22C55E',
                          fontSize: '0.75rem',
                        }}
                      >
                        {result.type === 'customer' ? 'C' : 'T'}
                      </Avatar>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#fff' }} noWrap>
                          {result.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" noWrap>
                          {result.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Paper>
              )}
              {searchQuery && !searchLoading && searchResults.length === 0 && searchAnchor && (
                <Paper
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    mt: 0.5,
                    p: 2,
                    bgcolor: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 1.5,
                    zIndex: 1300,
                  }}
                >
                  <Typography variant="body2" color="text.secondary" textAlign="center">
                    No results found for "{searchQuery}"
                  </Typography>
                </Paper>
              )}
            </Box>
          </ClickAwayListener>

          {/* Theme Slider */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              ml: 2,
              bgcolor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 3,
              p: 0.5,
              position: 'relative',
            }}
          >
            {/* Sliding background indicator */}
            <Box
              sx={{
                position: 'absolute',
                width: 32,
                height: 32,
                borderRadius: 2,
                background: themeMode === 'light' 
                  ? 'linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)'
                  : themeMode === 'system'
                  ? 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)'
                  : 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), background 0.3s ease',
                transform: themeMode === 'light' 
                  ? 'translateX(0px)' 
                  : themeMode === 'system' 
                  ? 'translateX(36px)' 
                  : 'translateX(72px)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
              }}
            />
            <IconButton
              size="small"
              onClick={() => setThemeMode('light')}
              sx={{
                width: 32,
                height: 32,
                zIndex: 1,
                color: themeMode === 'light' ? '#fff' : 'text.secondary',
                transition: 'color 0.2s ease',
                '&:hover': { bgcolor: 'transparent' },
              }}
            >
              <LightModeIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => setThemeMode('system')}
              sx={{
                width: 32,
                height: 32,
                mx: 0.5,
                zIndex: 1,
                color: themeMode === 'system' ? '#fff' : 'text.secondary',
                transition: 'color 0.2s ease',
                '&:hover': { bgcolor: 'transparent' },
              }}
            >
              <SystemModeIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => setThemeMode('dark')}
              sx={{
                width: 32,
                height: 32,
                zIndex: 1,
                color: themeMode === 'dark' ? '#fff' : 'text.secondary',
                transition: 'color 0.2s ease',
                '&:hover': { bgcolor: 'transparent' },
              }}
            >
              <DarkModeIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Date */}
          <Box
            sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              gap: 1,
              bgcolor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 1.5,
              px: 1.5,
              py: 0.75,
              mr: 2,
            }}
          >
            <CalendarIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>{currentDate}</Typography>
          </Box>

          {/* Notifications */}
          <IconButton color="inherit" size="small">
            <Badge
              color="error"
              variant="dot"
              sx={{
                '& .MuiBadge-dot': { top: 4, right: 4 },
              }}
            >
              <NotificationsIcon sx={{ fontSize: 22 }} />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              bgcolor: theme.palette.background.paper,
              borderRight: `1px solid ${theme.palette.divider}`,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              bgcolor: theme.palette.background.paper,
              borderRight: `1px solid ${theme.palette.divider}`,
            },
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
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: theme.palette.background.default,
        }}
      >
        <Toolbar sx={{ minHeight: '56px !important' }} />
        <Box sx={{ flexGrow: 1, p: 3 }}>{children}</Box>

        {/* Footer */}
        <Box sx={{ px: 3, py: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
          <Typography variant="caption" color="text.secondary">
            Copyright ©{' '}
            <Typography component="span" variant="caption" sx={{ color: '#3B82F6', cursor: 'pointer' }}>
              ProspectiQ
            </Typography>{' '}
            2026.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
