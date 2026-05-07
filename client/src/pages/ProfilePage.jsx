import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Phone, GraduationCap, Edit3, BookOpen, Trash2 } from 'lucide-react';
import Loader from '../components/common/Loader';
import { useAuth } from '../context/AuthContext';
import { getMyListings, deleteBook } from '../services/bookService';
import { updateProfile } from '../services/userService';
import { formatPrice, getConditionBadgeClass, COLLEGES, getDefaultAvatar } from '../utils/helpers';
import Modal from '../components/common/Modal';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', college: '' });
  const [saving, setSaving] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);

  useEffect(() => { fetchListings(); }, []);
  useEffect(() => { if (user) setForm({ name: user.name || '', phone: user.phone || '', college: user.college || '' }); }, [user]);

  const fetchListings = async () => {
    try { const { data } = await getMyListings(); setListings(data.books); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('phone', form.phone);
      fd.append('college', form.college);
      const { data } = await updateProfile(fd);
      updateUser(data.user);
      setEditMode(false);
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  const handleDelete = async (bookId) => {
    try { await deleteBook(bookId); setListings(prev => prev.filter(b => b._id !== bookId)); setDeleteModal(null); }
    catch (e) { console.error(e); }
  };

  return (
    <div className="page-container min-h-screen max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Profile Card */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {user?.avatar ? <img src={user.avatar} alt="" className="w-full h-full rounded-full object-cover" /> : getDefaultAvatar(user?.name)}
            </div>
            <div className="flex-1 text-center sm:text-left">
              {editMode ? (
                <div className="space-y-3 max-w-sm">
                  <input className="input-field" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name" />
                  <input className="input-field" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Phone" />
                  <select className="input-field" value={form.college} onChange={e => setForm({...form, college: e.target.value})}>
                    {COLLEGES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <div className="flex gap-2">
                    <button onClick={handleSave} disabled={saving} className="btn-primary text-sm !py-2">{saving ? 'Saving...' : 'Save'}</button>
                    <button onClick={() => setEditMode(false)} className="btn-secondary text-sm !py-2">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-heading font-bold text-white mb-1">{user?.name}</h1>
                  <div className="flex flex-col sm:flex-row gap-3 text-sm text-dark-400">
                    <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{user?.email}</span>
                    <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4" />{user?.college}</span>
                    {user?.phone && <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{user.phone}</span>}
                  </div>
                  <button onClick={() => setEditMode(true)} className="mt-3 btn-ghost text-sm flex items-center gap-1" id="edit-profile-btn"><Edit3 className="w-4 h-4" /> Edit Profile</button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* My Listings */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2"><BookOpen className="w-5 h-5 text-primary-400" /> My Listings</h2>
            <Link to="/sell" className="btn-primary text-sm !py-2 !px-4">+ New Listing</Link>
          </div>

          {loading ? <Loader text="Loading listings..." /> : listings.length === 0 ? (
            <div className="glass-card p-10 text-center"><BookOpen className="w-12 h-12 text-dark-600 mx-auto mb-3" /><p className="text-dark-400">No listings yet</p><Link to="/sell" className="btn-primary text-sm mt-4 inline-block">Sell Your First Book</Link></div>
          ) : (
            <div className="space-y-3">
              {listings.map(book => (
                <motion.div key={book._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-4 flex gap-4 items-center">
                  <img src={book.images?.[0]?.url || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=100&fit=crop'} alt="" className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <Link to={`/books/${book._id}`} className="font-medium text-white hover:text-primary-400 truncate block">{book.title}</Link>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold gradient-text">{formatPrice(book.price)}</span>
                      <span className={`${getConditionBadgeClass(book.condition)} !text-[10px] !px-2`}>{book.condition}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${book.status === 'available' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>{book.status}</span>
                    </div>
                  </div>
                  <button onClick={() => setDeleteModal(book._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-dark-400 hover:text-red-400 transition-colors" id={`delete-${book._id}`}><Trash2 className="w-5 h-5" /></button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Listing">
        <p className="text-dark-400 mb-4">Are you sure? This action cannot be undone.</p>
        <div className="flex gap-2 justify-end">
          <button onClick={() => setDeleteModal(null)} className="btn-secondary text-sm">Cancel</button>
          <button onClick={() => handleDelete(deleteModal)} className="bg-red-600 text-white font-semibold px-4 py-2 rounded-xl hover:bg-red-500 transition-colors text-sm">Delete</button>
        </div>
      </Modal>
    </div>
  );
};

export default ProfilePage;
