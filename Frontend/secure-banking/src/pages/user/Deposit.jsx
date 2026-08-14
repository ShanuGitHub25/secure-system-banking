import { useState } from "react";
import { useNavigate } from "react-router-dom";
import transactionService from "../../services/transactionService";
import useAuth from "../../hooks/useAuth";

const Deposit = () => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { refreshProfile } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    try {
      setLoading(true);

      const res = await transactionService.deposit(Number(amount));

      await refreshProfile();
      setMessage(res.message || "Deposit successful!");

      setAmount("");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Deposit failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">

      <div
        className="card shadow mx-auto"
        style={{ maxWidth: "500px" }}
      >

        <div className="card-header bg-success text-white">
          <h3>Deposit Money</h3>
        </div>

        <div className="card-body">

          {message && (
            <div className="alert alert-success">
              {message}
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
                Amount
              </label>

              <input
                type="number"
                min="1"
                step="0.01"
                className="form-control"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value)
                }
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={loading}
            >
              {loading
                ? "Processing..."
                : "Deposit"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Deposit;