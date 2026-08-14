import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import adminService from "../../services/adminService";
import "../../styles/admin.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [freezingUserId, setFreezingUserId] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null);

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

  const handleFreezeClick = (user) => {
    setConfirmDialog({
      user,
      action: user.isFrozen ? "unfreeze" : "freeze",
    });
  };

  const handleConfirmFreeze = async () => {
    if (!confirmDialog) return;

    const { user, action } = confirmDialog;

    try {
      setFreezingUserId(user._id);

      if (action === "unfreeze") {
        const response = await adminService.unfreezeUser(user._id);
        if (response.success) {
          toast.success("✓ User unfrozen successfully");
          loadUsers(currentPage, search);
        }
      } else {
        const response = await adminService.freezeUser(user._id);
        if (response.success) {
          toast.success("✓ User frozen successfully");
          loadUsers(currentPage, search);
        }
      }
      setConfirmDialog(null);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Action failed"
      );
    } finally {
      setFreezingUserId(null);
    }
  };

  if (loading && users.length === 0) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0].toUpperCase())
      .join("");
  };

  return (
    <div className="admin-users-container">
      <div className="admin-users-header">
        <h1>👥 User Management</h1>
        <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
          Total Users: <strong>{users.length}</strong>
        </div>
      </div>

      {error && (
        <div className="validation-message error">
          {error}
        </div>
      )}

      <div className="admin-filters">
        <input
          type="text"
          placeholder="Search by name, email, or account number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Desktop Table View */}
      {users.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-secondary)" }}>
          <p>No users found</p>
        </div>
      ) : (
        <>
          <div className="admin-users-table">
            {users.map((user) => (
              <div key={user._id} className="admin-user-row">
                <div className="admin-user-avatar">
                  {getInitials(user.name)}
                </div>
                <div className="admin-user-info">
                  <p className="admin-user-name">{user.name}</p>
                  <p className="admin-user-email">{user.email}</p>
                </div>
                <div style={{ minWidth: "150px", textAlign: "center" }}>
                  <small style={{ color: "var(--text-secondary)" }}>Account</small>
                  <br />
                  <code style={{ fontSize: "12px" }}>{user.accountNumber}</code>
                </div>
                <div style={{ minWidth: "120px", textAlign: "center" }}>
                  <small style={{ color: "var(--text-secondary)" }}>Balance</small>
                  <br />
                  <strong>₹ {user.balance?.toLocaleString()}</strong>
                </div>
                <div style={{ minWidth: "100px", textAlign: "center" }}>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "4px 12px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: "600",
                      backgroundColor:
                        user.role === "admin"
                          ? "rgba(245, 158, 11, 0.1)"
                          : "rgba(107, 114, 128, 0.1)",
                      color:
                        user.role === "admin"
                          ? "var(--warning)"
                          : "var(--text-secondary)",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {user.role?.toUpperCase()}
                  </span>
                </div>
                <div style={{ minWidth: "100px", textAlign: "center" }}>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "4px 12px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: "600",
                      backgroundColor: user.isFrozen
                        ? "rgba(239, 68, 68, 0.1)"
                        : "rgba(16, 185, 129, 0.1)",
                      color: user.isFrozen
                        ? "var(--danger)"
                        : "var(--success)",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {user.isFrozen ? "FROZEN" : "ACTIVE"}
                  </span>
                </div>
                <div className="admin-user-actions">
                  {user.role !== "admin" && (
                    <button
                      className={user.isFrozen ? "btn-unfreeze" : "btn-freeze"}
                      onClick={() => handleFreezeClick(user)}
                      disabled={freezingUserId === user._id}
                    >
                      {freezingUserId === user._id
                        ? "..."
                        : user.isFrozen
                        ? "🔓 Unfreeze"
                        : "🔒 Freeze"}
                    </button>
                  )}
                </div>
              </div>
            ))}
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
                  loadUsers(currentPage - 1, search);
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
                      loadUsers(i + 1, search);
                    }}
                    style={{
                      padding: "6px 12px",
                      border: "1px solid var(--border-color)",
                      borderRadius: "4px",
                      backgroundColor:
                        currentPage === i + 1
                          ? "var(--primary-main)"
                          : "white",
                      color: currentPage === i + 1 ? "white" : "var(--text-primary)",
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
                  loadUsers(currentPage + 1, search);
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

      {/* Confirmation Dialog */}
      {confirmDialog && (
        <div className="admin-confirmation-overlay" onClick={() => setConfirmDialog(null)}>
          <div className="admin-confirmation-dialog" onClick={(e) => e.stopPropagation()}>
            <h3>
              {confirmDialog.action === "freeze" ? "🔒 Freeze User?" : "🔓 Unfreeze User?"}
            </h3>
            <p>
              {confirmDialog.action === "freeze"
                ? `Are you sure you want to freeze ${confirmDialog.user.name}? They will not be able to access their account.`
                : `Are you sure you want to unfreeze ${confirmDialog.user.name}? They will regain access to their account.`}
            </p>
            <div className="admin-confirmation-actions">
              <button
                className="btn-cancel"
                onClick={() => setConfirmDialog(null)}
              >
                Cancel
              </button>
              <button
                className="btn-confirm"
                onClick={handleConfirmFreeze}
              >
                {confirmDialog.action === "freeze" ? "Freeze" : "Unfreeze"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;