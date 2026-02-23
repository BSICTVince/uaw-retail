import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../../data/products';

const HeroCarousel = () => {
  const featuredProducts = products.filter(p => p.category === 'hoodies').slice(0, 4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = useCallback((newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      if (newDirection === 1) {
        return prevIndex === featuredProducts.length - 1 ? 0 : prevIndex + 1;
      }
      return prevIndex === 0 ? featuredProducts.length - 1 : prevIndex - 1;
    });
  }, [featuredProducts.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [paginate]);

  const currentProduct = featuredProducts[currentIndex];

  return (
    <motion.div
      className="relative h-[70vh] md:h-[85vh] overflow-hidden bg-[#f4f4f4]"
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: '0%', opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      data-testid="hero-carousel"
    >
      {/* Main Carousel */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
          className="absolute inset-0 flex flex-col lg:flex-row items-center justify-center p-8 lg:p-16 gap-8"
        >
          {/* Product Image */}
          <div className="flex-1 flex items-center justify-center">
            <motion.img
              src={currentProduct.image}
              alt={currentProduct.name}
              className="max-h-[40vh] lg:max-h-[60vh] w-auto object-contain drop-shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          </div>
          
          {/* Product Info */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {currentProduct.soldOut && (
                <span className="inline-block bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1 mb-4">
                  Sold Out
                </span>
              )}
              <h2 
                className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-tight mb-4"
                style={{ fontFamily: 'Anton, sans-serif' }}
              >
                {currentProduct.name}
              </h2>
              <p className="font-mono text-xl text-black/60 mb-6">
                ${currentProduct.price.toFixed(2)}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to={`/product/${currentProduct.id}`}
                  className="btn-primary inline-block text-center"
                  data-testid={`hero-shop-now-${currentProduct.id}`}
                >
                  Shop Now
                </Link>
                <Link
                  to="/category/hoodies"
                  className="btn-secondary inline-block text-center"
                  data-testid="hero-view-more"
                >
                  View More
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={() => paginate(-1)}
        className="carousel-nav-btn absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10"
        data-testid="carousel-prev"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => paginate(1)}
        className="carousel-nav-btn absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10"
        data-testid="carousel-next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {featuredProducts.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-8 h-1 transition-all duration-300 ${
              index === currentIndex ? 'bg-black' : 'bg-black/20'
            }`}
            data-testid={`carousel-dot-${index}`}
          />
        ))}
      </div>

      {/* Thumbnail Preview */}
      <div className="hidden lg:flex absolute bottom-8 right-8 gap-4 z-10">
        {featuredProducts.map((product, index) => (
          <button
            key={product.id}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`relative w-20 h-24 bg-white overflow-hidden transition-all duration-300 ${
              index === currentIndex ? 'ring-2 ring-black' : 'opacity-60 hover:opacity-100'
            }`}
            data-testid={`carousel-thumb-${index}`}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.soldOut && (
              <span className="absolute top-1 left-1 bg-black text-white text-[8px] font-bold px-1">
                SOLD
              </span>
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default HeroCarousel;
