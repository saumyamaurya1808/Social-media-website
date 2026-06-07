import express from 'express';
import verifyToken from '../src/middleware/authMiddleware.js';
import {
  getAllUsers,
  getUserProfile,
  updateUserProfile,
  followUser,
  unfollowUser,
  getUserFollowers,
  getUserFollowing
} from '../src/controllers/userController.js';

const router = express.Router();

router.get('/', getAllUsers);
router.get('/:userId', getUserProfile);
router.put('/:userId', verifyToken, updateUserProfile);
router.post('/:userId/follow', verifyToken, followUser);
router.post('/:userId/unfollow', verifyToken, unfollowUser);
router.get('/:userId/followers', getUserFollowers);
router.get('/:userId/following', getUserFollowing);

export default router;