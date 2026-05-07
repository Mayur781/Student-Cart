import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, Filter, SlidersHorizontal, X, ChevronDown,
} from 'lucide-react';
import BookCard from '../components/books/BookCard';
import Loader from '../components/common/Loader';
import { getBooks } from '../services/bookService';
import { addToWishlist, removeFromWishlist } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { COLLEGES, CATEGORIES, CONDITIONS } from '../utils/helpers';

const BrowseBooksPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, isAuthenticated, updateUser } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    condition: searchParams.get('condition') || '',
    college: searchParams.get('college') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'newest',
    page: 1,
  });

  useEffect(() => {
    fetchBooks();
  }, [filters]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const params = {};
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params[key] = value;
      });
      const { data } = await getBooks(params);
      setBooks(data.books);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
    if (value) {
      searchParams.set(key, value);
    } else {
      searchParams.delete(key);
    }
    setSearchParams(searchParams);
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      condition: '',
      college: '',
      minPrice: '',
      maxPrice: '',
      sort: 'newest',
      page: 1,
    });
    setSearchParams({});
  };

  const handleWishlistToggle = async (bookId) => {
    if (!isAuthenticated) return;
    try {
      const isWishlisted = user?.wishlist?.some(
        (w) => (w._id || w) === bookId
      );
      if (isWishlisted) {
        const { data } = await removeFromWishlist(bookId);
        updateUser({ ...user, wishlist: data.wishlist });
      } else {
        const { data } = await addToWishlist(bookId);
        updateUser({ ...user, wishlist: data.wishlist });
      }
    } catch (error) {
      console.error('Wishlist error:', error);
    }
  };

  const isWishlisted = (bookId) =>
    user?.wishlist?.some((w) => (w._id || w) === bookId);

  const hasActiveFilters =
    filters.category || filters.condition || filters.college || filters.minPrice || filters.maxPrice;

  return (
    <div className="page-container min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-heading font-bold text-white mb-2">
          Browse Books
        </h1>
        <p className="text-dark-400">
          Find affordable textbooks from students at your college
        </p>
      </motion.div>

      {/* Search & Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 mb-6"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              className="input-field !pl-11"
              placeholder="Search by title, author..."
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              id="search-input"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              className="input-field appearance-none cursor-pointer pr-10 min-w-[160px]"
              value={filters.sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
              id="sort-select"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400 pointer-events-none" />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary flex items-center gap-2 ${
              hasActiveFilters ? '!border-primary-500/50 !text-primary-400' : ''
            }`}
            id="filter-toggle-btn"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-primary-500" />
            )}
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-4 pt-4 border-t border-dark-700 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          >
            <div>
              <label className="input-label text-xs">Category</label>
              <select
                className="input-field text-sm"
                value={filters.category}
                onChange={(e) => updateFilter('category', e.target.value)}
                id="filter-category"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="input-label text-xs">Condition</label>
              <select
                className="input-field text-sm"
                value={filters.condition}
                onChange={(e) => updateFilter('condition', e.target.value)}
                id="filter-condition"
              >
                <option value="">Any Condition</option>
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>{cond}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="input-label text-xs">College</label>
              <select
                className="input-field text-sm"
                value={filters.college}
                onChange={(e) => updateFilter('college', e.target.value)}
                id="filter-college"
              >
                <option value="">All Colleges</option>
                {COLLEGES.map((college) => (
                  <option key={college} value={college}>{college}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="input-label text-xs">Min Price (₹)</label>
              <input
                type="number"
                className="input-field text-sm"
                placeholder="0"
                value={filters.minPrice}
                onChange={(e) => updateFilter('minPrice', e.target.value)}
                id="filter-min-price"
              />
            </div>

            <div>
              <label className="input-label text-xs">Max Price (₹)</label>
              <input
                type="number"
                className="input-field text-sm"
                placeholder="5000"
                value={filters.maxPrice}
                onChange={(e) => updateFilter('maxPrice', e.target.value)}
                id="filter-max-price"
              />
            </div>

            {hasActiveFilters && (
              <div className="sm:col-span-2 lg:col-span-5">
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors"
                  id="clear-filters-btn"
                >
                  <X className="w-4 h-4" />
                  Clear all filters
                </button>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Results */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader size="lg" text="Finding books..." />
        </div>
      ) : books.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="w-20 h-20 mx-auto mb-4 bg-dark-800 rounded-full flex items-center justify-center">
            <Search className="w-10 h-10 text-dark-500" />
          </div>
          <h3 className="text-xl font-heading font-semibold text-dark-300 mb-2">
            No books found
          </h3>
          <p className="text-dark-500 mb-4">
            Try adjusting your search or filters
          </p>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="btn-secondary text-sm">
              Clear Filters
            </button>
          )}
        </motion.div>
      ) : (
        <>
          <p className="text-sm text-dark-500 mb-4">
            Showing {books.length} of {pagination.total} books
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onWishlistToggle={isAuthenticated ? handleWishlistToggle : null}
                isWishlisted={isWishlisted(book._id)}
              />
            ))}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, page }))
                    }
                    className={`w-10 h-10 rounded-xl text-sm font-medium transition-all duration-200 ${
                      pagination.page === page
                        ? 'bg-primary-600 text-white'
                        : 'bg-dark-800 text-dark-400 hover:bg-dark-700 hover:text-white'
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BrowseBooksPage;
