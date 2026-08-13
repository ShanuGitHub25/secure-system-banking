import { useEffect, useState } from "react";
import transactionService from "../../services/transactionService";
import "../../styles/dashboard.css";

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");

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

  const getTransactionTypeColor = (type) => {
    switch (type) {
      case "deposit":
        return "success";
      case "withdraw":
        return "danger";
      case "transfer":
        return "info";
      default:
        return "secondary";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "success":
        return "badge bg-success";
      case "pending":
        return "badge bg-warning";
      case "failed":
        return "badge bg-danger";
      case "reversed":
        return "badge bg-secondary";
      default:
        return "badge bg-secondary";
    }
  };

  if (loading && transactions.length === 0) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <p>Loading transactions...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">

      <div className="card">

        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Transaction History</h3>
        </div>

        <div className="card-body">

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {transactions.length === 0 ? (
            <p className="text-center text-muted py-4">
              No transactions found.
            </p>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Date & Time</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Sender / Receiver</th>
                      <th>Status</th>
                      <th>Reference</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction._id}>
                        <td>
                          <small>
                            {new Date(
                              transaction.createdAt
                            ).toLocaleString()}
                          </small>
                        </td>
                        <td>
                          <span
                            className={`badge bg-${getTransactionTypeColor(
                              transaction.transactionType
                            )}`}
                          >
                            {transaction.transactionType.toUpperCase()}
                          </span>
                        </td>
                        <td className="fw-bold">
                          ₹ {transaction.amount.toLocaleString()}
                        </td>
                        <td>
                          <small>
                            {transaction.transactionType ===
                            "deposit" ? (
                              <>
                                <strong>To:</strong>{" "}
                                {transaction.receiver?.name ||
                                  "System"}
                              </>
                            ) : transaction.transactionType ===
                              "withdraw" ? (
                              <>
                                <strong>From:</strong>{" "}
                                {transaction.sender?.name ||
                                  "System"}
                              </>
                            ) : (
                              <>
                                <strong>
                                  {transaction.receiver
                                    ?.name}
                                </strong>
                                <br />
                                <small>
                                  ({
                                    transaction.receiver
                                      ?.accountNumber
                                  })
                                </small>
                              </>
                            )}
                          </small>
                        </td>
                        <td>
                          <small
                            className={getStatusBadge(
                              transaction.status
                            )}
                          >
                            {transaction.status.toUpperCase()}
                          </small>
                        </td>
                        <td>
                          <small className="text-muted">
                            {transaction.referenceNumber}
                          </small>
                        </td>
                        <td>
                          <small>
                            {transaction.description ||
                              "-"}
                          </small>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <nav
                  aria-label="Page navigation"
                  className="mt-4"
                >
                  <ul className="pagination justify-content-center">
                    <li
                      className={
                        currentPage === 1
                          ? "page-item disabled"
                          : "page-item"
                      }
                    >
                      <button
                        className="page-link"
                        onClick={() =>
                          setCurrentPage(currentPage - 1)
                        }
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>
                    </li>

                    {Array.from(
                      { length: totalPages },
                      (_, i) => (
                        <li
                          key={i + 1}
                          className={
                            currentPage === i + 1
                              ? "page-item active"
                              : "page-item"
                          }
                        >
                          <button
                            className="page-link"
                            onClick={() =>
                              setCurrentPage(i + 1)
                            }
                          >
                            {i + 1}
                          </button>
                        </li>
                      )
                    )}

                    <li
                      className={
                        currentPage === totalPages
                          ? "page-item disabled"
                          : "page-item"
                      }
                    >
                      <button
                        className="page-link"
                        onClick={() =>
                          setCurrentPage(currentPage + 1)
                        }
                        disabled={
                          currentPage === totalPages
                        }
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          )}

        </div>

      </div>

    </div>
  );
};

export default TransactionHistory;