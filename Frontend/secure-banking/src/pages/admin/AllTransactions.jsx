import { useEffect, useState } from "react";
import adminService from "../../services/adminService";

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
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <p>Loading transactions...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">

      <div className="card">

        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">All Transactions</h5>
        </div>

        <div className="card-body">

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          {/* Filters */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">
                Filter by Type
              </label>
              <select
                className="form-select"
                value={filterType}
                onChange={(e) =>
                  setFilterType(e.target.value)
                }
              >
                <option value="">All Types</option>
                <option value="deposit">Deposit</option>
                <option value="withdraw">
                  Withdraw
                </option>
                <option value="transfer">Transfer</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">
                Filter by Status
              </label>
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) =>
                  setFilterStatus(e.target.value)
                }
              >
                <option value="">All Status</option>
                <option value="success">Success</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
                <option value="reversed">Reversed</option>
              </select>
            </div>
          </div>

          {/* Transactions Table */}
          {transactions.length === 0 ? (
            <p className="text-muted text-center py-4">
              No transactions found.
            </p>
          ) : (
            <>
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
                      <th>Date & Time</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map(
                      (transaction) => (
                        <tr key={transaction._id}>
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
                              className={`badge bg-${getTransactionTypeColor(
                                transaction.transactionType
                              )}`}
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
                              <br />
                              <span className="text-muted">
                                (
                                {
                                  transaction.sender
                                    ?.accountNumber
                                }
                                )
                              </span>
                            </small>
                          </td>
                          <td>
                            <small>
                              {transaction.receiver
                                ?.name || "System"}
                              <br />
                              <span className="text-muted">
                                (
                                {
                                  transaction.receiver
                                    ?.accountNumber
                                }
                                )
                              </span>
                            </small>
                          </td>
                          <td>
                            <span
                              className={`badge bg-${getStatusColor(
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
                              ).toLocaleString()}
                            </small>
                          </td>
                          <td>
                            <small>
                              {transaction.description ||
                                "-"}
                            </small>
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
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
                        onClick={() => {
                          setCurrentPage(currentPage - 1);
                          loadTransactions(
                            currentPage - 1,
                            filterType,
                            filterStatus
                          );
                        }}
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
                            onClick={() => {
                              setCurrentPage(i + 1);
                              loadTransactions(
                                i + 1,
                                filterType,
                                filterStatus
                              );
                            }}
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
                        onClick={() => {
                          setCurrentPage(currentPage + 1);
                          loadTransactions(
                            currentPage + 1,
                            filterType,
                            filterStatus
                          );
                        }}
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

export default AllTransactions;