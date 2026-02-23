import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Minus, Plus, ChevronDown } from 'lucide-react';
import { getProductById, getProductsByCategory } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = getProductById(id);
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="product-not-found">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Anton, sans-serif' }}>Product Not Found</h1>
          <Link to="/shop" className="inline-block px-8 py-3 bg-white text-black font-bold uppercase tracking-wider">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = getProductsByCategory(product.category)
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="min-h-screen" data-testid="product-detail-page">
      {/* Breadcrumb */}
      <div className="px-8 md:px-16 py-4 border-b border-white/10">
        <Link
          to="/shop"
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors w-fit"
          data-testid="back-to-shop"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-xs uppercase tracking-widest">Back to Shop</span>
        </Link>
      </div>

      {/* Product Content */}
      <div className="grid lg:grid-cols-2 gap-12 px-8 md:px-16 py-12">
        {/* Images */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative aspect-[3/4] bg-white/5 overflow-hidden mb-4">
            {product.soldOut && (
              <span className="absolute top-4 left-4 z-10 bg-white text-black text-xs font-bold uppercase tracking-wider px-3 py-1">
                Sold Out
              </span>
            )}
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`w-20 h-24 bg-white/5 overflow-hidden transition-all ${
                    activeImage === index ? 'ring-2 ring-white' : 'opacity-60 hover:opacity-100'
                  }`}
                  data-testid={`product-thumb-${index}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2 block">
            {product.category}
          </span>
          <h1 
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4"
            style={{ fontFamily: 'Anton, sans-serif' }}
          >
            {product.name}
          </h1>
          <p className="font-mono text-2xl mb-6 text-white/80">${product.price.toFixed(2)}</p>
          
          <p className="text-white/60 mb-8 font-serif italic">{product.description}</p>

          {/* Size Selection */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-widest">Size</span>
              <Link to="/size-guide" className="text-xs text-white/60 hover:text-white underline">
                Size Guide
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[48px] px-4 py-3 text-xs font-bold uppercase tracking-wider border transition-all ${
                    selectedSize === size
                      ? 'bg-white text-black border-white'
                      : 'bg-transparent text-white border-white/20 hover:border-white/40'
                  }`}
                  data-testid={`size-${size}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest mb-3 block">Color</span>
            <div className="flex flex-wrap gap-2">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-3 text-xs font-bold uppercase tracking-wider border transition-all ${
                    selectedColor === color
                      ? 'bg-white text-black border-white'
                      : 'bg-transparent text-white border-white/20 hover:border-white/40'
                  }`}
                  data-testid={`color-${color}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest mb-3 block">Quantity</span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 border border-white/20 flex items-center justify-center hover:border-white/40 transition-colors"
                data-testid="qty-decrease"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-mono text-lg w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 border border-white/20 flex items-center justify-center hover:border-white/40 transition-colors"
                data-testid="qty-increase"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={product.soldOut}
              className={`flex-1 py-4 font-bold uppercase tracking-wider transition-all ${
                product.soldOut 
                  ? 'bg-white/20 text-white/40 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-white/90'
              }`}
              data-testid="add-to-cart"
            >
              {product.soldOut ? 'Sold Out' : 'Add to Cart'}
            </button>
            <button
              onClick={handleWishlistToggle}
              className={`w-14 h-14 border flex items-center justify-center transition-all ${
                inWishlist
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-white border-white/20 hover:border-white/40'
              }`}
              data-testid="wishlist-btn"
            >
              <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Accordion Info */}
          <div className="border-t border-white/10">
            <details className="border-b border-white/10 group">
              <summary className="py-4 cursor-pointer flex items-center justify-between font-bold uppercase tracking-wider text-xs">
                Details
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pb-4 text-white/60 text-sm">
                <ul className="list-disc list-inside space-y-1">
                  <li>Premium heavyweight cotton</li>
                  <li>Relaxed fit</li>
                  <li>Embroidered logo</li>
                  <li>Machine wash cold</li>
                </ul>
              </div>
            </details>
            <details className="border-b border-white/10 group">
              <summary className="py-4 cursor-pointer flex items-center justify-between font-bold uppercase tracking-wider text-xs">
                Shipping & Returns
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pb-4 text-white/60 text-sm">
                <p>Free shipping on orders over $100. Returns accepted within 30 days of delivery.</p>
              </div>
            </details>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="px-8 md:px-16 py-16 border-t border-white/10">
          <h2 
            className="text-3xl font-bold uppercase tracking-tight mb-8"
            style={{ fontFamily: 'Anton, sans-serif' }}
          >
            You May Also <span className="text-white/30">Like</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {relatedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailPage;
