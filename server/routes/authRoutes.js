import express from 'express';
import { body } from 'express-validator';

import {
  registerUser,
  loginUser
} from '../controllers/authController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// REGISTER ROUTE
router.post(
  '/register',
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be between 2 and 50 characters'),

    body('email')
      .trim()
      .isEmail()
      .withMessage('Please enter a valid email address')
      .normalizeEmail(),

    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must contain at least 8 characters'),

    body('role')
      .isIn(['individual', 'business'])
      .withMessage('Role must be individual or business'),
  ],
  registerUser
);

// LOGIN ROUTE
router.post(
  '/login',
  [
    body('email')
      .trim()
      .isEmail()
      .withMessage('Please enter a valid email address')
      .normalizeEmail(),

    body('password')
      .notEmpty()
      .withMessage('Password is required'),
  ],
  loginUser
);

// PROTECTED ROUTE - GET CURRENT USER
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'You are authenticated!',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

export default router;