import { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';
import { getToken, setToken, removeToken } from '../utils/tokenStorage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken();
      if (token) {
        try {
          const { data } = await authApi.getCurrentUser();
          setUser(data.user);
        } catch (error) {
          console.error('Auth init error:', error);
          removeToken();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials) => {
    const { data } = await authApi.login(credentials);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const signup = async (userData) => {
    const { data } = await authApi.signup(userData);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      removeToken();
      setUser(null);
    }
  };

  const updateUser = (userData) => {
    setUser((prev) => ({ ...prev, ...userData }));
  };

  const isAdmin = user?.role === 'admin';

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateUser,
    isAdmin,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
