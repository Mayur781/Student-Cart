import express from 'express';
import {
  getProfile,
  updateProfile,
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} from '../controllers/userController.js';
import protect from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.use(protect); // All user routes require authentication

router.get('/profile', getProfile);
router.put('/profile', upload.single('avatar'), updateProfile);
router.get('/wishlist', getWishlist);
router.post('/wishlist/:bookId', addToWishlist);
router.delete('/wishlist/:bookId', removeFromWishlist);

export default router;
