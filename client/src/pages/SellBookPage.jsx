import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, X, ImagePlus, BookOpen } from 'lucide-react';
import { createBook } from '../services/bookService';
import { CATEGORIES, CONDITIONS } from '../utils/helpers';

const SellBookPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', author: '', description: '', price: '', condition: '', category: '' });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 4);
    setImages(files);
    setPreviews(files.map(f => URL.createObjectURL(f)));
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!formData.condition || !formData.category) { setError('Please select condition and category'); return; }
    setIsSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
      images.forEach(img => fd.append('images', img));
      await createBook(fd);
      navigate('/books');
    } catch (err) { setError(err.response?.data?.message || 'Failed to create listing'); }
    finally { setIsSubmitting(false); }
  };

  const update = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  return (
    <div className="page-container min-h-screen max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-heading font-bold text-white">Sell an Item</h1>
            <p className="text-dark-400 text-sm">List your textbook or stationary for other students</p>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 sm:p-8">
        {error && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Images */}
          <div>
            <label className="input-label">Images (up to 4)</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {previews.map((p, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-dark-600">
                  <img src={p} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"><X className="w-4 h-4 text-white" /></button>
                </div>
              ))}
              {previews.length < 4 && (
                <label className="aspect-square rounded-xl border-2 border-dashed border-dark-600 hover:border-primary-500 flex flex-col items-center justify-center cursor-pointer transition-colors">
                  <ImagePlus className="w-8 h-8 text-dark-500 mb-1" />
                  <span className="text-xs text-dark-500">Add Photo</span>
                  <input type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
                </label>
              )}
            </div>
          </div>

          {/* Title & Author */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="input-label" htmlFor="sell-title">Title</label><input id="sell-title" className="input-field" placeholder="e.g. Engineering Mathematics" value={formData.title} onChange={e => update('title', e.target.value)} required /></div>
            <div><label className="input-label" htmlFor="sell-author">Author</label><input id="sell-author" className="input-field" placeholder="e.g. B.V. Ramana" value={formData.author} onChange={e => update('author', e.target.value)} required /></div>
          </div>

          {/* Description */}
          <div><label className="input-label" htmlFor="sell-desc">Description</label><textarea id="sell-desc" className="input-field min-h-[100px] resize-y" placeholder="Describe the book's condition, edition, any highlights or notes..." value={formData.description} onChange={e => update('description', e.target.value)} required /></div>

          {/* Price, Condition, Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label className="input-label" htmlFor="sell-price">Price (₹)</label><input id="sell-price" type="number" className="input-field" placeholder="250" min="0" value={formData.price} onChange={e => update('price', e.target.value)} required /></div>
            <div>
              <label className="input-label" htmlFor="sell-condition">Condition</label>
              <select id="sell-condition" className="input-field" value={formData.condition} onChange={e => update('condition', e.target.value)} required>
                <option value="">Select</option>
                {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label" htmlFor="sell-category">Category</label>
              <select id="sell-category" className="input-field" value={formData.category} onChange={e => update('category', e.target.value)} required>
                <option value="">Select</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full flex items-center justify-center gap-2" id="sell-submit-btn">
            {isSubmitting ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Upload className="w-5 h-5" /> Publish Listing</>}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default SellBookPage;
