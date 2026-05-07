import User from '../models/User.js';
import { uploadToCloudinary } from '../utils/cloudinary.js';

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('wishlist');
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, college } = req.body;
    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (college) user.college = college;

    // Handle avatar upload
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'studentcart/avatars');
      user.avatar = result.secure_url;
    }

    await user.save();

    res.json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        college: user.college,
        phone: user.phone,
        avatar: user.avatar,
        wishlist: user.wishlist,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add book to wishlist
// @route   POST /api/users/wishlist/:bookId
// @access  Private
export const addToWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const bookId = req.params.bookId;

    if (user.wishlist.includes(bookId)) {
      return res.status(400).json({
        success: false,
        message: 'Book already in wishlist',
      });
    }

    user.wishlist.push(bookId);
    await user.save();
    await user.populate('wishlist');

    res.json({ success: true, wishlist: user.wishlist });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove book from wishlist
// @route   DELETE /api/users/wishlist/:bookId
// @access  Private
export const removeFromWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const bookId = req.params.bookId;

    user.wishlist = user.wishlist.filter((id) => id.toString() !== bookId);
    await user.save();
    await user.populate('wishlist');

    res.json({ success: true, wishlist: user.wishlist });
  } catch (error) {
    next(error);
  }
};

// @desc    Get wishlist
// @route   GET /api/users/wishlist
// @access  Private
export const getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'wishlist',
      populate: { path: 'seller', select: 'name college avatar' },
    });

    res.json({ success: true, wishlist: user.wishlist });
  } catch (error) {
    next(error);
  }
};
