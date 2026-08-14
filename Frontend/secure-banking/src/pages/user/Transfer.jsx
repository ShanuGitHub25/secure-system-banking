import { useState } from "react";
import { useNavigate } from "react-router-dom";
import transactionService from "../../services/transactionService";
import useAuth from "../../hooks/useAuth";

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

  const validateForm = () => {
    if (!formData.accountNumber.trim()) {
      setError("Receiver account number is required.");
      return false;
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Amount must be greater than zero.");
      return false;
    }

    if (formData.accountNumber === user?.accountNumber) {
      setError("You cannot transfer money to your own account.");
      return false;
    }

    return true;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
      setSuccess(
        response.message || "Transfer successful!"
      );

      setFormData({
        accountNumber: "",
        amount: "",
        description: "",
      });

      setTimeout(() => {
        navigate("/transactions");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Transfer failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">

      <div
        className="card shadow mx-auto"
        style={{ maxWidth: "500px" }}
      >

        <div className="card-header bg-info text-white">
          <h3 className="mb-0">Transfer Money</h3>
        </div>

        <div className="card-body">

          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                Receiver Account Number
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter receiver's account number"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Amount
              </label>

              <input
                type="number"
                className="form-control"
                placeholder="Enter amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                min="1"
                step="0.01"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Description (Optional)
              </label>

              <textarea
                className="form-control"
                placeholder="Enter transfer description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="2"
              />
            </div>

            <button
              type="submit"
              className="btn btn-info w-100"
              disabled={loading}
            >
              {loading
                ? "Processing..."
                : "Transfer Money"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Transfer;