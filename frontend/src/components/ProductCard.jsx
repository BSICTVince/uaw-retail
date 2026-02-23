import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, index = 0 }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link 
        to={`/product/${product.id}`} 
        className="block group"
        data-testid={`product-card-${product.id}`}
      >
        <div className="relative overflow-hidden bg-white/5">
          {/* Sold Out Badge */}
          {product.soldOut && (
            <span 
              className="absolute top-4 left-4 z-10 bg-white text-black text-xs font-bold uppercase tracking-wider px-3 py-1"
              data-testid={`sold-out-badge-${product.id}`}
            >
              Sold Out
            </span>
          )}
          
          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-4 right-4 z-10 p-2 transition-all duration-300 ${
              inWishlist 
                ? 'bg-white text-black' 
                : 'bg-black/50 backdrop-blur-sm text-white hover:bg-white hover:text-black'
            }`}
            data-testid={`wishlist-toggle-${product.id}`}
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
          </button>
          
          {/* Product Image */}
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          {/* Quick View Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-end">
            <span className="w-full py-4 text-center text-xs tracking-widest uppercase text-white opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
              View Product
            </span>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="mt-4">
          <h3 
            className="font-bold uppercase tracking-tight text-sm md:text-base text-white group-hover:text-white/80 transition-colors line-clamp-2"
            style={{ fontFamily: 'Anton, sans-serif' }}
          >
            {product.name}
          </h3>
          <span className="font-mono text-sm text-white/50 mt-1 block">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
