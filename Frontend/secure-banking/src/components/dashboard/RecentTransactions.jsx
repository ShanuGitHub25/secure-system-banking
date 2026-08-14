const getTransactionIcon = (type) => {
  const icons = {
    deposit: "➕",
    withdraw: "➖",
    transfer: "🔄",
  };
  return icons[type] || "💰";
};

const RecentTransactions = ({ transactions = [] }) => {
  return (
    <div className="recent-transactions">
      <h2 className="section-title">Recent Transactions</h2>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <p>No transactions yet</p>
        </div>
      ) : (
        <div className="transactions-list">
          {transactions.slice(0, 5).map((transaction) => (
            <div
              key={transaction._id}
              className={`transaction-item ${transaction.transactionType}`}
            >
              <div className="transaction-info">
                <div className="transaction-icon">
                  {getTransactionIcon(transaction.transactionType)}
                </div>
                <div className="transaction-details">
                  <div className="transaction-type">
                    {transaction.transactionType}
                  </div>
                  <div className="transaction-desc">
                    {new Date(transaction.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div
                className={`transaction-amount ${
                  transaction.transactionType === "deposit"
                    ? "credit"
                    : "debit"
                }`}
              >
                {transaction.transactionType === "deposit" ? "+" : "-"}₹
                {transaction.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentTransactions;