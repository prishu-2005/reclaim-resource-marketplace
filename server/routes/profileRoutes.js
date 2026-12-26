import express from 'express';

import {
  getProfile,
  updateProfile
} from '../controllers/profileController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// GET LOGGED-IN USER PROFILE
router.get('/', protect, getProfile);

// UPDATE LOGGED-IN USER PROFILE
router.put('/', protect, updateProfile);

export default router;