import useAuth from "../../hooks/useAuth";

const BalanceCard = () => {
  const { user } = useAuth();

  return (
    <div className="balance-card">

      <h3>Current Balance</h3>

      <h1>
        ₹ {user?.balance?.toLocaleString() || 0}
      </h1>

    </div>
  );
};

export default BalanceCard;