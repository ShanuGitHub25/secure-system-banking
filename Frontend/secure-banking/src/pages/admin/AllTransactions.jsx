import { useEffect, useState } from "react";
import adminService from "../../services/adminService";
import "../../styles/admin.css";

const AllTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterType, setFilterType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    loadTransactions(1);
  }, []);

  useEffect(() => {
    loadTransactions(1, filterType, filterStatus);
  }, [filterType, filterStatus]);

  const loadTransactions = async (
    page,
    type = "",
    status = ""
  ) => {
    try {
      setLoading(true);
      setError("");

      const response =
        await adminService.getAllTransactions(
          page,
          10,
          type,
          status
        );

      if (response.success) {
        setTransactions(
          response.transactions || []
        );
        setCurrentPage(response.currentPage || 1);
        setTotalPages(response.totalPages || 1);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load transactions"
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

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
      case "reversed":
        return "secondary";
      default:
        return "secondary";
    }
  };

  if (loading && transactions.length === 0) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Loading transactions...</p>
      </div>
    );
  }

  return (
    <div className="admin-users-container">
      <div className="admin-users-header">
        <h1>📊 Transaction Monitoring</h1>
        <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
          Total Transactions: <strong>{transactions.length}</strong>
        </div>
      </div>

      {error && (
        <div className="validation-message error">
          {error}
        </div>
      )}

      <div className="admin-filters">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="deposit">💰 Deposit</option>
          <option value="withdraw">💸 Withdraw</option>
          <option value="transfer">🔄 Transfer</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="success">✅ Success</option>
          <option value="pending">⏳ Pending</option>
          <option value="failed">❌ Failed</option>
          <option value="reversed">↩️ Reversed</option>
        </select>
      </div>

      {transactions.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-secondary)" }}>
          <p>No transactions found</p>
        </div>
      ) : (
        <>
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
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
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
                      <small>
                        {transaction.sender?.name || "System"}
                        <br />
                        <code style={{ fontSize: "10px", color: "var(--text-secondary)" }}>
                          {transaction.sender?.accountNumber}
                        </code>
                      </small>
                    </td>
                    <td>
                      <small>
                        {transaction.receiver?.name || "System"}
                        <br />
                        <code style={{ fontSize: "10px", color: "var(--text-secondary)" }}>
                          {transaction.receiver?.accountNumber}
                        </code>
                      </small>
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
                    <td>
                      <small style={{ color: "var(--text-secondary)" }}>
                        {transaction.description || "—"}
                      </small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "8px",
                marginTop: "24px",
              }}
            >
              <button
                onClick={() => {
                  setCurrentPage(currentPage - 1);
                  loadTransactions(
                    currentPage - 1,
                    filterType,
                    filterStatus
                  );
                }}
                disabled={currentPage === 1}
                style={{
                  padding: "8px 12px",
                  border: "1px solid var(--border-color)",
                  borderRadius: "4px",
                  backgroundColor: currentPage === 1 ? "var(--bg-light)" : "white",
                  cursor: currentPage === 1 ? "not-allowed" : "pointer",
                  opacity: currentPage === 1 ? 0.5 : 1,
                }}
              >
                ← Previous
              </button>
              <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => {
                      setCurrentPage(i + 1);
                      loadTransactions(
                        i + 1,
                        filterType,
                        filterStatus
                      );
                    }}
                    style={{
                      padding: "6px 12px",
                      border: "1px solid var(--border-color)",
                      borderRadius: "4px",
                      backgroundColor:
                        currentPage === i + 1
                          ? "var(--primary-main)"
                          : "white",
                      color:
                        currentPage === i + 1
                          ? "white"
                          : "var(--text-primary)",
                      cursor: "pointer",
                      fontWeight:
                        currentPage === i + 1 ? "600" : "400",
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  setCurrentPage(currentPage + 1);
                  loadTransactions(
                    currentPage + 1,
                    filterType,
                    filterStatus
                  );
                }}
                disabled={currentPage === totalPages}
                style={{
                  padding: "8px 12px",
                  border: "1px solid var(--border-color)",
                  borderRadius: "4px",
                  backgroundColor: currentPage === totalPages ? "var(--bg-light)" : "white",
                  cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                  opacity: currentPage === totalPages ? 0.5 : 1,
                }}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AllTransactions;