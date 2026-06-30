import { Routes, Route, Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

// Layout
import MainLayout from "../layouts/MainLayout";

// Protected Route
import ProtectedRoute from "../components/common/ProtectedRoute";

// Auth Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// User Pages
import Dashboard from "../pages/user/Dashboard";
import Profile from "../pages/user/Profile";
import Deposit from "../pages/user/Deposit";
import Withdraw from "../pages/user/Withdraw";
import Transfer from "../pages/user/Transfer";
import TransactionHistory from "../pages/user/TransactionHistory";
import ChangePassword from "../pages/user/ChangePassword";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import Users from "../pages/admin/Users";
import UserDetails from "../pages/admin/UserDetails";
import AllTransactions from "../pages/admin/AllTransactions";

// Common Pages
import Home from "../pages/common/Home";
import NotFound from "../pages/common/NotFound";
import Unauthorized from "../pages/common/Unauthorized";

const AppRoutes = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Home />
          )
        }
      />

      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/register"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Register />
          )
        }
      />

      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected Routes */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        {/* User */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/transfer" element={<Transfer />} />
        <Route path="/history" element={<TransactionHistory />} />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* Admin */}
        {user?.role === "admin" && (
          <>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/users/:id" element={<UserDetails />} />
            <Route
              path="/admin/transactions"
              element={<AllTransactions />}
            />
          </>
        )}
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;