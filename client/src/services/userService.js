import api from './api';

export const getUserProfile = (userId) => 
  api.get(`/api/users/${userId}`);

export const updateUserProfile = (userId, userData) => 
  api.put(`/api/users/${userId}`, userData);

export const followUser = (userId) => 
  api.post(`/api/users/${userId}/follow`);

export const unfollowUser = (userId) => 
  api.post(`/api/users/${userId}/unfollow`);

export const getUserFollowers = (userId) => 
  api.get(`/api/users/${userId}/followers`);

export const getUserFollowing = (userId) => 
  api.get(`/api/users/${userId}/following`);
