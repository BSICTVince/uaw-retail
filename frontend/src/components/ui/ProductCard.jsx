import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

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
        className="product-card block group"
        data-testid={`product-card-${product.id}`}
      >
        <div className="relative overflow-hidden bg-[#f8f8f8]">
          {/* Sold Out Badge */}
          {product.soldOut && (
            <span className="sold-out-badge" data-testid={`sold-out-badge-${product.id}`}>
              Sold Out
            </span>
          )}
          
          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-4 right-4 z-10 p-2 transition-all duration-300 ${
              inWishlist 
                ? 'bg-black text-white' 
                : 'bg-white/80 backdrop-blur-sm text-black hover:bg-black hover:text-white'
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
              className="product-image w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        
        {/* Product Info */}
        <div className="mt-4 flex flex-col items-start gap-1">
          <h3 className="font-bold uppercase tracking-tight text-sm md:text-base line-clamp-2 group-hover:underline underline-offset-4">
            {product.name}
          </h3>
          <span className="font-mono text-sm text-black/60">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
