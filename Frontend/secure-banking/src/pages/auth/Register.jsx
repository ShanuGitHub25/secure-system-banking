import { Link } from "react-router-dom";
import RegisterForm from "../../components/forms/RegisterForm";

const Register = () => {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Secure Banking System</h1>

        <RegisterForm />

        <p>
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;