import { useEffect, useState } from "react";
import adminService from "../../services/adminService";
import "../../styles/admin.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTransactions: 0,
    recentTransactions: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const usersResponse = await adminService.getAllUsers(1, 1);
      const totalUsers = usersResponse.totalUsers || 0;

      const transactionsResponse =
        await adminService.getAllTransactions(1, 10);
      const totalTransactions =
        transactionsResponse.totalTransactions || 0;
      const recentTransactions =
        transactionsResponse.transactions || [];

      setStats({
        totalUsers,
        totalTransactions,
        recentTransactions,
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load admin dashboard"
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  const getTransactionIcon = (type) => {
    switch (type) {
      case "deposit":
        return "💰";
      case "withdraw":
        return "💸";
      case "transfer":
        return "🔄";
      default:
        return "📊";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "success":
        return "success";
      case "pending":
        return "warning";
      case "failed":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <div className="admin-dashboard-container">
      <div className="admin-dashboard-header">
        <h1>🏦 JANTA BANK ADMINISTRATION</h1>
        <p>System Operations & Monitoring</p>
      </div>

      {error && (
        <div className="validation-message error">
          {error}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <p className="stat-label">Total Users</p>
            <h2 className="stat-value">
              {stats.totalUsers.toLocaleString()}
            </h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <p className="stat-label">Total Transactions</p>
            <h2 className="stat-value">
              {stats.totalTransactions.toLocaleString()}
            </h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <p className="stat-label">System Status</p>
            <p style={{ fontSize: "20px", fontWeight: "600", color: "var(--success)", margin: "0" }}>
              Active
            </p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Recent Transactions</h2>
          <p>Latest 10 transactions across the system</p>
        </div>

        {stats.recentTransactions.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-muted)" }}>
            <p>No transactions found</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Reference</th>
                  <th>Sender</th>
                  <th>Receiver</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date & Time</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentTransactions.map((transaction) => (
                  <tr key={transaction._id}>
                    <td>
                      <span className="transaction-type-badge">
                        {getTransactionIcon(transaction.transactionType)}{" "}
                        {transaction.transactionType.charAt(0).toUpperCase() +
                          transaction.transactionType.slice(1)}
                      </span>
                    </td>
                    <td>
                      <code style={{ fontSize: "11px" }}>
                        {transaction.referenceNumber}
                      </code>
                    </td>
                    <td>
                      <small>{transaction.sender?.name || "System"}</small>
                    </td>
                    <td>
                      <small>{transaction.receiver?.name || "System"}</small>
                    </td>
                    <td>
                      <strong>
                        ₹ {transaction.amount.toLocaleString()}
                      </strong>
                    </td>
                    <td>
                      <span
                        className={`admin-status-badge ${getStatusColor(
                          transaction.status
                        )}`}
                      >
                        {transaction.status.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <small>
                        {new Date(
                          transaction.createdAt
                        ).toLocaleDateString("en-IN", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;