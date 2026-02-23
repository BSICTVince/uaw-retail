import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Heart, Menu, X, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { categories } from '../../data/products';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, wishlistCount } = useCart();

  const menuVariants = {
    hidden: { x: '100%' },
    visible: {
      x: '0%',
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      x: '100%',
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const itemVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <>
      {/* Desktop Header - Only shows on desktop alongside sidebar */}
      <header className="fixed top-0 right-0 left-0 md:left-64 lg:left-80 z-30 bg-white/95 backdrop-blur-xl border-b border-black/5">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Mobile Logo */}
          <Link to="/" className="md:hidden" data-testid="mobile-logo">
            <h1 className="text-xl font-bold tracking-tighter uppercase" style={{ fontFamily: 'Anton, sans-serif' }}>
              UA<span className="text-black/40">WORLDWIDE</span>
            </h1>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-2 border-2 border-black/10 focus:border-black bg-transparent text-sm font-medium transition-colors outline-none"
                data-testid="search-input"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 hover:bg-black/5 transition-colors"
              data-testid="mobile-search-btn"
            >
              <Search className="w-5 h-5" />
            </button>
            
            <Link
              to="/wishlist"
              className="relative p-2 hover:bg-black/5 transition-colors"
              data-testid="wishlist-btn"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white text-xs flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>
            
            <Link
              to="/cart"
              className="relative p-2 hover:bg-black/5 transition-colors"
              data-testid="cart-btn"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white text-xs flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              className="hidden md:flex p-2 hover:bg-black/5 transition-colors"
              data-testid="account-btn"
            >
              <User className="w-5 h-5" />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 hover:bg-black/5 transition-colors"
              data-testid="mobile-menu-btn"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/20 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-50 md:hidden"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              data-testid="mobile-menu"
            >
              <div className="flex items-center justify-between p-6 border-b border-black/5">
                <span className="text-xs font-mono uppercase tracking-widest text-black/40">Menu</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-black/5 transition-colors"
                  data-testid="close-menu-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="p-6">
                <ul className="space-y-4">
                  {categories.map((category, i) => (
                    <motion.li
                      key={category.id}
                      custom={i}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Link
                        to={`/category/${category.slug}`}
                        className="mobile-menu-link block py-2"
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`mobile-category-${category.slug}`}
                      >
                        {category.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <div className="border-t border-black/5 mt-8 pt-8">
                  <ul className="space-y-4">
                    {['Shop', 'Lookbook', 'About', 'Contact', 'Account'].map((item, i) => (
                      <motion.li
                        key={item}
                        custom={i + categories.length}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        <Link
                          to={`/${item.toLowerCase()}`}
                          className="text-lg font-medium uppercase tracking-wider text-black/60 hover:text-black transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                          data-testid={`mobile-nav-${item.toLowerCase()}`}
                        >
                          {item}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="fixed inset-0 bg-white z-50 md:hidden p-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-12 pr-4 py-3 border-2 border-black focus:border-black bg-transparent text-base font-medium outline-none"
                  autoFocus
                  data-testid="mobile-search-input"
                />
              </div>
              <button
                onClick={() => setSearchOpen(false)}
                className="p-2"
                data-testid="close-search-btn"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
