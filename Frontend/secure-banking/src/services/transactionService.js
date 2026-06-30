import api from "../api/api";

const transactionService = {
  // Dashboard Summary
  getDashboard: async () => {
    const response = await api.get("/transactions/history");
    return response.data;
  },

  // Transaction History
  getHistory: async () => {
    const response = await api.get("/transactions/history");
    return response.data;
  },

  // Deposit
  deposit: async (amount) => {
    const response = await api.post("/transactions/deposit", {
      amount,
    });

    return response.data;
  },

  // Withdraw
  withdraw: async (amount) => {
    const response = await api.post("/transactions/withdraw", {
      amount,
    });

    return response.data;
  },

  // Transfer
  transfer: async (transactionData) => {
    const response = await api.post(
      "/transactions/transfer",
      transactionData
    );

    return response.data;
  },
};

export default transactionService;