import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Layout from '../components/Layout';
import { useThemeMode } from '../context/ThemeContext';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import api from '../lib/axios';

// Monthly Sales Trend Data (based on retail dataset - 2023, values in INR @90.76)
const salesTrendData = [
  { name: 'Jan', current: 3257680, previous: 2812400 },
  { name: 'Feb', current: 4538800, previous: 3085600 },
  { name: 'Mar', current: 5174000, previous: 4356500 },
  { name: 'Apr', current: 4084200, previous: 3994000 },
  { name: 'May', current: 6898560, previous: 4720000 },
  { name: 'Jun', current: 5809200, previous: 5264000 },
  { name: 'Jul', current: 8168400, previous: 5627120 },
  { name: 'Aug', current: 7350000, previous: 6716960 },
  { name: 'Sep', current: 9529800, previous: 6534720 },
  { name: 'Oct', current: 10710000, previous: 8168400 },
];

// Sales by Category Data (based on Product_Category from dataset, values in INR @90.76)
const categoryData = [
  { name: 'Jan', electronics: 890760, clothing: 635320, homeDecor: 317660, books: 181520 },
  { name: 'Feb', electronics: 1134980, clothing: 817000, homeDecor: 454000, books: 227000 },
  { name: 'Mar', electronics: 1452160, clothing: 726080, homeDecor: 363040, books: 317660 },
  { name: 'Apr', electronics: 998360, clothing: 862220, homeDecor: 499180, books: 245056 },
  { name: 'May', electronics: 1724440, clothing: 1180000, homeDecor: 544560, books: 454000 },
  { name: 'Jun', electronics: 1361400, clothing: 952980, homeDecor: 635320, books: 363040 },
  { name: 'Jul', electronics: 1906480, clothing: 1225260, homeDecor: 544560, books: 408420 },
  { name: 'Aug', electronics: 1633680, clothing: 1089120, homeDecor: 680700, books: 499180 },
  { name: 'Sep', electronics: 2178760, clothing: 1406780, homeDecor: 589940, books: 544560 },
  { name: 'Oct', electronics: 2451040, clothing: 1543000, homeDecor: 817000, books: 635320 },
  { name: 'Nov', electronics: 2087000, clothing: 1270640, homeDecor: 726080, books: 589940 },
  { name: 'Dec', electronics: 2723320, clothing: 1815200, homeDecor: 908000, books: 726080 },
];

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  interval: string;
  data: number[];
  chartColors: any;
}

