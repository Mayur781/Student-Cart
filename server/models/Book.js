import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Book title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    author: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    condition: {
      type: String,
      required: [true, 'Condition is required'],
      enum: ['New', 'Like New', 'Good', 'Fair'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Engineering',
        'Medical',
        'Arts',
        'Science',
        'Commerce',
        'Law',
        'Management',
        'Stationary',
        'Other',
      ],
    },
    images: [
      {
        url: String,
        publicId: String, // Cloudinary public_id for deletion
      },
    ],
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    college: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['available', 'sold'],
      default: 'available',
    },
  },
  {
    timestamps: true,
  }
);

// Text index for search functionality
bookSchema.index({ title: 'text', author: 'text', description: 'text' });
bookSchema.index({ college: 1, status: 1 });
bookSchema.index({ category: 1 });
bookSchema.index({ seller: 1 });

const Book = mongoose.model('Book', bookSchema);
export default Book;
