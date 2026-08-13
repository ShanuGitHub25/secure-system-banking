import { useEffect, useState } from "react";
import adminService from "../../services/adminService";
import "../../styles/dashboard.css";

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

      // Get users count
      const usersResponse = await adminService.getAllUsers(
        1,
        1
      );
      const totalUsers = usersResponse.totalUsers || 0;

      // Get transactions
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
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {/* Statistics Cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5 className="card-title">Total Users</h5>
              <h2 className="card-text">
                {stats.totalUsers.toLocaleString()}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">
                Total Transactions
              </h5>
              <h2 className="card-text">
                {stats.totalTransactions.toLocaleString()}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5 className="card-title">System Status</h5>
              <h2 className="card-text">
                <span className="badge bg-light text-dark">
                  Active
                </span>
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">Recent Transactions</h5>
        </div>

        <div className="card-body">
          {stats.recentTransactions.length === 0 ? (
            <p className="text-muted">
              No transactions found.
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover table-sm">
                <thead className="table-light">
                  <tr>
                    <th>Reference</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Sender</th>
                    <th>Receiver</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentTransactions.map(
                    (transaction) => (
                      <tr
                        key={transaction._id}
                      >
                        <td>
                          <small
                            className="text-muted"
                          >
                            {
                              transaction.referenceNumber
                            }
                          </small>
                        </td>
                        <td>
                          <span
                            className={`badge bg-${
                              transaction.transactionType ===
                              "deposit"
                                ? "success"
                                : transaction.transactionType ===
                                  "withdraw"
                                ? "danger"
                                : "info"
                            }`}
                          >
                            {transaction.transactionType.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <strong>
                            ₹{" "}
                            {transaction.amount.toLocaleString()}
                          </strong>
                        </td>
                        <td>
                          <small>
                            {transaction.sender?.name ||
                              "System"}
                          </small>
                        </td>
                        <td>
                          <small>
                            {transaction.receiver?.name ||
                              "System"}
                          </small>
                        </td>
                        <td>
                          <span
                            className={`badge bg-${
                              transaction.status ===
                              "success"
                                ? "success"
                                : transaction.status ===
                                  "pending"
                                ? "warning"
                                : "danger"
                            }`}
                          >
                            {transaction.status.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <small>
                            {new Date(
                              transaction.createdAt
                            ).toLocaleDateString()}
                          </small>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;