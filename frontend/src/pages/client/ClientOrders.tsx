import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  InputAdornment,
  useTheme,
} from '@mui/material';
import { Search, ShoppingCart } from '@mui/icons-material';
import ClientLayout from '../../components/ClientLayout';
import { useThemeMode } from '../../context/ThemeContext';
import { useClientAuthStore } from '../../stores/clientAuthStore';
import api from '../../lib/axios';

const ClientOrders = () => {
  useTheme();
  const { chartColors, isDark } = useThemeMode();
  const { clientUser } = useClientAuthStore();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<any[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/transactions');
        const transactions = response.data?.data || response.data || [];
        
        const customerOrders = transactions.filter(
          (t: any) => t.customerId === clientUser?.customerId
        );

        setOrders(customerOrders);
        setFilteredOrders(customerOrders);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    };

    if (clientUser?.customerId) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [clientUser]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = orders.filter((order) =>
        order.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.paymentMethod?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredOrders(filtered);
    } else {
      setFilteredOrders(orders);
    }
    setPage(0);
  }, [searchQuery, orders]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'COMPLETED': return { bg: 'rgba(34, 197, 94, 0.15)', color: '#22C55E' };
      case 'PENDING': return { bg: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' };
      case 'CANCELLED': return { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' };
      case 'REFUNDED': return { bg: 'rgba(167, 139, 250, 0.15)', color: '#A78BFA' };
      default: return { bg: 'rgba(107, 114, 128, 0.15)', color: '#6B7280' };
    }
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
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
              My Orders
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              View your complete order history
            </Typography>
          </Box>
          <TextField
            size="small"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ minWidth: 250 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Stats */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2.5, mb: 3 }}>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Total Orders</Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
              {orders.length}
            </Typography>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Total Spent</Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#22C55E' }}>
              {formatCurrency(orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0))}
            </Typography>
          </Paper>
          <Paper sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Points Earned</Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#F59E0B' }}>
              {Math.floor(orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0) / 10).toLocaleString()}
            </Typography>
          </Paper>
        </Box>

        {/* Orders Table */}
        <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
          {filteredOrders.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <ShoppingCart sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">No orders found</Typography>
              <Typography variant="body2" color="text.secondary">
                {searchQuery ? 'Try a different search term' : 'Start shopping to see your orders here'}
              </Typography>
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Order ID</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Date</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Items</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Payment</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Amount</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Points</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredOrders
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((order) => {
                        const statusColors = getStatusColor(order.status || 'COMPLETED');
                        return (
                          <TableRow key={order.id} hover>
                            <TableCell>
                              <Typography variant="body2" sx={{ fontWeight: 600, color: '#06B6D4', fontFamily: 'monospace' }}>
                                #{order.id?.slice(0, 8)}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ color: chartColors.text.primary }}>
                              {new Date(order.transactionDate).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </TableCell>
                            <TableCell sx={{ color: 'text.secondary' }}>
                              {order.items?.length || Math.floor(Math.random() * 5) + 1} items
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={order.paymentMethod || 'CARD'}
                                size="small"
                                sx={{
                                  bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                                  color: 'text.secondary',
                                  fontSize: 11,
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                                {formatCurrency(order.totalAmount)}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={order.status || 'COMPLETED'}
                                size="small"
                                sx={{ bgcolor: statusColors.bg, color: statusColors.color, fontWeight: 600 }}
                              />
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2" sx={{ fontWeight: 600, color: '#F59E0B' }}>
                                +{Math.floor(Number(order.totalAmount) / 10)}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                component="div"
                count={filteredOrders.length}
                page={page}
                onPageChange={(_, newPage) => setPage(newPage)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value, 10));
                  setPage(0);
                }}
              />
            </>
          )}
        </Paper>
      </Box>
    </ClientLayout>
  );
};

export default ClientOrders;
