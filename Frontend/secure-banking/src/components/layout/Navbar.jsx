import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

//import "../../styles/navbar.css";

const Navbar = () => {

  const navigate = useNavigate();
  const { logout: logoutUser } = useAuth();

  const logout = () => {
    logoutUser();
    navigate("/login");
  };

  return (

    <nav className="navbar">

      <h2>🏦 Secure Banking</h2>

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>

    </nav>

  );
};

export default Navbar;