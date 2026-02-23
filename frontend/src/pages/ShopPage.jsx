import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="min-h-screen" data-testid="shop-page">
      {/* Header */}
      <motion.div
        className="px-8 md:px-16 pt-8 pb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2 block">
          Browse
        </span>
        <h1 
          className="text-5xl md:text-7xl font-bold uppercase tracking-tight mb-4"
          style={{ fontFamily: 'Anton, sans-serif' }}
        >
          All <span className="text-white/30">Products</span>
        </h1>
        <p className="text-white/60 max-w-lg">
          Explore our complete collection of premium streetwear essentials.
        </p>
      </motion.div>

      {/* Filters Bar */}
      <div className="sticky top-20 z-20 bg-[#0a0a0a]/95 backdrop-blur-xl border-y border-white/5 px-8 md:px-16 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border ${
                selectedCategory === 'all'
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-white/60 border-white/20 hover:border-white/40'
              }`}
              data-testid="filter-all"
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.slug)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border ${
                  selectedCategory === category.slug
                    ? 'bg-white text-black border-white'
                    : 'bg-transparent text-white/60 border-white/20 hover:border-white/40'
                }`}
                data-testid={`filter-${category.slug}`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-white/40">
              {sortedProducts.length} products
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border border-white/20 px-4 py-2 text-sm text-white outline-none focus:border-white/40"
              data-testid="sort-select"
            >
              <option value="default" className="bg-[#0a0a0a]">Default</option>
              <option value="price-low" className="bg-[#0a0a0a]">Price: Low to High</option>
              <option value="price-high" className="bg-[#0a0a0a]">Price: High to Low</option>
              <option value="name" className="bg-[#0a0a0a]">Name A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-8 md:px-16 py-12">
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {sortedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-white/40">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
