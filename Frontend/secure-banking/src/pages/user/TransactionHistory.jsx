import { useEffect, useState } from "react";
import transactionService from "../../services/transactionService";
import "../../styles/history.css";

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    loadTransactions(currentPage);
  }, [currentPage]);

  const loadTransactions = async (page) => {
    try {
      setLoading(true);
      setError("");

      const response = await transactionService.getHistory();

      if (response.success) {
        setTransactions(response.transactions || []);
        setTotalPages(response.totalPages || 1);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load transaction history"
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "success":
        return "success";
      case "pending":
        return "pending";
      case "failed":
        return "failed";
      case "reversed":
        return "reversed";
      default:
        return "pending";
    }
  };

  const getTypeClass = (type) => {
    return type.toLowerCase();
  };

  const getTransactionIcon = (type) => {
    const icons = {
      deposit: "➕",
      withdraw: "➖",
      transfer: "🔄",
    };
    return icons[type] || "💳";
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (filterType && tx.transactionType !== filterType) return false;
    if (filterStatus && tx.status !== filterStatus) return false;
    return true;
  });

  if (loading && transactions.length === 0) {
    return (
      <div className="transaction-history-container" style={{ padding: "2rem" }}>
        <div className="history-loading">
          <div className="history-loader"></div>
          <p>Loading transaction history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-history-container">
      <div className="history-header">
        <h1>Transaction History</h1>
      </div>

      <div className="history-filters">
        <div className="filter-group">
          <label htmlFor="filterType">Type</label>
          <select
            id="filterType"
            value={filterType}
            onChange={(e) => {
              setFilterType(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Transactions</option>
            <option value="deposit">Deposits</option>
            <option value="withdraw">Withdrawals</option>
            <option value="transfer">Transfers</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filterStatus">Status</label>
          <select
            id="filterStatus"
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Status</option>
            <option value="success">Success</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="reversed">Reversed</option>
          </select>
        </div>
      </div>

      <div className="history-content">
        {error && (
          <div className="validation-message error">
            {error}
          </div>
        )}

        {filteredTransactions.length === 0 ? (
          <div className="empty-history">
            <div className="empty-icon">📭</div>
            <p className="empty-message">No transactions found</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div style={{ overflowX: "auto" }}>
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Description</th>
                    <th>Party</th>
                    <th>Reference</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((transaction) => (
                    <tr key={transaction._id}>
                      <td>
                        {new Date(transaction.createdAt).toLocaleString("en-IN")}
                      </td>
                      <td>
                        <span className={`type-badge ${getTypeClass(transaction.transactionType)}`}>
                          {getTransactionIcon(transaction.transactionType)}{" "}
                          {transaction.transactionType.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <span className={`amount-display ${transaction.transactionType === "deposit" ? "credit" : "debit"}`}>
                          {transaction.transactionType === "deposit" ? "+" : "-"}₹{transaction.amount.toLocaleString()}
                        </span>
                      </td>
                      <td>
                        {transaction.description || "-"}
                      </td>
                      <td>
                        {transaction.transactionType === "deposit"
                          ? `To: ${transaction.receiver?.name || "System"}`
                          : transaction.transactionType === "withdraw"
                          ? `From: ${transaction.sender?.name || "System"}`
                          : `${transaction.receiver?.name || "Unknown"}`}
                      </td>
                      <td>
                        <small>{transaction.referenceNumber || "-"}</small>
                      </td>
                      <td>
                        <span className={`status-badge ${getStatusClass(transaction.status)}`}>
                          {transaction.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            {filteredTransactions.map((transaction) => (
              <div key={transaction._id} className="transaction-mobile-card">
                <div className="transaction-mobile-card-row">
                  <span className="transaction-mobile-card-label">Type & Amount</span>
                  <div>
                    <span className={`type-badge ${getTypeClass(transaction.transactionType)}`}>
                      {transaction.transactionType.toUpperCase()}
                    </span>
                    <div className={`amount-display ${transaction.transactionType === "deposit" ? "credit" : "debit"}`}>
                      {transaction.transactionType === "deposit" ? "+" : "-"}₹{transaction.amount.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="transaction-mobile-card-row">
                  <span className="transaction-mobile-card-label">Date</span>
                  <span className="transaction-mobile-card-value">
                    {new Date(transaction.createdAt).toLocaleDateString("en-IN")}
                  </span>
                </div>
                <div className="transaction-mobile-card-row">
                  <span className="transaction-mobile-card-label">Description</span>
                  <span className="transaction-mobile-card-value">
                    {transaction.description || "-"}
                  </span>
                </div>
                <div className="transaction-mobile-card-row">
                  <span className="transaction-mobile-card-label">Reference</span>
                  <span className="transaction-mobile-card-value">
                    {transaction.referenceNumber || "-"}
                  </span>
                </div>
                <div className="transaction-mobile-card-row">
                  <span className="transaction-mobile-card-label">Status</span>
                  <span className={`status-badge ${getStatusClass(transaction.status)}`}>
                    {transaction.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="history-pagination">
                <button
                  className="pagination-btn"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  ← Previous
                </button>

                <div className="pagination-info">
                  Page {currentPage} of {totalPages}
                </div>

                <button
                  className="pagination-btn"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;