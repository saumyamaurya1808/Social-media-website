import { createContext, useState, useCallback } from 'react';
import * as authService from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const response = await authService.login({ email, password });
      setUser(response.user);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      setError(null);
      return response;
    } catch (err) {
      const message = err?.error || err?.message || 'Unable to login';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (username, email, password) => {
    setLoading(true);
    try {
      const response = await authService.register({ username, email, password });
      setUser(response.user);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      setError(null);
      return response;
    } catch (err) {
      const message = err?.error || err?.message || 'Unable to register';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCurrentUser = useCallback((updatedUser) => {
    setUser((prevUser) => {
      const nextUser = { ...prevUser, ...updatedUser };
      localStorage.setItem('user', JSON.stringify(nextUser));
      return nextUser;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, updateCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};
