import api from './axiosConfig.js';

// Auth API
export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

// User API
export const userAPI = {
  getProfile: (userId) => api.get(`/api/users/${userId}`),
  updateProfile: (userId, data) => api.put(`/api/users/${userId}`, data),
  follow: (userId) => api.post(`/api/users/${userId}/follow`),
  unfollow: (userId) => api.post(`/api/users/${userId}/unfollow`)
};

// Post API
export const postAPI = {
  getAllPosts: () => api.get('/api/posts'),
  createPost: (data) => api.post('/api/posts', data),
  deletePost: (postId) => api.delete(`/api/posts/${postId}`),
  likePost: (postId) => api.post(`/api/posts/${postId}/like`),
  unlikePost: (postId) => api.post(`/api/posts/${postId}/unlike`),
  addComment: (postId, data) => api.post(`/api/posts/${postId}/comments`, data)
};
