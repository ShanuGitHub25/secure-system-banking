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

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <h3>Deposits</h3>
        <h2>{deposits}</h2>
      </div>

      <div className="stat-card">
        <h3>Withdrawals</h3>
        <h2>{withdrawals}</h2>
      </div>

      <div className="stat-card">
        <h3>Transfers</h3>
        <h2>{transfers}</h2>
      </div>
    </div>
  );
};

export default DashboardStats;