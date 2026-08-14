import { useState } from "react";
import { useNavigate } from "react-router-dom";
import transactionService from "../../services/transactionService";
import useAuth from "../../hooks/useAuth";
import "../../styles/transactions.css";

const Deposit = () => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { user, refreshProfile } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    try {
      setLoading(true);

      const res = await transactionService.deposit(Number(amount), description);

      await refreshProfile();
      setMessage(res.message || "✓ Deposit successful!");

      setAmount("");
      setDescription("");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err) {
      setError(err?.response?.data?.message || "Deposit failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-page-container">
      <div className="transaction-card-wrapper deposit-card">
        <div className="transaction-card-header">
          <h2>Deposit Money</h2>
        </div>

        <div className="transaction-card-body">
          {message && (
            <div className="validation-message success">
              {message}
            </div>
          )}

          {error && (
            <div className="validation-message error">
              {error}
            </div>
          )}

          <div className="balance-display">
            <p className="balance-label">Current Balance</p>
            <p className="balance-amount">₹ {user?.balance?.toLocaleString() || "0"}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="transaction-form-group">
              <label htmlFor="amount">Amount to Deposit</label>
              <div className="amount-input-wrapper">
                <span className="amount-currency-prefix">₹</span>
                <input
                  type="number"
                  id="amount"
                  min="1"
                  step="1"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (error) setError("");
                  }}
                  disabled={loading}
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="transaction-form-group">
              <label htmlFor="description">Description (Optional)</label>
              <textarea
                id="description"
                placeholder="Add a note for this deposit"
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
              {loading ? "Processing..." : "Confirm Deposit"}
            </button>
          </form>
        </div>

        <div className="transaction-card-footer">
          All deposits are processed securely and instantly
        </div>
      </div>
    </div>
  );
};

export default Deposit;