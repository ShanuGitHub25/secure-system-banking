import { useNavigate } from "react-router-dom";
import { clearStorage } from "../../utils/storage";

//import "../../styles/navbar.css";

const Navbar = () => {

  const navigate = useNavigate();

  const logout = () => {

    clearStorage();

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