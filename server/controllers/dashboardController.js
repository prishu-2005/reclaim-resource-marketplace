import Resource from '../models/Resource.js';
import ResourceRequest from '../models/ResourceRequest.js';

// GET DASHBOARD STATISTICS
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [
      totalListings,
      availableListings,
      receivedRequests,
      sentRequests,
      acceptedRequests,
      completedTransactions,
    ] = await Promise.all([
      Resource.countDocuments({ owner: userId }),

      Resource.countDocuments({
        owner: userId,
        status: 'available',
        availableQuantity: { $gt: 0 },
      }),

      ResourceRequest.countDocuments({ owner: userId }),

      ResourceRequest.countDocuments({ requester: userId }),

      ResourceRequest.countDocuments({
        $or: [
          { owner: userId },
          { requester: userId },
        ],
        status: 'accepted',
      }),

      ResourceRequest.countDocuments({
        $or: [
          { owner: userId },
          { requester: userId },
        ],
        status: 'completed',
      }),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalListings,
        availableListings,
        receivedRequests,
        sentRequests,
        acceptedRequests,
        completedTransactions,
      },
    });

  } catch (error) {
    console.error('Dashboard statistics error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to load dashboard statistics.',
    });
  }
};

export { getDashboardStats };