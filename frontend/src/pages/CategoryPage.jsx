import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { getProductsByCategory, getCategoryBySlug, categories } from '../data/products';
import { ArrowLeft } from 'lucide-react';

const CategoryPage = () => {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);
  const products = getProductsByCategory(slug);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="category-not-found">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Anton, sans-serif' }}>Category Not Found</h1>
          <Link to="/shop" className="inline-block px-8 py-3 bg-white text-black font-bold uppercase tracking-wider">
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="category-page">
      {/* Hero Header */}
      <motion.div
        className="relative h-[50vh] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src={products[0]?.image || 'https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=1200'}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-16 pb-12">
          <Link
            to="/shop"
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-4 w-fit"
            data-testid="back-to-shop"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest">Back to Shop</span>
          </Link>
          <h1 
            className="text-6xl md:text-8xl font-bold uppercase tracking-tight"
            style={{ fontFamily: 'Anton, sans-serif' }}
          >
            {category.name}
          </h1>
          <p className="text-white/60 mt-2">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </motion.div>

      {/* Category Navigation */}
      <div className="px-8 md:px-16 py-6 border-b border-white/10 overflow-x-auto">
        <div className="flex items-center gap-4 min-w-max">
          <span className="text-xs font-mono uppercase tracking-widest text-white/40">
            Categories:
          </span>
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border ${
                cat.slug === slug
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-white/60 border-white/20 hover:border-white/40'
              }`}
              data-testid={`cat-nav-${cat.slug}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-8 md:px-16 py-12">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-white/40">No products in this category yet.</p>
            <Link to="/shop" className="inline-block mt-4 px-8 py-3 bg-white text-black font-bold uppercase tracking-wider">
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
