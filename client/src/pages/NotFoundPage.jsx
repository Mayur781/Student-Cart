import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';

const NotFoundPage = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
      <h1 className="text-8xl font-heading font-extrabold gradient-text mb-4">404</h1>
      <h2 className="text-2xl font-heading font-bold text-white mb-2">Page Not Found</h2>
      <p className="text-dark-400 mb-8">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn-primary inline-flex items-center gap-2"><Home className="w-5 h-5" /> Go Home</Link>
    </motion.div>
  </div>
);

export default NotFoundPage;
