const ProfileCard = ({ user }) => {
  const getInitials = (name) => {
    return name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "JB";
  };

  return (
    <div className="profile-card">
      <div className="profile-card-header">
        <div className="profile-avatar">{getInitials(user?.name)}</div>
        <h3 className="profile-name">{user?.name}</h3>
        <p className="profile-role">JANTA BANK USER</p>
        <span className={`profile-status ${user?.isFrozen ? "frozen" : ""}`}>
          {user?.isFrozen ? "🔒 FROZEN" : "✓ ACTIVE"}
        </span>
      </div>

      <div className="profile-card-body">
        <div className="profile-info-row">
          <span className="profile-info-label">Email Address</span>
          <span className="profile-info-value">{user?.email}</span>
        </div>

        <div className="profile-info-row">
          <span className="profile-info-label">Account Number</span>
          <span className="profile-info-value">{user?.accountNumber || "-"}</span>
        </div>

        <div className="profile-info-row">
          <span className="profile-info-label">Account Type</span>
          <span className="profile-info-value">Savings Account</span>
        </div>

        <div className="profile-info-row">
          <span className="profile-info-label">Currency</span>
          <span className="profile-info-value">INR</span>
        </div>

        <div className="profile-info-row">
          <span className="profile-info-label">Available Balance</span>
          <span className="profile-info-value">₹ {user?.balance?.toLocaleString() || "0"}</span>
        </div>

        <div className="profile-info-row">
          <span className="profile-info-label">Account Status</span>
          <span className="profile-info-value">
            {user?.isFrozen ? "FROZEN" : "ACTIVE"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;