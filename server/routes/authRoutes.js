import express from 'express';
import { register, login, logout } from '../src/controllers/authController.js';
import verifyToken from '../src/middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', verifyToken, logout);

export default router;
