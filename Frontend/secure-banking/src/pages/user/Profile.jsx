import { useEffect, useState } from "react";

import userService from "../../services/userService";

import ProfileCard from "../../components/profile/ProfileCard";
import EditProfileForm from "../../components/profile/EditProfileForm";
import ChangePasswordForm from "../../components/profile/ChangePasswordForm";

import "../../styles/profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await userService.getProfile();

      if (response.success) {
        setUser(response.user);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (data) => {
    try {
      const response = await userService.updateProfile(data);

      if (response.success) {
        alert(response.message);
        setUser(response.user);
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Profile update failed"
      );
    }
  };

  const changePassword = async (data) => {
    try {
      const response = await userService.changePassword(data);

      if (response.success) {
        alert(response.message);
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Password change failed"
      );
    }
  };

  if (loading) {
    return (
      <h2 style={{ textAlign: "center" }}>
        Loading Profile...
      </h2>
    );
  }

  return (
    <div className="profile-container">

      <ProfileCard user={user} />

      <EditProfileForm
        user={user}
        onUpdate={updateProfile}
      />

      <ChangePasswordForm
        onChangePassword={changePassword}
      />

    </div>
  );
};

export default Profile;