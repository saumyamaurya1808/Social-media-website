import express from 'express';
import verifyToken from '../src/middleware/authMiddleware.js';
import {
  getAllPosts,
  getPostById,
  getPostsByUser,
  createPost,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  addComment,
  deleteComment
} from '../src/controllers/postController.js';

const router = express.Router();

router.get('/', getAllPosts);
router.get('/user/:userId', getPostsByUser);
router.get('/:postId', getPostById);
router.post('/', verifyToken, createPost);
router.put('/:postId', verifyToken, updatePost);
router.delete('/:postId', verifyToken, deletePost);
router.put('/:postId/like', verifyToken, likePost);
router.put('/:postId/unlike', verifyToken, unlikePost);
router.post('/:postId/comments', verifyToken, addComment);
router.delete('/:postId/comments/:commentId', verifyToken, deleteComment);

export default router;