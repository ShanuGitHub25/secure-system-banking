import { Link } from "react-router-dom";
import Header from "../../components/common/Header";
import LoginForm from "../../components/forms/Loginform";
import "./Auth.css";

const Login = () => {
  return (
    <div className="auth-page">
      <Header />

      <div className="auth-container">
        <div className="auth-hero">
          <div className="hero-content">
            <h1>Banking Made Simple</h1>
            <p>Secure, fast, and reliable digital banking for everyone</p>
            <ul className="hero-features">
              <li>✓ 24/7 Account Access</li>
              <li>✓ Instant Transfers</li>
              <li>✓ Bank-Grade Security</li>
              <li>✓ Zero Hidden Charges</li>
            </ul>
          </div>
          <div className="hero-visual">
            <div className="visual-card">
              <div className="card-chip"></div>
              <div className="card-number">•••• •••• •••• 2024</div>
              <div className="card-holder">JANTA BANK CUSTOMER</div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="form-wrapper">
            <div className="form-header">
              <h2>Sign In to Your Account</h2>
              <p>Access your JANTA BANK account securely</p>
            </div>

            <LoginForm />

            <div className="auth-footer">
              <p>
                Don't have an account yet?{" "}
                <Link to="/register" className="auth-link">
                  Create one now
                </Link>
              </p>
              <div className="security-badge">
                🔒 Your data is encrypted and secure
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;