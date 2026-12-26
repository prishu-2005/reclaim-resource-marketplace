import mongoose from 'mongoose';
import ResourceRequest from '../models/ResourceRequest.js';
import Resource from '../models/Resource.js';

// CREATE A RESOURCE REQUEST
export const createRequest = async (req, res) => {
  try {
    const { resourceId, quantity, message } = req.body;

    if (!mongoose.Types.ObjectId.isValid(resourceId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid resource ID.',
      });
    }

    if (!Number.isFinite(quantity) || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid requested quantity.',
      });
    }

    const resource = await Resource.findById(resourceId);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found.',
      });
    }

    if (resource.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot request your own resource.',
      });
    }

    if (
      resource.status !== 'available' ||
      resource.availableQuantity < quantity
    ) {
      return res.status(400).json({
        success: false,
        message: 'Requested quantity is not available.',
      });
    }

    const newRequest = await ResourceRequest.create({
      resource: resource._id,
      requester: req.user._id,
      owner: resource.owner,
      quantity,
      message: message || '',
    });

    res.status(201).json({
      success: true,
      message: 'Resource request submitted successfully.',
      request: newRequest,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET REQUESTS RECEIVED BY RESOURCE OWNER
export const getReceivedRequests = async (req, res) => {
  try {
    const requests = await ResourceRequest.find({
      owner: req.user._id,
    })
      .populate('resource', 'title category location unit')
      .populate('requester', 'name email role location')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET REQUESTS SENT BY USER
export const getSentRequests = async (req, res) => {
  try {
    const requests = await ResourceRequest.find({
      requester: req.user._id,
    })
      .populate('resource', 'title category location unit')
      .populate('owner', 'name email role location')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ACCEPT A RESOURCE REQUEST
export const acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request ID.',
      });
    }

    const request = await ResourceRequest.findOne({
      _id: id,
      owner: req.user._id,
      status: 'pending',
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Pending request not found or you are not authorized.',
      });
    }

    // Reduce stock only if sufficient quantity is still available.
    const updatedResource = await Resource.findOneAndUpdate(
      {
        _id: request.resource,
        status: 'available',
        availableQuantity: { $gte: request.quantity },
      },
      {
        $inc: { availableQuantity: -request.quantity },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedResource) {
      return res.status(400).json({
        success: false,
        message: 'Not enough resource quantity is available.',
      });
    }

    // Change request status only if it is still pending.
    const updatedRequest = await ResourceRequest.findOneAndUpdate(
      {
        _id: id,
        owner: req.user._id,
        status: 'pending',
      },
      {
        status: 'accepted',
      },
      {
        new: true,
      }
    );

    // Restore stock if the request could not be updated.
    if (!updatedRequest) {
      await Resource.updateOne(
        { _id: request.resource },
        { $inc: { availableQuantity: request.quantity } }
      );

      return res.status(409).json({
        success: false,
        message: 'This request has already been processed.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Request accepted successfully.',
      request: updatedRequest,
      remainingQuantity: updatedResource.availableQuantity,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// REJECT A RESOURCE REQUEST
export const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request ID.',
      });
    }

    const request = await ResourceRequest.findOneAndUpdate(
      {
        _id: id,
        owner: req.user._id,
        status: 'pending',
      },
      {
        status: 'rejected',
      },
      {
        new: true,
      }
    );

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Pending request not found or you are not authorized.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Request rejected successfully.',
      request,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};