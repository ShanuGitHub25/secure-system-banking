import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import adminService from "../../services/adminService";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [freezingUserId, setFreezingUserId] = useState(
    null
  );

  useEffect(() => {
    loadUsers(1);
  }, []);

  useEffect(() => {
    if (search) {
      loadUsers(1, search);
    }
  }, [search]);

  const loadUsers = async (page, searchQuery = "") => {
    try {
      setLoading(true);
      setError("");

      const response = await adminService.getAllUsers(
        page,
        10,
        searchQuery
      );

      if (response.success) {
        setUsers(response.users || []);
        setCurrentPage(response.currentPage || 1);
        setTotalPages(response.totalPages || 1);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load users"
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFreeze = async (userId, isFrozen) => {
    try {
      setFreezingUserId(userId);

      if (isFrozen) {
        const response =
          await adminService.unfreezeUser(userId);
        if (response.success) {
          toast.success("User unfrozen successfully");
          loadUsers(currentPage, search);
        }
      } else {
        const response = await adminService.freezeUser(
          userId
        );
        if (response.success) {
          toast.success("User frozen successfully");
          loadUsers(currentPage, search);
        }
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Action failed"
      );
    } finally {
      setFreezingUserId(null);
    }
  };

  if (loading && users.length === 0) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">

      <div className="card">

        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">User Management</h5>
        </div>

        <div className="card-body">

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          {/* Search Bar */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search by name, email, or account number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Users Table */}
          {users.length === 0 ? (
            <p className="text-muted text-center py-4">
              No users found.
            </p>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Account Number</th>
                      <th>Balance</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td>
                          <strong>{user.name}</strong>
                        </td>
                        <td>
                          <small>{user.email}</small>
                        </td>
                        <td>
                          <small className="text-muted">
                            {user.accountNumber}
                          </small>
                        </td>
                        <td>
                          <strong>
                            ₹ {user.balance?.toLocaleString()}
                          </strong>
                        </td>
                        <td>
                          <span
                            className={`badge bg-${
                              user.role === "admin"
                                ? "warning"
                                : "secondary"
                            }`}
                          >
                            {user.role?.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge bg-${
                              user.isFrozen
                                ? "danger"
                                : "success"
                            }`}
                          >
                            {user.isFrozen
                              ? "FROZEN"
                              : "ACTIVE"}
                          </span>
                        </td>
                        <td>
                          {user.role !== "admin" && (
                            <button
                              className={`btn btn-sm btn-${
                                user.isFrozen
                                  ? "info"
                                  : "warning"
                              }`}
                              onClick={() =>
                                handleFreeze(
                                  user._id,
                                  user.isFrozen
                                )
                              }
                              disabled={
                                freezingUserId ===
                                user._id
                              }
                            >
                              {freezingUserId ===
                              user._id ? (
                                "..."
                              ) : user.isFrozen ? (
                                "Unfreeze"
                              ) : (
                                "Freeze"
                              )}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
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
                          loadUsers(currentPage - 1, search);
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
                              loadUsers(i + 1, search);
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
                          loadUsers(currentPage + 1, search);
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

export default Users;