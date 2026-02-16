import { createContext, useState, useEffect, useCallback, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/api";

/**
 * Auth Context
 * Provides authentication state and methods to the entire app
 */
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Initialize auth on app load
   * Check if token exists and fetch current user
   */
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("token");
      
      if (storedToken) {
        try {
          const userData = await getCurrentUser(storedToken);
          setUser(userData);
          setToken(storedToken);
          setError(null);
        } catch (err) {
          // Token is invalid - clear it
          setUser(null);
          setToken(null);
          localStorage.removeItem("token");
          console.error("Auth initialization error:", err.message);
        }
      }
      
      setLoading(false);
    };

    initAuth();
  }, []);

  /**
   * Login user with email and password
   */
  const login = useCallback(async (userData) => {
    try {
      setUser(userData);
      const storedToken = localStorage.getItem("token");
      setToken(storedToken);
      setError(null);
      return userData;
    } catch (err) {
      setError(err.message || "Login failed");
      throw err;
    }
  }, []);

  /**
   * Register new user
   */
  const register = useCallback(async (userData) => {
    try {
      setUser(userData);
      const storedToken = localStorage.getItem("token");
      setToken(storedToken);
      setError(null);
      return userData;
    } catch (err) {
      setError(err.message || "Registration failed");
      throw err;
    }
  }, []);

  /**
   * Logout user
   */
  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    setError(null);
    navigate("/auth");
  }, [navigate]);

  const value = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!token && !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use auth context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export default AuthContext;
