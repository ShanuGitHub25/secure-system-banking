const ProfileCard = ({ user }) => {
  return (
    <div className="profile-card">

      <h2>My Profile</h2>

      <div className="profile-item">
        <strong>Name</strong>
        <p>{user?.name}</p>
      </div>

      <div className="profile-item">
        <strong>Email</strong>
        <p>{user?.email}</p>
      </div>

      <div className="profile-item">
        <strong>Role</strong>
        <p>{user?.role}</p>
      </div>

      <div className="profile-item">
        <strong>Balance</strong>
        <p>₹ {user?.balance}</p>
      </div>

      <div className="profile-item">
        <strong>Account Status</strong>

        <p>
          {user?.isFrozen ? "Frozen" : "Active"}
        </p>
      </div>

    </div>
  );
};

export default ProfileCard;