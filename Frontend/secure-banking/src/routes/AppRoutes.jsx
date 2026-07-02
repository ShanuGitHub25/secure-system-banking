import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Authentication
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// User Pages
import Dashboard from "../pages/user/Dashboard";
import Profile from "../pages/user/Profile";
import Deposit from "../pages/user/Deposit";
import Withdraw from "../pages/user/Withdraw";
import Transfer from "../pages/user/Transfer";
import TransactionHistory from "../pages/user/TransactionHistory";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import Users from "../pages/admin/Users";
import AllTransactions from "../pages/admin/AllTransactions";

// Layout
import Layout from "../components/layout/Layout";

// Protected Route
import ProtectedRoute from "../components/common/ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected User Routes */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/deposit" element={<Deposit />} />

          <Route path="/withdraw" element={<Withdraw />} />

          <Route path="/transfer" element={<Transfer />} />

          <Route
            path="/transactions"
            element={<TransactionHistory />}
          />
        </Route>

        {/* Protected Admin Routes */}

        <Route
          element={
            <ProtectedRoute adminOnly={true}>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/users"
            element={<Users />}
          />

          <Route
            path="/admin/transactions"
            element={<AllTransactions />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;