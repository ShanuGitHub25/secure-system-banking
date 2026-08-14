import { useState } from "react";
import { useNavigate } from "react-router-dom";
import transactionService from "../../services/transactionService";
import useAuth from "../../hooks/useAuth";

const Withdraw = () => {
  const navigate = useNavigate();
  const { refreshProfile } = useAuth();

  const [amount, setAmount] = useState("");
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

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!validate()) return;

    try {
      setLoading(true);

      const response = await transactionService.withdraw(
        Number(amount)
      );

      await refreshProfile();
      setSuccess(
        response.message || "Withdrawal successful."
      );

      setAmount("");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Withdrawal failed."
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

        <div className="card-header bg-danger text-white">
          <h3 className="mb-0">Withdraw Money</h3>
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
                Amount
              </label>

              <input
                type="number"
                className="form-control"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value)
                }
                min="1"
              />

            </div>

            <button
              className="btn btn-danger w-100"
              disabled={loading}
            >
              {loading
                ? "Processing..."
                : "Withdraw"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Withdraw;