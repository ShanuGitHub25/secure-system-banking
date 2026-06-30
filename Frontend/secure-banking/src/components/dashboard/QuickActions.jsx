import { Link } from "react-router-dom";

const QuickActions = () => {
  return (

    <div className="quick-actions">

      <Link to="/deposit">
        Deposit
      </Link>

      <Link to="/withdraw">
        Withdraw
      </Link>

      <Link to="/transfer">
        Transfer
      </Link>

      <Link to="/history">
        History
      </Link>

    </div>

  );
};

export default QuickActions;