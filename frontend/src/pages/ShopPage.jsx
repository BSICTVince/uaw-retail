import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ui/ProductCard';
import { products, categories } from '../data/products';
import { Filter, X } from 'lucide-react';

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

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
        className="p-8 md:p-12 lg:p-16 pb-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2 block">
          Browse
        </span>
        <h1 className="section-heading mb-4">All Products</h1>
        <p className="text-black/60 max-w-lg">
          Explore our complete collection of premium streetwear essentials.
        </p>
      </motion.div>

      {/* Filters Bar */}
      <div className="sticky top-16 z-20 bg-white border-b border-black/5 p-4 md:px-12 lg:px-16">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider hover:text-black/60 transition-colors md:hidden"
              data-testid="toggle-filters"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
            
            {/* Desktop Category Pills */}
            <div className="hidden md:flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-black text-white'
                    : 'bg-black/5 text-black hover:bg-black/10'
                }`}
                data-testid="filter-all"
              >
                All
              </button>
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.slug)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    selectedCategory === category.slug
                      ? 'bg-black text-white'
                      : 'bg-black/5 text-black hover:bg-black/10'
                  }`}
                  data-testid={`filter-${category.slug}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-black/40 hidden sm:block">
              {sortedProducts.length} products
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field text-sm py-2"
              data-testid="sort-select"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {/* Mobile Filters */}
        {showFilters && (
          <motion.div
            className="mt-4 flex flex-wrap gap-2 md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === 'all'
                  ? 'bg-black text-white'
                  : 'bg-black/5 text-black'
              }`}
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.slug)}
                className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
                  selectedCategory === category.slug
                    ? 'bg-black text-white'
                    : 'bg-black/5 text-black'
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        )}
      </div>

      {/* Products Grid */}
      <div className="p-8 md:p-12 lg:p-16">
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {sortedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-black/40">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
