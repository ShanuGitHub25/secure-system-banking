import api from "../api/api";

const adminService = {
  // Get all users
  getAllUsers: async (page = 1, limit = 10, search = "") => {
    const response = await api.get("/users", {
      params: {
        page,
        limit,
        search,
      },
    });
    return response.data;
  },

  // Get user by ID
  getUserById: async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

  // Freeze user
  freezeUser: async (userId) => {
    const response = await api.put(`/users/freeze/${userId}`);
    return response.data;
  },

  // Unfreeze user
  unfreezeUser: async (userId) => {
    const response = await api.put(`/users/unfreeze/${userId}`);
    return response.data;
  },

  // Get all transactions
  getAllTransactions: async (
    page = 1,
    limit = 10,
    type = "",
    status = ""
  ) => {
    const response = await api.get(
      "/users/transactions/all",
      {
        params: {
          page,
          limit,
          type,
          status,
        },
      }
    );
    return response.data;
  },
};

export default adminService;
