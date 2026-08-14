import { useState } from "react";
import { toast } from "react-toastify";

const EditProfileForm = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^\S+@\S+\.\S+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email";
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
      await onUpdate(formData);
      setSuccess("✓ Profile updated successfully!");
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
        <h2>Edit Profile</h2>
      </div>

      <form onSubmit={handleSubmit} className="edit-profile-form">
        {success && (
          <div className="profile-message success">
            {success}
          </div>
        )}

        <div className="profile-form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.name && (
            <span style={{ color: "var(--danger)", fontSize: "var(--font-size-sm)" }}>
              {errors.name}
            </span>
          )}
        </div>

        <div className="profile-form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Your email address"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.email && (
            <span style={{ color: "var(--danger)", fontSize: "var(--font-size-sm)" }}>
              {errors.email}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="form-btn form-btn-primary"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditProfileForm;