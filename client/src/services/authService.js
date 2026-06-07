import api from './api';

export const login = (credentials) => 
  api.post('/api/auth/login', credentials);

export const register = (userData) => 
  api.post('/api/auth/register', userData);

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};
