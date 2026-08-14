import { useState } from "react";
import { useNavigate } from "react-router-dom";
import transactionService from "../../services/transactionService";
import useAuth from "../../hooks/useAuth";
import "../../styles/transactions.css";

const Transfer = () => {
  const navigate = useNavigate();
  const { user, refreshProfile } = useAuth();

  const [formData, setFormData] = useState({
    accountNumber: "",
    amount: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [showSummary, setShowSummary] = useState(true);

  const validateForm = () => {
    if (!formData.accountNumber.trim()) {
      setError("Receiver account number is required.");
      return false;
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Amount must be greater than zero.");
      return false;
    }

    if (Number(formData.amount) > user?.balance) {
      setError("Insufficient balance for this transfer.");
      return false;
    }

    if (formData.accountNumber === user?.accountNumber) {
      setError("You cannot transfer money to your own account.");
      return false;
    }

    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!validateForm()) return;

    try {
      setLoading(true);

      const response = await transactionService.transfer({
        accountNumber: formData.accountNumber.trim(),
        amount: Number(formData.amount),
        description: formData.description.trim() || undefined,
      });

      await refreshProfile();
      setSuccess(response.message || "✓ Transfer successful!");

      setFormData({
        accountNumber: "",
        amount: "",
        description: "",
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Transfer failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const hasFormData = formData.accountNumber && formData.amount;

  return (
    <div className="transaction-page-container">
      <div className="transaction-card-wrapper transfer-card">
        <div className="transaction-card-header">
          <h2>Transfer Money</h2>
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
              <label htmlFor="accountNumber">Receiver Account Number</label>
              <input
                type="text"
                id="accountNumber"
                placeholder="Enter recipient's account number"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                disabled={loading}
                autoComplete="off"
              />
            </div>

            <div className="transaction-form-group">
              <label htmlFor="amount">Transfer Amount</label>
              <div className="amount-input-wrapper">
                <span className="amount-currency-prefix">₹</span>
                <input
                  type="number"
                  id="amount"
                  placeholder="Enter amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="1"
                  step="1"
                  disabled={loading}
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="transaction-form-group">
              <label htmlFor="description">Description (Optional)</label>
              <textarea
                id="description"
                placeholder="Add a note for this transfer"
                name="description"
                value={formData.description}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            {hasFormData && showSummary && (
              <div className="transfer-summary">
                <h3>Transfer Summary</h3>
                <div className="summary-row">
                  <span className="summary-label">Receiver Account</span>
                  <span className="summary-value">{formData.accountNumber}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Amount</span>
                  <span className="summary-value">₹ {Number(formData.amount).toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">New Balance</span>
                  <span className="summary-value">
                    ₹ {(user?.balance - Number(formData.amount || 0)).toLocaleString()}
                  </span>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="transaction-button transaction-button-primary"
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm Transfer"}
            </button>
          </form>
        </div>

        <div className="transaction-card-footer">
          Transfers are processed securely and appear instantly
        </div>
      </div>
    </div>
  );
};

export default Transfer;