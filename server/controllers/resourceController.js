
import mongoose from 'mongoose';
import Resource from '../models/Resource.js';

// CREATE A RESOURCE
export const createResource = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      quantity,
      unit,
      condition,
      location,
      images,
    } = req.body;

    const resource = await Resource.create({
      title,
      description,
      category,
      quantity,
      availableQuantity: quantity,
      unit,
      condition,
      location,
      images: images || [],
      owner: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Resource listed successfully!',
      resource,
    });

  } catch (error) {
    console.error('Create resource error:', error.message);

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to create resource listing.',
    });
  }
};


// GET ALL AVAILABLE RESOURCES
export const getResources = async (req, res) => {
  try {
    const resources = await Resource.find({
      status: 'available',
      availableQuantity: { $gt: 0 },
    })
      .populate('owner', 'name role location')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: resources.length,
      resources,
    });

  } catch (error) {
    console.error('Get resources error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve resources.',
    });
  }
};


// GET MY OWN LISTINGS
export const getMyResources = async (req, res) => {
  try {
    const resources = await Resource.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: resources.length,
      resources,
    });

  } catch (error) {
    console.error('Get my resources error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve your listings.',
    });
  }
};


// GET SINGLE RESOURCE
export const getResourceById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid resource ID.',
      });
    }

    const resource = await Resource.findById(id)
      .populate('owner', 'name role location');

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found.',
      });
    }

    return res.status(200).json({
      success: true,
      resource,
    });

  } catch (error) {
    console.error('Get resource error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve resource.',
    });
  }
};


// UPDATE RESOURCE
export const updateResource = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid resource ID.',
      });
    }

    const allowedFields = [
      'title',
      'description',
      'category',
      'quantity',
      'unit',
      'condition',
      'location',
      'images',
      'status',
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one field to update.',
      });
    }

    let filter = {
      _id: id,
      owner: req.user._id,
    };

    if (updates.quantity !== undefined) {
      const newQuantity = Number(updates.quantity);

      if (!Number.isFinite(newQuantity) || newQuantity <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Quantity must be greater than zero.',
        });
      }

      const existingResource = await Resource.findOne({
        _id: id,
        owner: req.user._id,
      });

      if (!existingResource) {
        return res.status(404).json({
          success: false,
          message: 'Resource not found or you are not the owner.',
        });
      }

      const committedQuantity =
        existingResource.quantity - existingResource.availableQuantity;

      const newAvailableQuantity =
        existingResource.availableQuantity +
        (newQuantity - existingResource.quantity);

      if (newQuantity < committedQuantity || newAvailableQuantity < 0) {
        return res.status(400).json({
          success: false,
          message:
            'Quantity cannot be reduced below the amount already committed to accepted requests.',
        });
      }

      updates.quantity = newQuantity;
      updates.availableQuantity = newAvailableQuantity;

      filter.quantity = existingResource.quantity;
      filter.availableQuantity = existingResource.availableQuantity;
    }

    const resource = await Resource.findOneAndUpdate(
      filter,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!resource) {
      if (updates.quantity !== undefined) {
        return res.status(409).json({
          success: false,
          message:
            'Resource inventory changed during this update. Please refresh and try again.',
        });
      }

      return res.status(404).json({
        success: false,
        message: 'Resource not found or you are not the owner.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Resource updated successfully!',
      resource,
    });

  } catch (error) {
    console.error('Update resource error:', error.message);

    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to update resource.',
    });
  }
};


// DELETE RESOURCE
export const deleteResource = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid resource ID.',
      });
    }

    const resource = await Resource.findOneAndDelete({
      _id: id,
      owner: req.user._id,
    });

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found or you are not the owner.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Resource deleted successfully!',
    });

  } catch (error) {
    console.error('Delete resource error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to delete resource.',
    });
  }
};
