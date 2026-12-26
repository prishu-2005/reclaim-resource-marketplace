import User from '../models/User.js';

// GET USER PROFILE
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully.',
      user,
    });

  } catch (error) {
    console.error('Get profile error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve profile.',
    });
  }
};


// UPDATE USER PROFILE
export const updateProfile = async (req, res) => {
  try {
    const { name, phone, location } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 50) {
        return res.status(400).json({
          success: false,
          message: 'Name must be between 2 and 50 characters.',
        });
      }

      user.name = name.trim();
    }

    if (phone !== undefined) {
      if (typeof phone !== 'string' || phone.length > 20) {
        return res.status(400).json({
          success: false,
          message: 'Please enter a valid phone number.',
        });
      }

      user.phone = phone.trim();
    }

    if (location !== undefined) {
      if (typeof location !== 'string' || location.length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Location must not exceed 100 characters.',
        });
      }

      user.location = location.trim();
    }

    const updatedUser = await user.save();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully!',
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        phone: updatedUser.phone,
        location: updatedUser.location,
        profileImage: updatedUser.profileImage,
      },
    });

  } catch (error) {
    console.error('Update profile error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to update profile.',
    });
  }
};