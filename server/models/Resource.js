import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Resource title is required'],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    description: {
      type: String,
      required: [true, 'Resource description is required'],
      trim: true,
      minlength: 10,
      maxlength: 1000,
    },

    category: {
      type: String,
      required: [true, 'Resource category is required'],
      enum: [
        'electronics',
        'furniture',
        'textiles',
        'plastic',
        'metal',
        'wood',
        'paper',
        'construction',
        'packaging',
        'other',
      ],
    },

    quantity: {
      type: Number,
      required: [true, 'Resource quantity is required'],
      min: [0.01, 'Quantity must be greater than zero'],
    },

    availableQuantity: {
      type: Number,
      required: true,
      min: 0,
    },

    unit: {
      type: String,
      required: [true, 'Quantity unit is required'],
      enum: ['kg', 'tonnes', 'pieces', 'litres', 'boxes', 'metres'],
    },

    condition: {
      type: String,
      required: [true, 'Resource condition is required'],
      enum: ['new', 'good', 'usable', 'needs_repair'],
    },

    location: {
      type: String,
      required: [true, 'Resource location is required'],
      trim: true,
      maxlength: 100,
    },

    images: {
      type: [String],
      default: [],
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    status: {
      type: String,
      enum: ['available', 'unavailable'],
      default: 'available',
    },
  },
  {
    timestamps: true,
  }
);

const Resource = mongoose.model('Resource', resourceSchema);

export default Resource;