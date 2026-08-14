import { Link } from "react-router-dom";

const QuickActions = () => {
  const actions = [
    { label: "Deposit", icon: "💰", color: "deposit", to: "/deposit" },
    { label: "Withdraw", icon: "💸", color: "withdraw", to: "/withdraw" },
    { label: "Transfer", icon: "🔄", color: "transfer", to: "/transfer" },
    { label: "History", icon: "📊", color: "history", to: "/transactions" },
  ];

  return (
    <div className="quick-actions">
      {actions.map((action) => (
        <Link key={action.to} to={action.to} className={`action-btn action-${action.color}`}>
          <div className="action-icon">{action.icon}</div>
          <div className="action-label">{action.label}</div>
        </Link>
      ))}
    </div>
  );
};

export default QuickActions;