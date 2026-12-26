import express from 'express';

import {
  createResource,
  getResources,
  getMyResources,
  getResourceById,
  updateResource,
  deleteResource,
} from '../controllers/resourceController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// GET ALL AVAILABLE RESOURCES
router.get('/', getResources);

// GET MY LISTINGS
router.get('/my-listings', protect, getMyResources);

// CREATE RESOURCE
router.post('/', protect, createResource);

// GET SINGLE RESOURCE
router.get('/:id', getResourceById);

// UPDATE RESOURCE
router.put('/:id', protect, updateResource);

// DELETE RESOURCE
router.delete('/:id', protect, deleteResource);

export default router;