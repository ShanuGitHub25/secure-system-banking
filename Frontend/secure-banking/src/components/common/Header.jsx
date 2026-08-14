import "./Header.css";

const Header = ({ isAuthenticated = false, userName = null, onLogout = null, onMenuToggle = null }) => {
  return (
    <header className="janta-header">
      <div className="header-container">
        {onMenuToggle && (
          <button
            className="header-menu-btn"
            onClick={onMenuToggle}
            aria-label="Toggle menu"
            title="Open menu"
          >
            ☰
          </button>
        )}

        <div className="header-logo">
          <div className="logo-icon">J</div>
          <div className="logo-text">
            <h1 className="logo-brand">JANTA BANK</h1>
            <p className="logo-tagline">Banking Made Simple</p>
          </div>
        </div>

        <nav className="header-nav">
          {isAuthenticated ? (
            <div className="header-user">
              {userName && (
                <span className="user-greeting">
                  Welcome, <strong>{userName}</strong>
                </span>
              )}
              {onLogout && (
                <button className="btn-logout" onClick={onLogout}>
                  Logout
                </button>
              )}
            </div>
          ) : (
            <div className="header-nav-links">
              <a href="#about" className="nav-link">
                About
              </a>
              <a href="#security" className="nav-link">
                Security
              </a>
              <a href="#help" className="nav-link">
                Help
              </a>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
