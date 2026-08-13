import api from "../api/api";

const userService = {
  getProfile: async () => {
    const response = await api.get("/auth/profile");
    return response.data;
  },

  updateProfile: async (userData) => {
    const response = await api.put("/auth/profile", userData);
    return response.data;
  },

  changePassword: async (passwordData) => {
    const response = await api.put(
      "/auth/change-password",
      passwordData
    );

    return response.data;
  },
};

export default userService;