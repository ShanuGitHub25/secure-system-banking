const RecentTransactions = ({ transactions = [] }) => {
  return (
    <div className="recent-transactions">
      <h2>Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        transactions.slice(0, 5).map((transaction) => (
          <div
            key={transaction._id}
            className="transaction-card"
          >
            <h4>
              {transaction.transactionType.toUpperCase()}
            </h4>

            <p>₹ {transaction.amount}</p>

            <small>
              {new Date(transaction.createdAt).toLocaleString()}
            </small>

            <p>Status: {transaction.status}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default RecentTransactions;