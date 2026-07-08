import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data } = await api.get('/auth/profile');
      setUser(data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setUser(data);
    return data;
  };

  const register = async (userData) => {
    const { data } = await api.post('/auth/register', userData);
    setUser(data);
    return data;
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  const toggleWishlist = async (productId) => {
    try {
      const { data } = await api.post('/auth/wishlist', { productId });
      setUser(prev => prev ? { ...prev, wishlist: data } : null);
    } catch (error) {
      console.error('Failed to toggle wishlist', error);
    }
  };

  const updateUser = (updatedData) => {
    setUser(updatedData);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, checkAuth, toggleWishlist, updateUser }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
