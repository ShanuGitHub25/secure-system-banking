import { useState } from "react";

const EditProfileForm = ({ user, onUpdate }) => {

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <form
      className="profile-form"
      onSubmit={handleSubmit}
    >

      <h2>Edit Profile</h2>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <button type="submit">
        Save Changes
      </button>

    </form>
  );
};

export default EditProfileForm;