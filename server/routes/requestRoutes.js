import express from 'express';

import {
  createRequest,
  getReceivedRequests,
  getSentRequests,
  acceptRequest,
  rejectRequest,
} from '../controllers/requestController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All request routes require login.
router.use(protect);

// CREATE A RESOURCE REQUEST
router.post('/', createRequest);

// GET REQUESTS RECEIVED BY OWNER
router.get('/received', getReceivedRequests);

// GET REQUESTS SENT BY USER
router.get('/sent', getSentRequests);

// ACCEPT A REQUEST
router.put('/:id/accept', acceptRequest);

// REJECT A REQUEST
router.put('/:id/reject', rejectRequest);

export default router;