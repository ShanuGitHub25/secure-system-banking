import { useState } from "react";

const ChangePasswordForm = ({ onChangePassword }) => {

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onChangePassword(formData);
  };

  return (
    <form
      className="profile-form"
      onSubmit={handleSubmit}
    >

      <h2>Change Password</h2>

      <input
        type="password"
        name="currentPassword"
        placeholder="Current Password"
        value={formData.currentPassword}
        onChange={handleChange}
      />

      <input
        type="password"
        name="newPassword"
        placeholder="New Password"
        value={formData.newPassword}
        onChange={handleChange}
      />

      <button type="submit">
        Change Password
      </button>

    </form>
  );
};

export default ChangePasswordForm;