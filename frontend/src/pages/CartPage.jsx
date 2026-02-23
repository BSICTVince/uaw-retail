import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-8" data-testid="empty-cart">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-white/20" />
          <h1 
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4"
            style={{ fontFamily: 'Anton, sans-serif' }}
          >
            Your Cart is <span className="text-white/30">Empty</span>
          </h1>
          <p className="text-white/60 mb-8">Looks like you haven't added anything yet.</p>
          <Link 
            to="/shop" 
            className="inline-block px-8 py-3 bg-white text-black font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
            data-testid="continue-shopping"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="cart-page">
      {/* Header */}
      <motion.div
        className="px-8 md:px-16 pt-8 pb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2 block">
          Shopping
        </span>
        <h1 
          className="text-5xl md:text-7xl font-bold uppercase tracking-tight"
          style={{ fontFamily: 'Anton, sans-serif' }}
        >
          Your <span className="text-white/30">Cart</span>
        </h1>
      </motion.div>

      <div className="px-8 md:px-16 pb-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <motion.div
                key={`${item.id}-${item.size}-${item.color}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 pb-6 border-b border-white/10"
                data-testid={`cart-item-${item.id}`}
              >
                {/* Image */}
                <Link to={`/product/${item.id}`} className="w-24 h-32 md:w-32 md:h-40 bg-white/5 flex-shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <Link 
                      to={`/product/${item.id}`} 
                      className="font-bold uppercase tracking-tight hover:text-white/80 transition-colors"
                      style={{ fontFamily: 'Anton, sans-serif' }}
                    >
                      {item.name}
                    </Link>
                    <div className="flex gap-4 mt-2 text-sm text-white/60">
                      <span>Size: {item.size}</span>
                      <span>Color: {item.color}</span>
                    </div>
                    <p className="font-mono mt-2 text-white/80">${item.price.toFixed(2)}</p>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                        className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-white/40 transition-colors"
                        data-testid={`qty-decrease-${item.id}`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                        className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-white/40 transition-colors"
                        data-testid={`qty-increase-${item.id}`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id, item.size, item.color)}
                      className="text-white/40 hover:text-white transition-colors"
                      data-testid={`remove-${item.id}`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            <button
              onClick={clearCart}
              className="text-sm text-white/40 hover:text-white underline underline-offset-4 transition-colors"
              data-testid="clear-cart"
            >
              Clear Cart
            </button>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 p-8 h-fit"
          >
            <h2 
              className="text-lg font-bold uppercase tracking-wider mb-6"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Order Summary
            </h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-white/60">Subtotal</span>
                <span className="font-mono">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Shipping</span>
                <span className="font-mono">{cartTotal >= 100 ? 'FREE' : '$10.00'}</span>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between">
                <span className="font-bold uppercase">Total</span>
                <span className="font-mono font-bold">
                  ${(cartTotal + (cartTotal >= 100 ? 0 : 10)).toFixed(2)}
                </span>
              </div>
            </div>

            {cartTotal < 100 && (
              <p className="text-sm text-white/60 mb-6">
                Add ${(100 - cartTotal).toFixed(2)} more for free shipping.
              </p>
            )}

            <button 
              className="w-full py-4 bg-white text-black font-bold uppercase tracking-wider hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
              data-testid="checkout-btn"
            >
              Checkout <ArrowRight className="w-4 h-4" />
            </button>

            <Link to="/shop" className="block text-center mt-4 text-sm text-white/60 hover:text-white underline transition-colors">
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
