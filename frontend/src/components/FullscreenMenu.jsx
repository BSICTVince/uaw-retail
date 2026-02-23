import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const menuItems = [
  { label: 'Home', section: 'hero' },
  { label: 'Manifesto', section: 'manifesto' },
  { label: 'Collection', section: 'collection' },
  { label: 'Lookbook', section: 'lookbook' },
  { label: 'Contact', section: 'contact' },
];

const FullscreenMenu = ({ sections, onNavigate, onClose }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <motion.div
      className="fullscreen-menu"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      data-testid="fullscreen-menu"
    >
      {/* Close Button */}
      <motion.button
        className="absolute top-8 right-8 md:right-12 text-white/60 hover:text-white transition-colors"
        onClick={onClose}
        initial={{ opacity: 0, rotate: -90 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ delay: 0.5 }}
        data-testid="close-menu"
      >
        <X size={32} />
      </motion.button>

      {/* Menu Items */}
      <nav className="flex flex-col gap-2 md:gap-4">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.section}
            className="menu-item text-left"
            variants={itemVariants}
            onClick={() => onNavigate(index)}
            data-testid={`menu-item-${item.section}`}
          >
            {item.label}
          </motion.button>
        ))}
      </nav>

      {/* Footer Info */}
      <motion.div
        className="absolute bottom-8 left-8 md:left-12 flex flex-col gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="text-xs tracking-[0.2em] text-white/40 uppercase">
          <p>Los Angeles, CA</p>
          <p className="mt-1">hello@uaworldwide.com</p>
        </div>
      </motion.div>

      {/* Social Links */}
      <motion.div
        className="absolute bottom-8 right-8 md:right-12 flex gap-6"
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