const StatCard = ({ title, value, change, positive, interval, data, chartColors }: StatCardProps) => {
  const sparklineData = data.map((v, i) => ({ value: v, index: i }));
  const color = positive ? '#22C55E' : '#EF4444';

  return (
    <Paper
      sx={{
        p: 2.5,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2,
      }}
    >
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
          {value}
        </Typography>
        <Chip
          label={change}
          size="small"
          sx={{
            bgcolor: positive ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            color: color,
            fontWeight: 600,
            fontSize: '0.75rem',
            height: 24,
          }}
        />
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
        {interval}
      </Typography>
      <Box sx={{ height: 80, mt: 'auto' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sparklineData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};

const Dashboard = () => {
  const theme = useTheme();
  const { chartColors, isDark } = useThemeMode();
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalTransactions: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [customersRes, transactionsRes] = await Promise.all([
          api.get('/customers'),
          api.get('/transactions'),
        ]);

        const customers = customersRes.data?.data || customersRes.data || [];
        const transactions = transactionsRes.data?.data || transactionsRes.data || [];

        const totalRev = transactions.reduce((sum: number, t: any) => sum + (t.amount || 0), 0);

        setStats({
          totalCustomers: customers.length || 69749,
          totalTransactions: transactions.length || 8500,
          totalRevenue: totalRev || 258666000,
        });
      } catch {
        // Fallback to sample data based on retail dataset
        setStats({
          totalCustomers: 69749,
          totalTransactions: 8500,
          totalRevenue: 258666000,
        });
      }
    };

    fetchStats();
  }, []);

  const formatNumber = (num: number) => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
    return num.toString();
  };

  return (
    <Layout>
      <Box sx={{ pb: 4 }}>
        {/* Stats Cards Row */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
            gap: 2.5,
            mb: 3,
          }}
        >
          <StatCard
            title="Customers"
            value={formatNumber(stats.totalCustomers)}
            change="+25%"
            positive={true}
            interval="Last 30 days"
            data={[42000, 51000, 47000, 58000, 53000, 62000, 57000, 68000, 64000, 69749]}
            chartColors={chartColors}
          />
          <StatCard
            title="Transactions"
            value={formatNumber(stats.totalTransactions)}
            change="-12%"
            positive={false}
            interval="Last 30 days"
            data={[9500, 8900, 9200, 8600, 8800, 8400, 8700, 8300, 8600, 8500]}
            chartColors={chartColors}
          />
          <StatCard
            title="Revenue"
            value={formatNumber(stats.totalRevenue)}
            change="+32%"
            positive={true}
            interval="Last 30 days"
            data={[156000000, 182000000, 168000000, 205000000, 189000000, 224000000, 198000000, 241000000, 218000000, 258666000]}
            chartColors={chartColors}
          />
        </Box>

        {/* Charts Row */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: 2.5,
          }}
        >
          {/* Sales Trend Chart */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Sales Trend
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                    ₹6.5Cr
                  </Typography>
                  <Chip
                    label="+42%"
                    size="small"
                    sx={{
                      bgcolor: 'rgba(34, 197, 94, 0.15)',
                      color: '#22C55E',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      height: 24,
                    }}
                  />
                </Box>
              </Box>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
              Monthly revenue for the last 10 months
            </Typography>

            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesTrendData}>
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={isDark ? 0.4 : 0.3} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid.stroke} strokeOpacity={0.3} />
                  <XAxis
                    dataKey="name"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 12 }}
                    axisLine={{ stroke: theme.palette.divider }}
                  />
                  <YAxis
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 12 }}
                    axisLine={{ stroke: theme.palette.divider }}
                    tickFormatter={(value) => `${(value / 100000).toFixed(0)}L`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                    formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
                  />
                  <Area
                    type="monotone"
                    dataKey="previous"
                    stroke={chartColors.axis.stroke}
                    strokeWidth={2}
                    fill="transparent"
                    dot={false}
                    name="Previous Year"
                  />
                  <Area
                    type="monotone"
                    dataKey="current"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fill="url(#salesGradient)"
                    dot={false}
                    name="Current Year"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Sales by Category Chart */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Sales by Category
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: chartColors.text.primary }}>
                    ₹4.6Cr
                  </Typography>
                  <Chip
                    label="+28%"
                    size="small"
                    sx={{
                      bgcolor: 'rgba(34, 197, 94, 0.15)',
                      color: '#22C55E',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      height: 24,
                    }}
                  />
                </Box>
              </Box>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
              Product category breakdown for the last 12 months
            </Typography>

            <Box sx={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid.stroke} strokeOpacity={0.3} />
                  <XAxis
                    dataKey="name"
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 12 }}
                    axisLine={{ stroke: theme.palette.divider }}
                  />
                  <YAxis
                    stroke={chartColors.axis.stroke}
                    tick={{ fill: chartColors.axis.tick, fontSize: 12 }}
                    axisLine={{ stroke: theme.palette.divider }}
                    tickFormatter={(value) => `${(value / 100000).toFixed(0)}L`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltip.background,
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: 8,
                      color: chartColors.tooltip.text,
                    }}
                    formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
                  />
                  <Bar dataKey="electronics" stackId="a" fill="#3B82F6" name="Electronics" />
                  <Bar dataKey="clothing" stackId="a" fill="#60A5FA" name="Clothing" />
                  <Bar dataKey="homeDecor" stackId="a" fill="#93C5FD" name="Home Decor" />
                  <Bar dataKey="books" stackId="a" fill="#BFDBFE" radius={[4, 4, 0, 0]} name="Books" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Box>
      </Box>
    </Layout>
  );
};

export default Dashboard;
