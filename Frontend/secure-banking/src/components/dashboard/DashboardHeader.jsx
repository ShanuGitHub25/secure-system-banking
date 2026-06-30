import useAuth from "../../hooks/useAuth";

const DashboardHeader = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-header">
      <div>
        <h1>Dashboard</h1>

        <p>
          Welcome back,
          <strong> {user?.name}</strong>
        </p>
      </div>
    </div>
  );
};

export default DashboardHeader;