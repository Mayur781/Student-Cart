import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, MessageCircle, MapPin, Calendar, Tag, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import Loader from '../components/common/Loader';
import { getBookById } from '../services/bookService';
import { createChat } from '../services/chatService';
import { addToWishlist, removeFromWishlist } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { formatPrice, getConditionBadgeClass, formatDate, getDefaultAvatar } from '../utils/helpers';

const BookDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, updateUser } = useAuth();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => { fetchBook(); }, [id]);

  const fetchBook = async () => {
    try { const { data } = await getBookById(id); setBook(data.book); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleChat = async () => {
    if (!isAuthenticated) return navigate('/login');
    setChatLoading(true);
    try {
      const { data } = await createChat(book.seller._id, book._id);
      navigate(`/chats?active=${data.chat._id}`);
    } catch (e) { console.error(e); }
    finally { setChatLoading(false); }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) return navigate('/login');
    try {
      const isW = user?.wishlist?.some(w => (w._id || w) === book._id);
      const { data } = isW ? await removeFromWishlist(book._id) : await addToWishlist(book._id);
      updateUser({ ...user, wishlist: data.wishlist });
    } catch (e) { console.error(e); }
  };

  const isWish = user?.wishlist?.some(w => (w._id || w) === book?._id);
  const isOwner = user?._id === book?.seller?._id;
  const images = book?.images?.length > 0 ? book.images.map(i => i.url) : ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&fit=crop'];

  if (loading) return <div className="flex justify-center items-center min-h-[60vh]"><Loader size="lg" text="Loading..." /></div>;
  if (!book) return <div className="page-container text-center py-20"><h2 className="text-2xl font-heading font-bold text-dark-300 mb-4">Book Not Found</h2><Link to="/books" className="btn-primary">Browse Books</Link></div>;

  return (
    <div className="page-container min-h-screen">
      <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => navigate(-1)} className="flex items-center gap-2 text-dark-400 hover:text-white mb-6" id="back-btn">
        <ArrowLeft className="w-5 h-5" /> Back
      </motion.button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="relative glass-card overflow-hidden aspect-[4/3]">
            <img src={images[currentImage]} alt={book.title} className="w-full h-full object-cover" />
            {images.length > 1 && (<>
              <button onClick={() => setCurrentImage(p => p === 0 ? images.length - 1 : p - 1)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-900/70 backdrop-blur-sm flex items-center justify-center"><ChevronLeft className="w-5 h-5 text-white" /></button>
              <button onClick={() => setCurrentImage(p => p === images.length - 1 ? 0 : p + 1)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-900/70 backdrop-blur-sm flex items-center justify-center"><ChevronRight className="w-5 h-5 text-white" /></button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">{images.map((_, i) => <button key={i} onClick={() => setCurrentImage(i)} className={`w-2.5 h-2.5 rounded-full ${currentImage === i ? 'bg-white w-6' : 'bg-white/40'}`} />)}</div>
            </>)}
          </div>
          {images.length > 1 && <div className="flex gap-2 mt-3">{images.map((img, i) => <button key={i} onClick={() => setCurrentImage(i)} className={`w-20 h-16 rounded-lg overflow-hidden border-2 ${currentImage === i ? 'border-primary-500' : 'border-dark-700 opacity-60 hover:opacity-100'}`}><img src={img} alt="" className="w-full h-full object-cover" /></button>)}</div>}
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{book.title}</h1>
              <span className={getConditionBadgeClass(book.condition)}>{book.condition}</span>
            </div>
            <p className="text-dark-400 text-lg mb-4">by {book.author}</p>
            <div className="text-3xl font-heading font-bold gradient-text">{formatPrice(book.price)}</div>
          </div>
          <div className="glass-card p-4 space-y-3">
            <div className="flex items-center gap-3 text-dark-300"><Tag className="w-5 h-5 text-primary-400" /><span>Category: <strong className="text-white">{book.category}</strong></span></div>
            <div className="flex items-center gap-3 text-dark-300"><MapPin className="w-5 h-5 text-primary-400" /><span>College: <strong className="text-white">{book.college}</strong></span></div>
            <div className="flex items-center gap-3 text-dark-300"><Calendar className="w-5 h-5 text-primary-400" /><span>Listed: <strong className="text-white">{formatDate(book.createdAt)}</strong></span></div>
            <div className="flex items-center gap-3 text-dark-300"><BookOpen className="w-5 h-5 text-primary-400" /><span>Status: <strong className={book.status === 'available' ? 'text-emerald-400' : 'text-red-400'}>{book.status === 'available' ? 'Available' : 'Sold'}</strong></span></div>
          </div>
          <div><h2 className="text-lg font-heading font-semibold text-white mb-2">Description</h2><p className="text-dark-400 leading-relaxed">{book.description}</p></div>
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-3">Seller</h3>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                {book.seller?.avatar ? <img src={book.seller.avatar} alt="" className="w-full h-full rounded-full object-cover" /> : getDefaultAvatar(book.seller?.name)}
              </div>
              <div><p className="font-medium text-white">{book.seller?.name}</p><p className="text-sm text-dark-400">{book.seller?.college}</p></div>
            </div>
          </div>
          {!isOwner && book.status === 'available' && (
            <div className="flex gap-3">
              <button onClick={handleChat} disabled={chatLoading} className="btn-primary flex-1 flex items-center justify-center gap-2" id="chat-with-seller-btn">
                {chatLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><MessageCircle className="w-5 h-5" /> Chat with Seller</>}
              </button>
              <button onClick={handleWishlist} className={`btn-secondary flex items-center gap-2 ${isWish ? '!border-red-500/50 !text-red-400' : ''}`} id="detail-wishlist-btn">
                <Heart className={`w-5 h-5 ${isWish ? 'fill-red-500 text-red-500' : ''}`} />{isWish ? 'Saved' : 'Save'}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default BookDetailPage;
