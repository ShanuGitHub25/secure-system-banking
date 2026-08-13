import { Link } from "react-router-dom";

//import "../../styles/sidebar.css";

const Sidebar = () => {

  return (

    <aside className="sidebar">

      <h2>Bank</h2>

      <Link to="/dashboard">
        Dashboard
      </Link>

      <Link to="/profile">
        Profile
      </Link>

      <Link to="/deposit">
        Deposit
      </Link>

      <Link to="/withdraw">
        Withdraw
      </Link>

      <Link to="/transfer">
        Transfer
      </Link>

      <Link to="/transactions">
        History
      </Link>

    </aside>

  );
};

export default Sidebar;