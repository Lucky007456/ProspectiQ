import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import CssBaseline from '@mui/material/CssBaseline';
import { useAuthStore } from './stores/authStore';
import { useClientAuthStore } from './stores/clientAuthStore';
import { ThemeContextProvider } from './context/ThemeContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import WalkIns from './pages/WalkIns';
import Feedback from './pages/Feedback';
import Disputes from './pages/Disputes';
import Transactions from './pages/Transactions';
import Forecast from './pages/Forecast';
import Churn from './pages/Churn';
import Sentiment from './pages/Sentiment';
import LeadScoring from './pages/LeadScoring';
import Conversion from './pages/Conversion';
import Leads from './pages/Leads';
import Membership from './pages/Membership';
import SalesAnalytics from './pages/SalesAnalytics';
import Settings from './pages/Settings';
// Client Portal imports
import ClientLogin from './pages/client/ClientLogin';
import ClientDashboard from './pages/client/ClientDashboard';
import ClientOrders from './pages/client/ClientOrders';
import ClientMembership from './pages/client/ClientMembership';
import ClientProfile from './pages/client/ClientProfile';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const ProtectedClientRoute = ({ children }: { children: React.ReactNode }) => {
  const isClientAuthenticated = useClientAuthStore((state) => state.isClientAuthenticated);
  return isClientAuthenticated ? <>{children}</> : <Navigate to="/client-login" />;
};

function App() {
  return (
    <ThemeContextProvider>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customers"
              element={
                <ProtectedRoute>
                  <Customers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/walk-ins"
              element={
                <ProtectedRoute>
                  <WalkIns />
                </ProtectedRoute>
              }
            />
            <Route
              path="/feedback"
              element={
                <ProtectedRoute>
                  <Feedback />
                </ProtectedRoute>
              }
            />
            <Route
              path="/disputes"
              element={
                <ProtectedRoute>
                  <Disputes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/transactions"
              element={
                <ProtectedRoute>
                  <Transactions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/forecast"
              element={
                <ProtectedRoute>
                  <Forecast />
                </ProtectedRoute>
              }
            />
            <Route
              path="/churn"
              element={
                <ProtectedRoute>
                  <Churn />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sentiment"
              element={
                <ProtectedRoute>
                  <Sentiment />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lead-scoring"
              element={
                <ProtectedRoute>
                  <LeadScoring />
                </ProtectedRoute>
              }
            />
            <Route
              path="/conversion"
              element={
                <ProtectedRoute>
                  <Conversion />
                </ProtectedRoute>
              }
            />
            <Route
              path="/leads"
              element={
                <ProtectedRoute>
                  <Leads />
                </ProtectedRoute>
              }
            />
            <Route
              path="/membership"
              element={
                <ProtectedRoute>
                  <Membership />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sales-analytics"
              element={
                <ProtectedRoute>
                  <SalesAnalytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
            {/* Client Portal Routes */}
            <Route path="/client-login" element={<ClientLogin />} />
            <Route
              path="/client-portal"
              element={
                <ProtectedClientRoute>
                  <ClientDashboard />
                </ProtectedClientRoute>
              }
            />
            <Route
              path="/client-portal/orders"
              element={
                <ProtectedClientRoute>
                  <ClientOrders />
                </ProtectedClientRoute>
              }
            />
            <Route
              path="/client-portal/membership"
              element={
                <ProtectedClientRoute>
                  <ClientMembership />
                </ProtectedClientRoute>
              }
            />
            <Route
              path="/client-portal/profile"
              element={
                <ProtectedClientRoute>
                  <ClientProfile />
                </ProtectedClientRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeContextProvider>
  );
}

export default App;
