import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/auth/Login';
import CustomerDashboard from './components/customer/CustomerDashboard';
import FundTransfer from './components/customer/FundTransfer';
import LoanRequest from './components/customer/LoanRequest';
import BankerDashboard from './components/banker/BankerDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import { Toaster } from 'sonner@2.0.3';

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: string[] }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user?.role || '')) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to={`/${user?.role}`} replace /> : <Login />} />
      
      {/* Customer Routes */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/transfer"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <FundTransfer />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/loans"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <LoanRequest />
          </ProtectedRoute>
        }
      />

      {/* Banker Routes */}
      <Route
        path="/banker"
        element={
          <ProtectedRoute allowedRoles={['banker']}>
            <BankerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route path="/unauthorized" element={<div className="flex items-center justify-center min-h-screen">Unauthorized Access</div>} />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  );
}
