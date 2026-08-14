import { useState } from "react";
import { toast } from "react-toastify";

const ChangePasswordForm = ({ onChangePassword }) => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const validateForm = () => {
    const newErrors = {};

    if (!formData.currentPassword) {
      newErrors.currentPassword =
        "Current password is required";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword =
        "Password must be at least 8 characters";
    } else if (!/\d/.test(formData.newPassword)) {
      newErrors.newPassword =
        "Password must contain at least one number";
    } else if (!/[A-Z]/.test(formData.newPassword)) {
      newErrors.newPassword =
        "Password must contain at least one uppercase letter";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      formData.newPassword !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (
      formData.currentPassword ===
      formData.newPassword
    ) {
      newErrors.newPassword =
        "New password must be different from current password";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: undefined,
      });
    }
    if (success) setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fix the errors above");
      return;
    }

    try {
      setLoading(true);
      await onChangePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });
      setSuccess("✓ Password changed successfully!");
      // Clear form on success
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-form">
      <div className="form-card-header">
        <h2>Change Password</h2>
      </div>

      <form onSubmit={handleSubmit} className="change-password-form">
        {success && (
          <div className="profile-message success">
            {success}
          </div>
        )}

        <div className="profile-form-group">
          <label htmlFor="currentPassword">
            Current Password
          </label>
          <div style={{ position: "relative" }}>
            <input
              type={showPasswords.current ? "text" : "password"}
              id="currentPassword"
              name="currentPassword"
              placeholder="Enter your current password"
              value={formData.currentPassword}
              onChange={handleChange}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({
                  ...showPasswords,
                  current: !showPasswords.current,
                })
              }
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {showPasswords.current ? "Hide" : "Show"}
            </button>
          </div>
          {errors.currentPassword && (
            <span style={{ color: "var(--danger)", fontSize: "var(--font-size-sm)" }}>
              {errors.currentPassword}
            </span>
          )}
        </div>

        <div className="profile-form-group">
          <label htmlFor="newPassword">
            New Password
          </label>
          <div style={{ position: "relative" }}>
            <input
              type={showPasswords.new ? "text" : "password"}
              id="newPassword"
              name="newPassword"
              placeholder="Min 8 chars, 1 number, 1 uppercase"
              value={formData.newPassword}
              onChange={handleChange}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({
                  ...showPasswords,
                  new: !showPasswords.new,
                })
              }
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {showPasswords.new ? "Hide" : "Show"}
            </button>
          </div>
          {errors.newPassword && (
            <span style={{ color: "var(--danger)", fontSize: "var(--font-size-sm)" }}>
              {errors.newPassword}
            </span>
          )}
        </div>

        <div className="profile-form-group">
          <label htmlFor="confirmPassword">
            Confirm Password
          </label>
          <div style={{ position: "relative" }}>
            <input
              type={showPasswords.confirm ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm new password"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({
                  ...showPasswords,
                  confirm: !showPasswords.confirm,
                })
              }
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {showPasswords.confirm ? "Hide" : "Show"}
            </button>
          </div>
          {errors.confirmPassword && (
            <span style={{ color: "var(--danger)", fontSize: "var(--font-size-sm)" }}>
              {errors.confirmPassword}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="form-btn form-btn-primary"
          disabled={loading}
        >
          {loading ? "Changing..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default ChangePasswordForm;