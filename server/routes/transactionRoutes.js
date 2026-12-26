import express from 'express';

import {
  getTransactions,
  completeTransaction,
} from '../controllers/transactionController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All transaction routes require authentication
router.use(protect);

// GET USER TRANSACTION HISTORY
router.get('/', getTransactions);

// MARK TRANSACTION AS COMPLETED
router.put('/:id/complete', completeTransaction);

export default router;