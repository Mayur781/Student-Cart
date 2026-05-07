import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Trash2 } from 'lucide-react';
import BookCard from '../components/books/BookCard';
import Loader from '../components/common/Loader';
import { useAuth } from '../context/AuthContext';
import { getWishlist, removeFromWishlist } from '../services/userService';

const WishlistPage = () => {
  const { user, updateUser } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchWishlist(); }, []);

  const fetchWishlist = async () => {
    try { const { data } = await getWishlist(); setBooks(data.wishlist || []); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleRemove = async (bookId) => {
    try {
      const { data } = await removeFromWishlist(bookId);
      updateUser({ ...user, wishlist: data.wishlist });
      setBooks(prev => prev.filter(b => b._id !== bookId));
    } catch (e) { console.error(e); }
  };

  return (
    <div className="page-container min-h-screen">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-white flex items-center gap-3"><Heart className="w-8 h-8 text-red-500 fill-red-500" /> My Wishlist</h1>
        <p className="text-dark-400 mt-1">Books you've saved for later</p>
      </motion.div>

      {loading ? <div className="flex justify-center py-20"><Loader size="lg" text="Loading wishlist..." /></div> : books.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <Heart className="w-16 h-16 text-dark-600 mx-auto mb-4" />
          <h3 className="text-xl font-heading font-semibold text-dark-300 mb-2">Your wishlist is empty</h3>
          <p className="text-dark-500 mb-4">Browse books and save the ones you like</p>
          <Link to="/books" className="btn-primary">Browse Books</Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map(book => <BookCard key={book._id} book={book} onWishlistToggle={handleRemove} isWishlisted={true} />)}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
