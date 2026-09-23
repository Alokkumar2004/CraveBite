// client/src/context/AuthContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';
import { checkAuthStatus, loginUser, registerUser, logoutUser } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on initial load
  useEffect(() => {
    const verifyUser = async () => {
      try {
        const data = await checkAuthStatus();
        if (data.success) setUser(data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    verifyUser();
  }, []);

  const login = async (credentials) => {
    const data = await loginUser(credentials);
    if (data.success) setUser(data.user);
    return data;
  };

  const register = async (userData) => {
    const data = await registerUser(userData);
    if (data.success) setUser(data.user);
    return data;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};