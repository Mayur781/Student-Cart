import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Search,
  MessageCircle,
  Shield,
  ArrowRight,
  Sparkles,
  Users,
  GraduationCap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { COLLEGES } from '../utils/helpers';

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: BookOpen,
      title: 'Buy & Sell Books',
      description:
        'List your used textbooks or find affordable ones from fellow students.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MessageCircle,
      title: 'Direct Chat',
      description:
        'Chat directly with buyers and sellers in real-time. No middleman.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Trusted Community',
      description:
        'Trade within your college network. Verified student marketplace.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Search,
      title: 'Smart Search',
      description:
        'Find books by title, author, category, or college. Filter by condition and price.',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  const stats = [
    { value: '6', label: 'Colleges' },
    { value: '100%', label: 'Free to Use' },
    { value: '0%', label: 'Commission' },
    { value: '24/7', label: 'Chat Support' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              Campus Book Marketplace
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-heading font-extrabold text-white leading-tight mb-6"
            >
              Buy & Sell Books{' '}
              <span className="gradient-text">With Students</span>{' '}
              From Your College
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-dark-400 max-w-2xl mx-auto mb-10 text-balance"
            >
              The student marketplace for second-hand textbooks. No commission,
              no middleman — just students helping students save money.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/books"
                className="btn-primary text-base flex items-center gap-2 !px-8 !py-4"
                id="hero-browse-btn"
              >
                <Search className="w-5 h-5" />
                Browse Books
                <ArrowRight className="w-4 h-4" />
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="btn-secondary text-base flex items-center gap-2 !px-8 !py-4"
                  id="hero-signup-btn"
                >
                  <Users className="w-5 h-5" />
                  Join for Free
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-dark-800/50 bg-dark-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-heading font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-dark-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              Everything You Need
            </h2>
            <p className="text-dark-400 max-w-xl mx-auto">
              A complete platform designed specifically for students to trade
              textbooks within their campus community.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card-hover p-6 text-center group"
              >
                <div
                  className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:shadow-lg transition-shadow duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-dark-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Colleges */}
      <section className="py-20 border-t border-dark-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              <GraduationCap className="w-10 h-10 inline mr-3 text-primary-400" />
              Supported Colleges
            </h2>
            <p className="text-dark-400">
              Currently available for students from these Pune colleges
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {COLLEGES.map((college, index) => (
              <motion.div
                key={college}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/books?college=${encodeURIComponent(college)}`}
                  className="glass-card-hover p-6 text-center block"
                  id={`college-${college.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                >
                  <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-primary-400" />
                  </div>
                  <span className="text-sm font-semibold text-dark-200">
                    {college}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative glass-card p-10 sm:p-16 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-purple-600/10" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
                Ready to Start Trading?
              </h2>
              <p className="text-dark-400 mb-8 max-w-lg mx-auto">
                Join the community, list your books, and connect with students
                who need them. It's completely free!
              </p>
              <Link
                to={isAuthenticated ? '/sell' : '/register'}
                className="btn-primary text-base inline-flex items-center gap-2 !px-8 !py-4"
                id="cta-btn"
              >
                {isAuthenticated ? 'Sell a Book' : 'Get Started Free'}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
