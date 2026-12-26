import express from 'express';

import { getDashboardStats } from '../controllers/dashboardController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All dashboard routes require authentication
router.use(protect);

// GET DASHBOARD STATISTICS
router.get('/stats', getDashboardStats);

export default router;