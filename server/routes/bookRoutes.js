import express from 'express';
import {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  getMyListings,
  getBooksByCollege,
} from '../controllers/bookController.js';
import protect from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getBooks);
router.get('/college/:name', getBooksByCollege);

// Private routes (must be before /:id to avoid conflict)
router.get('/my-listings', protect, getMyListings);

router.post('/', protect, upload.array('images', 4), createBook);
router.get('/:id', getBookById);
router.put('/:id', protect, upload.array('images', 4), updateBook);
router.delete('/:id', protect, deleteBook);

export default router;
