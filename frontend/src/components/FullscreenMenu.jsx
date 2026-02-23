import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { categories } from '../data/products';

const menuSections = [
  { label: 'Home', path: '/', section: 'hero' },
  { label: 'Shop', path: '/shop', section: null },
  { label: 'Lookbook', path: '/lookbook', section: null },
  { label: 'About', path: '/about', section: null },
  { label: 'Contact', path: '/contact', section: null },
];

const FullscreenMenu = ({ onNavigate, onClose }) => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.4 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleNavigation = (item) => {
    if (item.path === '/' && item.section) {
      onNavigate(item.section);
    } else {
      navigate(item.path);
      onClose();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-[#0a0a0a] z-[200] overflow-y-auto"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      data-testid="fullscreen-menu"
    >
      {/* Close Button */}
      <motion.button
        className="absolute top-6 right-6 md:right-12 text-white/60 hover:text-white transition-colors z-10"
        onClick={onClose}
        initial={{ opacity: 0, rotate: -90 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ delay: 0.5 }}
        data-testid="close-menu"
      >
        <X size={32} />
      </motion.button>

      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Main Navigation */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-16 py-24 lg:py-16">
          <nav className="flex flex-col gap-2">
            {menuSections.map((item, index) => (
              <motion.button
                key={item.label}
                className="menu-item text-left text-4xl md:text-6xl lg:text-7xl"
                variants={itemVariants}
                onClick={() => handleNavigation(item)}
                data-testid={`menu-item-${item.label.toLowerCase()}`}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>
        </div>

        {/* Categories Sidebar */}
        <motion.div
          className="lg:w-96 bg-white/5 px-8 md:px-16 py-12 lg:py-16 lg:flex lg:flex-col lg:justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-white/40 block mb-6">
            Categories
          </span>
          <ul className="space-y-3">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/category/${category.slug}`}
                  onClick={onClose}
                  className="text-lg text-white/60 hover:text-white transition-colors block py-1"
                  data-testid={`menu-category-${category.slug}`}
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 pt-8 border-t border-white/10">
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
              Help
            </span>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" onClick={onClose} className="text-sm text-white/60 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/size-guide" onClick={onClose} className="text-sm text-white/60 hover:text-white transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={onClose} className="text-sm text-white/60 hover:text-white transition-colors">
                  Journal
                </Link>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Footer Info */}
      <motion.div
        className="absolute bottom-6 left-8 md:left-16 flex flex-col gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <span className="text-xs tracking-[0.2em] text-white/40 uppercase">
          Los Angeles, CA
        </span>
        <a href="mailto:hello@uaworldwide.com" className="text-xs tracking-[0.2em] text-white/40 hover:text-white transition-colors">
          hello@uaworldwide.com
        </a>
      </motion.div>

      {/* Social Links */}
      <motion.div
        className="absolute bottom-6 right-8 md:right-16 lg:right-[420px] flex gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <a href="#" className="text-xs tracking-[0.2em] text-white/40 hover:text-white transition-colors uppercase">
          Instagram
        </a>
        <a href="#" className="text-xs tracking-[0.2em] text-white/40 hover:text-white transition-colors uppercase">
          Twitter
        </a>
      </motion.div>
    </motion.div>
  );
};

export default FullscreenMenu;
