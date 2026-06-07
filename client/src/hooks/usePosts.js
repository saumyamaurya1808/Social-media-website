import { useState, useCallback, useEffect } from 'react';
import * as postService from '../services/postService';

export const usePosts = (pollInterval = 0) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await postService.getAllPosts();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createPost = useCallback(async (postData) => {
    try {
      const newPost = await postService.createPost(postData);
      setPosts((prevPosts) => [newPost, ...prevPosts]);
      return newPost;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const deletePost = useCallback(async (postId) => {
    try {
      await postService.deletePost(postId);
      setPosts((prevPosts) => prevPosts.filter(post => post._id !== postId));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  useEffect(() => {
    if (!pollInterval) return;
    const id = setInterval(() => {
      fetchPosts();
    }, pollInterval);
    return () => clearInterval(id);
  }, [fetchPosts, pollInterval]);

  return { posts, loading, error, fetchPosts, createPost, deletePost };
};

export default usePosts;
