import { Link } from "react-router-dom";

import LoginForm from "../../components/forms/Loginform";

const Login = () => {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>
          Secure Banking System
        </h1>

        <LoginForm />

        <p>
          Don't have an account?{" "}
          <Link to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;