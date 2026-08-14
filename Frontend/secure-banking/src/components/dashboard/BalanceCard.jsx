import { useState } from "react";
import useAuth from "../../hooks/useAuth";

const BalanceCard = () => {
  const { user } = useAuth();
  const [maskAccount, setMaskAccount] = useState(true);

  const displayAccount = maskAccount
    ? user?.accountNumber?.slice(-4).padStart(user?.accountNumber?.length, '*')
    : user?.accountNumber;

  return (
    <div className="balance-card">
      <div className="balance-card-content">
        <div className="balance-card-label">Available Balance</div>
        <h1>₹ {user?.balance?.toLocaleString() || "0"}</h1>

        <div className="balance-card-details">
          <div className="balance-detail">
            <div className="balance-detail-label">Account Number</div>
            <div className="balance-detail-value">
              <span className="account-number">{displayAccount}</span>
              <button
                className="balance-visibility-btn"
                onClick={() => setMaskAccount(!maskAccount)}
                aria-label={maskAccount ? "Show account number" : "Hide account number"}
                title={maskAccount ? "Show account number" : "Hide account number"}
              >
                {maskAccount ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>
          <div className="balance-detail">
            <div className="balance-detail-label">Account Type</div>
            <div className="balance-detail-value">Savings Account</div>
          </div>
          <div className="balance-detail">
            <div className="balance-detail-label">Currency</div>
            <div className="balance-detail-value">INR</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;