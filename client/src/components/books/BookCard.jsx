import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MapPin } from 'lucide-react';
import { formatPrice, getConditionBadgeClass } from '../../utils/helpers';

const BookCard = ({ book, onWishlistToggle, isWishlisted = false }) => {
  const mainImage =
    book.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop';

  return (
    <motion.div
      className="glass-card-hover overflow-hidden group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={mainImage}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />

        {/* Condition Badge */}
        <div className="absolute top-3 left-3">
          <span className={getConditionBadgeClass(book.condition)}>
            {book.condition}
          </span>
        </div>

        {/* Wishlist Button */}
        {onWishlistToggle && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onWishlistToggle(book._id);
            }}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-dark-900/70 backdrop-blur-sm flex items-center justify-center hover:bg-dark-800 transition-all duration-200 group/heart"
            id={`wishlist-btn-${book._id}`}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted
                  ? 'text-red-500 fill-red-500'
                  : 'text-dark-300 group-hover/heart:text-red-400'
              }`}
            />
          </button>
        )}

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-primary-600/90 backdrop-blur-sm text-white text-sm font-bold px-3 py-1.5 rounded-lg">
            {formatPrice(book.price)}
          </span>
        </div>
      </div>

      {/* Content */}
      <Link to={`/books/${book._id}`} className="block p-4">
        <h3 className="text-white font-semibold text-base truncate mb-1 group-hover:text-primary-400 transition-colors">
          {book.title}
        </h3>
        <p className="text-dark-400 text-sm truncate mb-3">by {book.author}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-dark-500 text-xs">
            <MapPin className="w-3 h-3" />
            <span>{book.college}</span>
          </div>
          <span className="text-xs text-dark-500 bg-dark-800 px-2 py-1 rounded-md">
            {book.category}
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

export default BookCard;
