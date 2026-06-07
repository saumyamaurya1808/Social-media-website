import api from './api';

export const getAllPosts = () =>
  api.get('/api/posts').then((data) => data?.posts ?? data);

export const getPostById = (postId) =>
  api.get(`/api/posts/${postId}`).then((data) => data?.post ?? data);

export const createPost = (postData) =>
  api.post('/api/posts', postData).then((data) => data?.post ?? data);

export const updatePost = (postId, postData) =>
  api.put(`/api/posts/${postId}`, postData).then((data) => data?.post ?? data);

export const deletePost = (postId) =>
  api.delete(`/api/posts/${postId}`);

export const likePost = (postId) =>
  api.put(`/api/posts/${postId}/like`);

export const unlikePost = (postId) =>
  api.put(`/api/posts/${postId}/unlike`);

export const addComment = (postId, commentData) =>
  api.post(`/api/posts/${postId}/comments`, commentData).then((data) => data?.comment ?? data);

export const deleteComment = (postId, commentId) =>
  api.delete(`/api/posts/${postId}/comments/${commentId}`);
