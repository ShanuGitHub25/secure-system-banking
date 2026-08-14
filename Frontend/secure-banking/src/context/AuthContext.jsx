import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

import api from "../api/api";
import {
  getToken,
  setToken,
  removeToken,
  getUser,
  setUser,
  removeUser,
} from "../utils/storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setCurrentUser] = useState(getUser());
  const [token, setCurrentToken] = useState(getToken());
  const [loading, setLoading] = useState(true);

  // Load user on app startup
  useEffect(() => {
    const initializeAuth = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get("/auth/profile");

        setCurrentUser(data.user);
        setUser(data.user);
      } catch (error) {
        logout();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login
  const login = async (credentials) => {
    try {
      const { data } = await api.post("/auth/login", credentials);

      setCurrentUser(data.user);
      setCurrentToken(data.token);

      setToken(data.token);
      setUser(data.user);

      toast.success("Login successful");

      return {
        success: true,
        redirectTo: data.user?.role === "admin" ? "/admin/dashboard" : "/dashboard",
      };
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed"
      );

      return {
        success: false,
      };
    }
  };

  // Register
  const register = async (userData) => {
    try {
      const { data } = await api.post("/auth/register", userData);

      setCurrentUser(data.user);
      setCurrentToken(data.token);

      setToken(data.token);
      setUser(data.user);

      toast.success("Registration successful");

      return {
        success: true,
        redirectTo: "/dashboard",
      };
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );

      return {
        success: false,
      };
    }
  };

  // Logout
  const logout = () => {
    removeToken();
    removeUser();

    setCurrentUser(null);
    setCurrentToken(null);

    toast.info("Logged out successfully");
  };

  // Refresh profile
  const refreshProfile = async () => {
    try {
      const { data } = await api.get("/auth/profile");

      setCurrentUser(data.user);
      setUser(data.user);
    } catch (error) {
      console.error(error);
    }
  };

  const value = {
    user,
    token,
    loading,

    isAuthenticated: !!token,

    login,
    register,
    logout,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  return useContext(AuthContext);
};