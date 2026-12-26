import Resource from '../models/Resource.js';
import { getMatchedResources } from '../services/matchingService.js';

// GET MATCHED RESOURCES
const getMatches = async (req, res) => {
  try {
    const { category, location, quantity, condition } = req.body;

    // Validate quantity
    if (
      quantity !== undefined &&
      (Number(quantity) <= 0 || !Number.isFinite(Number(quantity)))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be greater than zero.',
      });
    }

    // User preferences
    const preferences = {
      category: category || '',
      location: location || '',
      quantity: quantity ? Number(quantity) : 0,
      condition: condition || '',
    };

    // Get available resources from MongoDB
    const resources = await Resource.find({
      status: 'available',
      availableQuantity: { $gt: 0 },
    }).populate('owner', 'name email role location');

    // Calculate matching scores
    const matchedResources = getMatchedResources(
      resources,
      preferences
    );

    res.status(200).json({
      success: true,
      count: matchedResources.length,
      matches: matchedResources,
    });

  } catch (error) {
    console.error('Matching error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to find matching resources.',
    });
  }
};

export { getMatches };