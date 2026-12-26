import express from 'express';

import { getMatches } from '../controllers/matchingController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All matching routes require authentication
router.use(protect);

// FIND MATCHING RESOURCES
router.post('/', getMatches);

export default router;