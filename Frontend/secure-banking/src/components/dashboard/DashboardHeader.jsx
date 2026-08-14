import useAuth from "../../hooks/useAuth";

const DashboardHeader = () => {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="dashboard-welcome">
      <h1 className="welcome-text">
        {getGreeting()}, <strong>{user?.name}!</strong>
      </h1>
      <p className="welcome-time">
        {new Date().toLocaleDateString("en-IN", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
    </div>
  );
};

export default DashboardHeader;