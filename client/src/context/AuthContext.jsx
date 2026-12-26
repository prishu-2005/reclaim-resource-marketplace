import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem('reclaim_token')
  );
  const [loading, setLoading] = useState(true);

  // Check whether the saved token is valid
  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
      } catch (error) {
        console.error('Authentication verification failed:', error.message);

        localStorage.removeItem('reclaim_token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, [token]);

  // Register user
  const register = async (userData) => {
    const response = await axios.post(
      `${API_URL}/auth/register`,
      userData
    );

    return response.data;
  };

  // Login user
  const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });

    const receivedToken = response.data.token;

    localStorage.setItem('reclaim_token', receivedToken);

    setToken(receivedToken);
    setUser(response.data.user);

    return response.data;
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('reclaim_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        register,
        login,
        logout,
        isAuthenticated: Boolean(user && token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access authentication
export const useAuth = () => {
  return useContext(AuthContext);
};