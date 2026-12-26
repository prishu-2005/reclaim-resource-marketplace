import mongoose from 'mongoose';

const resourceRequestSchema = new mongoose.Schema(
  {
    resource: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resource',
      required: true,
    },

    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    quantity: {
      type: Number,
      required: [true, 'Requested quantity is required'],
      min: [0.01, 'Quantity must be greater than zero'],
    },

    message: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },

    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'completed'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

const ResourceRequest = mongoose.model(
  'ResourceRequest',
  resourceRequestSchema
);

export default ResourceRequest;