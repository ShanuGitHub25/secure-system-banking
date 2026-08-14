import { useState } from "react";
import { useNavigate } from "react-router-dom";
import transactionService from "../../services/transactionService";
import useAuth from "../../hooks/useAuth";
import "../../styles/transactions.css";

const Withdraw = () => {
  const navigate = useNavigate();
  const { user, refreshProfile } = useAuth();

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const validate = () => {
    if (!amount) {
      setError("Amount is required.");
      return false;
    }

    if (Number(amount) <= 0) {
      setError("Amount must be greater than zero.");
      return false;
    }

    if (Number(amount) > user?.balance) {
      setError("Insufficient balance. Please enter a lower amount.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!validate()) return;

    try {
      setLoading(true);

      const response = await transactionService.withdraw(Number(amount), description);

      await refreshProfile();
      setSuccess(response.message || "✓ Withdrawal successful!");

      setAmount("");
      setDescription("");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Withdrawal failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-page-container">
      <div className="transaction-card-wrapper withdraw-card">
        <div className="transaction-card-header">
          <h2>Withdraw Money</h2>
        </div>

        <div className="transaction-card-body">
          {success && (
            <div className="validation-message success">
              {success}
            </div>
          )}

          {error && (
            <div className="validation-message error">
              {error}
            </div>
          )}

          <div className="balance-display">
            <p className="balance-label">Available Balance</p>
            <p className="balance-amount">₹ {user?.balance?.toLocaleString() || "0"}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="transaction-form-group">
              <label htmlFor="amount">Withdrawal Amount</label>
              <div className="amount-input-wrapper">
                <span className="amount-currency-prefix">₹</span>
                <input
                  type="number"
                  id="amount"
                  className="form-control"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (error) setError("");
                  }}
                  min="1"
                  disabled={loading}
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="transaction-form-group">
              <label htmlFor="description">Description (Optional)</label>
              <textarea
                id="description"
                placeholder="Add a note for this withdrawal"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="transaction-button transaction-button-primary"
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm Withdrawal"}
            </button>
          </form>
        </div>

        <div className="transaction-card-footer">
          Withdrawals are processed immediately to your account
        </div>
      </div>
    </div>
  );
};

export default Withdraw;