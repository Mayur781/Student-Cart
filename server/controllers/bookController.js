import Book from '../models/Book.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinary.js';

// @desc    Create a new book listing
// @route   POST /api/books
// @access  Private
export const createBook = async (req, res, next) => {
  try {
    const { title, author, description, price, condition, category } = req.body;

    // Upload images to Cloudinary
    const images = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, 'studentcart/books');
        images.push({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    }

    const book = await Book.create({
      title,
      author,
      description,
      price: Number(price),
      condition,
      category,
      images,
      seller: req.user._id,
      college: req.user.college,
    });

    await book.populate('seller', 'name email college avatar');

    res.status(201).json({
      success: true,
      book,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all books with filters and search
// @route   GET /api/books
// @access  Public
export const getBooks = async (req, res, next) => {
  try {
    const {
      search,
      category,
      condition,
      college,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 12,
    } = req.query;

    const query = { status: 'available' };

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Filters
    if (category) query.category = category;
    if (condition) query.condition = condition;
    if (college) query.college = college;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Sort options
    let sortOption = { createdAt: -1 }; // Default: newest first
    if (sort === 'price_asc') sortOption = { price: 1 };
    else if (sort === 'price_desc') sortOption = { price: -1 };
    else if (sort === 'oldest') sortOption = { createdAt: 1 };

    const skip = (Number(page) - 1) * Number(limit);

    const [books, total] = await Promise.all([
      Book.find(query)
        .sort(sortOption)
        .skip(skip)
        .limit(Number(limit))
        .populate('seller', 'name college avatar'),
      Book.countDocuments(query),
    ]);

    res.json({
      success: true,
      books,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
export const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate(
      'seller',
      'name email college avatar phone'
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    res.json({
      success: true,
      book,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a book listing
// @route   PUT /api/books/:id
// @access  Private (owner only)
export const updateBook = async (req, res, next) => {
  try {
    let book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    // Check ownership
    if (book.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this listing',
      });
    }

    const { title, author, description, price, condition, category, status } = req.body;

    // Upload new images if provided
    if (req.files && req.files.length > 0) {
      // Delete old images from Cloudinary
      for (const img of book.images) {
        if (img.publicId) {
          await deleteFromCloudinary(img.publicId);
        }
      }

      // Upload new images
      const images = [];
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, 'studentcart/books');
        images.push({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
      book.images = images;
    }

    if (title) book.title = title;
    if (author) book.author = author;
    if (description) book.description = description;
    if (price) book.price = Number(price);
    if (condition) book.condition = condition;
    if (category) book.category = category;
    if (status) book.status = status;

    await book.save();
    await book.populate('seller', 'name email college avatar');

    res.json({
      success: true,
      book,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a book listing
// @route   DELETE /api/books/:id
// @access  Private (owner only)
export const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    if (book.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this listing',
      });
    }

    // Delete images from Cloudinary
    for (const img of book.images) {
      if (img.publicId) {
        await deleteFromCloudinary(img.publicId);
      }
    }

    await Book.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Listing deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user's listings
// @route   GET /api/books/my-listings
// @access  Private
export const getMyListings = async (req, res, next) => {
  try {
    const books = await Book.find({ seller: req.user._id })
      .sort({ createdAt: -1 })
      .populate('seller', 'name college avatar');

    res.json({
      success: true,
      books,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get books by college
// @route   GET /api/books/college/:name
// @access  Public
export const getBooksByCollege = async (req, res, next) => {
  try {
    const books = await Book.find({
      college: req.params.name,
      status: 'available',
    })
      .sort({ createdAt: -1 })
      .populate('seller', 'name college avatar');

    res.json({
      success: true,
      books,
    });
  } catch (error) {
    next(error);
  }
};
