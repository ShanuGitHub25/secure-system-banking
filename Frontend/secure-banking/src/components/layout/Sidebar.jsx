import { Link } from "react-router-dom";
import "./Sidebar.css";
import useAuth from "../../hooks/useAuth";

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  return (
    <>
      {/* Sidebar Overlay */}
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">J</div>
            <h2>JANTA</h2>
          </div>
          <button className="sidebar-close" onClick={onClose}>
            ×
          </button>
        </div>

        <nav className="sidebar-nav">
          {isAdmin ? (
            <>
              <div className="nav-section">
                <h5 className="nav-section-title">ADMINISTRATION</h5>
                <Link to="/admin/dashboard" className="nav-item">
                  📊 Dashboard
                </Link>
                <Link to="/admin/users" className="nav-item">
                  👥 Users
                </Link>
                <Link to="/admin/transactions" className="nav-item">
                  💼 Transactions
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="nav-section">
                <h5 className="nav-section-title">BANKING</h5>
                <Link to="/dashboard" className="nav-item">
                  🏠 Dashboard
                </Link>
                <Link to="/profile" className="nav-item">
                  👤 Profile
                </Link>
              </div>

              <div className="nav-section">
                <h5 className="nav-section-title">TRANSACTIONS</h5>
                <Link to="/deposit" className="nav-item">
                  ➕ Deposit
                </Link>
                <Link to="/withdraw" className="nav-item">
                  ➖ Withdraw
                </Link>
                <Link to="/transfer" className="nav-item">
                  🔄 Transfer
                </Link>
                <Link to="/transactions" className="nav-item">
                  📋 History
                </Link>
              </div>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <small>JANTA BANK • Banking Made Simple</small>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;