import { Link } from "react-router-dom";
import Header from "../../components/common/Header";
import RegisterForm from "../../components/forms/RegisterForm";
import "./Auth.css";

const Register = () => {
  return (
    <div className="auth-page">
      <Header />

      <div className="auth-container">
        <div className="auth-hero">
          <div className="hero-content">
            <h1>Join JANTA BANK Today</h1>
            <p>Get access to secure banking in just minutes</p>
            <ul className="hero-features">
              <li>✓ Easy Account Opening</li>
              <li>✓ Instant Verification</li>
              <li>✓ Start Banking Immediately</li>
              <li>✓ Complete Banking Services</li>
            </ul>
          </div>
          <div className="hero-visual">
            <div className="visual-card">
              <div className="card-chip"></div>
              <div className="card-number">•••• •••• •••• 2024</div>
              <div className="card-holder">YOUR NEW ACCOUNT</div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="form-wrapper">
            <div className="form-header">
              <h2>Create Your JANTA Account</h2>
              <p>Set up your secure banking account now</p>
            </div>

            <RegisterForm />

            <div className="auth-footer">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="auth-link">
                  Sign in here
                </Link>
              </p>
              <div className="security-badge">
                🔒 Your information is protected with military-grade encryption
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;