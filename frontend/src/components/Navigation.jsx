import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navigation = ({ onMenuClick }) => {
  const { cartCount, wishlistCount } = useCart();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex items-center justify-between ${
        isHomePage ? 'mix-blend-difference' : 'bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isHomePage ? 2.5 : 0 }}
      data-testid="navigation"
    >
      <Link to="/" className="nav-logo" data-testid="nav-logo">
        <span className="text-xl font-bold tracking-[0.1em] uppercase" style={{ fontFamily: 'Anton, sans-serif' }}>
          UA<span className="text-white/40">WORLDWIDE</span>
        </span>
      </Link>

      <div className="flex items-center gap-6">
        {/* Cart & Wishlist Icons */}
        <div className="flex items-center gap-4">
          <Link
            to="/wishlist"
            className="relative p-2 hover:opacity-60 transition-opacity"
            data-testid="nav-wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-white text-black text-xs flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="relative p-2 hover:opacity-60 transition-opacity"
            data-testid="nav-cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-white text-black text-xs flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            className="hidden md:block p-2 hover:opacity-60 transition-opacity"
            data-testid="nav-account"
          >
            <User className="w-5 h-5" />
          </Link>
        </div>

        {/* Menu Button */}
        <button
          className="nav-menu-btn text-xs tracking-[0.2em] uppercase relative py-1"
          onClick={onMenuClick}
          data-testid="menu-toggle"
        >
          Menu
        </button>
      </div>
    </motion.nav>
  );
};

export default Navigation;
