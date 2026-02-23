import React from 'react';
import { motion } from 'framer-motion';

const Navigation = ({ onMenuClick }) => {
  return (
    <motion.nav
      className="nav-minimal"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 2.5 }}
      data-testid="navigation"
    >
      <a href="/" className="nav-logo" data-testid="nav-logo">
        UA<span className="text-white/40">WORLDWIDE</span>
      </a>
      
      <button 
        className="nav-menu-btn"
        onClick={onMenuClick}
        data-testid="menu-toggle"
      >
        Menu
      </button>
    </motion.nav>
  );
};

export default Navigation;
