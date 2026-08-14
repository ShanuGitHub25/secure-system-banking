import { Link } from "react-router-dom";
import {
  FiPlus,
  FiMinus,
  FiSend,
  FiClock,
} from "react-icons/fi";

const QuickActions = () => {
  const actions = [
    {
      label: "Deposit",
      description: "Add money to your account",
      Icon: FiPlus,
      color: "deposit",
      to: "/deposit",
    },
    {
      label: "Withdraw",
      description: "Withdraw funds securely",
      Icon: FiMinus,
      color: "withdraw",
      to: "/withdraw",
    },
    {
      label: "Transfer",
      description: "Send money to another account",
      Icon: FiSend,
      color: "transfer",
      to: "/transfer",
    },
    {
      label: "History",
      description: "View your transaction activity",
      Icon: FiClock,
      color: "history",
      to: "/transactions",
    },
  ];

  return (
    <section className="quick-actions-section" aria-label="Quick actions">
      <div className="quick-actions-header">
        <div>
          <h3 className="quick-actions-title">Quick Actions</h3>
        </div>
        <p className="quick-actions-subtitle">Manage your everyday banking</p>
      </div>

      <div className="quick-actions">
        {actions.map((action) => {
          const Icon = action.Icon;

          return (
            <Link
              key={action.to}
              to={action.to}
              className={`action-btn action-${action.color}`}
              aria-label={action.label}
            >
              <div className="action-icon-wrap">
                <Icon className="action-icon" aria-hidden="true" />
              </div>
              <div className="action-copy">
                <span className="action-label">{action.label}</span>
                <span className="action-description">{action.description}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default QuickActions;