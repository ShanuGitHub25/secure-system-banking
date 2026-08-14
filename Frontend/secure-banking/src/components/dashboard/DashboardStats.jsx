const DashboardStats = ({ transactions = [] }) => {
  const deposits = transactions.filter(
    (t) => t.transactionType === "deposit"
  ).length;

  const withdrawals = transactions.filter(
    (t) => t.transactionType === "withdraw"
  ).length;

  const transfers = transactions.filter(
    (t) => t.transactionType === "transfer"
  ).length;

  const stats = [
    { label: "Deposits", value: deposits, icon: "💰" },
    { label: "Withdrawals", value: withdrawals, icon: "💸" },
    { label: "Transfers", value: transfers, icon: "🔄" },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, idx) => (
        <div key={idx} className="stat-card">
          <div className="stat-icon">{stat.icon}</div>
          <p className="stat-label">{stat.label}</p>
          <p className="stat-value">{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;