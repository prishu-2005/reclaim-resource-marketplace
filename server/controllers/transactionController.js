import mongoose from 'mongoose';
import ResourceRequest from '../models/ResourceRequest.js';

// GET USER TRANSACTION HISTORY
const getTransactions = async (req, res) => {
  try {
    const userId = req.user._id;

    const transactions = await ResourceRequest.find({
      $or: [
        { owner: userId },
        { requester: userId },
      ],
      status: {
        $in: ['accepted', 'completed'],
      },
    })
      .populate('resource', 'title category location unit')
      .populate('requester', 'name email')
      .populate('owner', 'name email')
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions,
    });

  } catch (error) {
    console.error('Transaction history error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to load transaction history.',
    });
  }
};

// MARK TRANSACTION AS COMPLETED
const completeTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid transaction ID.',
      });
    }

    const transaction = await ResourceRequest.findOneAndUpdate(
      {
        _id: id,
        $or: [
          { owner: userId },
          { requester: userId },
        ],
        status: 'accepted',
      },
      {
        $set: { status: 'completed' },
      },
      {
        new: true,
      }
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Accepted transaction not found or already completed.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction marked as completed!',
      transaction,
    });

  } catch (error) {
    console.error('Complete transaction error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to complete transaction.',
    });
  }
};

export {
  getTransactions,
  completeTransaction,
};