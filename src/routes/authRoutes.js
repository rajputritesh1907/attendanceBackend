import express from 'express';
import { registerUser, loginUser, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// router.post('/register', registerUser); // Disabled public registration
router.post('/login', loginUser);
router.get('/profile', protect, getMe);

export default router;
