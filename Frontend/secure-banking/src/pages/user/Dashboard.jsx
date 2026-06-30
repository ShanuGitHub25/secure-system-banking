import { useEffect, useState } from "react";

import DashboardHeader from "../../components/dashboard/DashboardHeader";
import BalanceCard from "../../components/dashboard/BalanceCard";
import DashboardStats from "../../components/dashboard/DashboardStats";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentTransactions from "../../components/dashboard/RecentTransactions";

import transactionService from "../../services/transactionService";

import "../../styles/dashboard.css";

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await transactionService.getHistory();

      if (response.success) {
        setTransactions(response.transactions || []);
      }
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="dashboard-container">

      <DashboardHeader />

      <BalanceCard />

      <DashboardStats
        transactions={transactions}
      />

      <QuickActions />

      <RecentTransactions
        transactions={transactions}
      />

    </div>
  );
};

export default Dashboard;