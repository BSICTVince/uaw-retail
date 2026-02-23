import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories } from '../../data/products';

const Sidebar = () => {
  const location = useLocation();
  
  const sidebarVariants = {
    hidden: { x: '-100%', opacity: 0 },
    visible: {
      x: '0%',
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -30, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const isActive = (path) => location.pathname === path;

  return (
    <motion.aside
      className="fixed left-0 top-0 h-full w-64 lg:w-80 bg-white/95 backdrop-blur-xl border-r border-black/5 z-40 hidden md:flex flex-col"
      initial="hidden"
      animate="visible"
      variants={sidebarVariants}
      data-testid="sidebar"
    >
      {/* Logo */}
      <motion.div 
        className="p-8 border-b border-black/5"
        variants={itemVariants}
      >
        <Link to="/" data-testid="sidebar-logo">
          <h1 className="text-2xl font-bold tracking-tighter uppercase" style={{ fontFamily: 'Anton, sans-serif' }}>
            UA<span className="text-black/40">WORLDWIDE</span>
          </h1>
        </Link>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 p-8 overflow-y-auto">
        <motion.div variants={itemVariants}>
          <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4 block">
            Categories
          </span>
        </motion.div>
        
        <ul className="space-y-1">
          {categories.map((category, index) => (
            <motion.li 
              key={category.id}
              variants={itemVariants}
              custom={index}
            >
              <Link
                to={`/category/${category.slug}`}
                className={`category-link block ${isActive(`/category/${category.slug}`) ? 'active' : ''}`}
                data-testid={`category-link-${category.slug}`}
              >
                {category.name}
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.div variants={itemVariants} className="mt-12">
          <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4 block">
            Explore
          </span>
        </motion.div>
        
        <ul className="space-y-1">
          <motion.li variants={itemVariants}>
            <Link
              to="/shop"
              className={`category-link block ${isActive('/shop') ? 'active' : ''}`}
              data-testid="nav-shop"
            >
              All Products
            </Link>
          </motion.li>
          <motion.li variants={itemVariants}>
            <Link
              to="/lookbook"
              className={`category-link block ${isActive('/lookbook') ? 'active' : ''}`}
              data-testid="nav-lookbook"
            >
              Lookbook
            </Link>
          </motion.li>
          <motion.li variants={itemVariants}>
            <Link
              to="/blog"
              className={`category-link block ${isActive('/blog') ? 'active' : ''}`}
              data-testid="nav-blog"
            >
              Journal
            </Link>
          </motion.li>
        </ul>
      </nav>

      {/* Footer Links */}
      <motion.div 
        className="p-8 border-t border-black/5"
        variants={itemVariants}
      >
        <ul className="space-y-2 text-sm">
          <li>
            <Link to="/about" className="text-black/60 hover:text-black transition-colors" data-testid="nav-about">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-black/60 hover:text-black transition-colors" data-testid="nav-contact">
              Contact
            </Link>
          </li>
          <li>
            <Link to="/faq" className="text-black/60 hover:text-black transition-colors" data-testid="nav-faq">
              FAQ
            </Link>
          </li>
          <li>
            <Link to="/size-guide" className="text-black/60 hover:text-black transition-colors" data-testid="nav-size-guide">
              Size Guide
            </Link>
          </li>
        </ul>
      </motion.div>
    </motion.aside>
  );
};

export default Sidebar;
