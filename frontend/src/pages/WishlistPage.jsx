import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist, addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-8" data-testid="empty-wishlist">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Heart className="w-16 h-16 mx-auto mb-6 text-white/20" />
          <h1 
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4"
            style={{ fontFamily: 'Anton, sans-serif' }}
          >
            Your Wishlist is <span className="text-white/30">Empty</span>
          </h1>
          <p className="text-white/60 mb-8">Save items you love for later.</p>
          <Link 
            to="/shop" 
            className="inline-block px-8 py-3 bg-white text-black font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
            data-testid="start-shopping"
          >
            Start Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  const handleQuickAdd = (item) => {
    if (item.sizes.length > 0 && item.colors.length > 0) {
      addToCart(item, item.sizes[0], item.colors[0], 1);
    }
  };

  return (
    <div className="min-h-screen" data-testid="wishlist-page">
      {/* Header */}
      <motion.div
        className="px-8 md:px-16 pt-8 pb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2 block">
          Saved
        </span>
        <h1 
          className="text-5xl md:text-7xl font-bold uppercase tracking-tight"
          style={{ fontFamily: 'Anton, sans-serif' }}
        >
          Your <span className="text-white/30">Wishlist</span>
        </h1>
        <p className="text-white/60 mt-4">{wishlistItems.length} items saved</p>
      </motion.div>

      {/* Items Grid */}
      <div className="px-8 md:px-16 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {wishlistItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
              data-testid={`wishlist-item-${item.id}`}
            >
              <div className="relative overflow-hidden bg-white/5">
                {item.soldOut && (
                  <span className="absolute top-4 left-4 z-10 bg-white text-black text-xs font-bold uppercase tracking-wider px-3 py-1">
                    Sold Out
                  </span>
                )}
                
                {/* Remove Button */}
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-4 right-4 z-10 p-2 bg-black/50 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all"
                  data-testid={`remove-wishlist-${item.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                
                {/* Product Image */}
                <Link to={`/product/${item.id}`}>
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </Link>

                {/* Quick Add Button */}
                {!item.soldOut && (
                  <button
                    onClick={() => handleQuickAdd(item)}
                    className="absolute bottom-0 left-0 right-0 bg-white text-black py-4 text-xs font-bold uppercase tracking-wider opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                    data-testid={`quick-add-${item.id}`}
                  >
                    <ShoppingBag className="w-4 h-4" /> Quick Add
                  </button>
                )}
              </div>
              
              {/* Product Info */}
              <div className="mt-4">
                <Link to={`/product/${item.id}`}>
                  <h3 
                    className="font-bold uppercase tracking-tight text-sm md:text-base text-white hover:text-white/80 transition-colors line-clamp-2"
                    style={{ fontFamily: 'Anton, sans-serif' }}
                  >
                    {item.name}
                  </h3>
                </Link>
                <span className="font-mono text-sm text-white/50 mt-1 block">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
