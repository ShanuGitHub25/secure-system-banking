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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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
      // Clear form on success
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="profile-form card mt-4"
      onSubmit={handleSubmit}
    >
      <div className="card-header bg-warning text-white">
        <h5 className="mb-0">Change Password</h5>
      </div>

      <div className="card-body">
        <div className="mb-3">
          <label className="form-label">
            Current Password
          </label>
          <input
            type="password"
            name="currentPassword"
            className={`form-control ${
              errors.currentPassword ? "is-invalid" : ""
            }`}
            placeholder="Enter current password"
            value={formData.currentPassword}
            onChange={handleChange}
          />
          {errors.currentPassword && (
            <div className="invalid-feedback">
              {errors.currentPassword}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">
            New Password
          </label>
          <input
            type="password"
            name="newPassword"
            className={`form-control ${
              errors.newPassword ? "is-invalid" : ""
            }`}
            placeholder="Enter new password (min 8 chars, 1 number, 1 uppercase)"
            value={formData.newPassword}
            onChange={handleChange}
          />
          {errors.newPassword && (
            <div className="invalid-feedback">
              {errors.newPassword}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            className={`form-control ${
              errors.confirmPassword ? "is-invalid" : ""
            }`}
            placeholder="Confirm new password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <div className="invalid-feedback">
              {errors.confirmPassword}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-warning w-100"
          disabled={loading}
        >
          {loading ? "Changing..." : "Change Password"}
        </button>
      </div>
    </form>
  );
};

export default ChangePasswordForm;