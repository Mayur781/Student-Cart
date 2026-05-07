import { Link } from 'react-router-dom';
import { ShoppingBag, Github, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-dark-800/50 bg-dark-950/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-heading font-bold gradient-text">
                Student Cart
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed max-w-sm">
              The student marketplace for buying and selling second-hand books.
              Connect with students from your college and save on textbooks.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-dark-200 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/books"
                  className="text-sm text-dark-400 hover:text-primary-400 transition-colors"
                >
                  Browse Books
                </Link>
              </li>
              <li>
                <Link
                  to="/sell"
                  className="text-sm text-dark-400 hover:text-primary-400 transition-colors"
                >
                  Sell a Book
                </Link>
              </li>
              <li>
                <Link
                  to="/chats"
                  className="text-sm text-dark-400 hover:text-primary-400 transition-colors"
                >
                  Messages
                </Link>
              </li>
            </ul>
          </div>

          {/* Colleges */}
          <div>
            <h3 className="text-sm font-semibold text-dark-200 uppercase tracking-wider mb-4">
              Colleges
            </h3>
            <ul className="space-y-2">
              {['AVCOE', 'JSPM', 'PCCOE', 'COEP', 'MIT-WPU', 'DY Patil'].map(
                (college) => (
                  <li key={college}>
                    <Link
                      to={`/books?college=${encodeURIComponent(college)}`}
                      className="text-sm text-dark-400 hover:text-primary-400 transition-colors"
                    >
                      {college}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-dark-800/50 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500">
            © {new Date().getFullYear()} Student Cart. Built with{' '}
            <Heart className="w-3 h-3 inline text-red-500 fill-red-500" /> for
            students.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-dark-500 hover:text-dark-300 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-dark-500 hover:text-dark-300 transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
