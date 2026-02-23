import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ui/ProductCard';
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
          <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
          <Link to="/shop" className="btn-primary">
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="category-page">
      {/* Header */}
      <motion.div
        className="relative h-[40vh] md:h-[50vh] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src={products[0]?.image || 'https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=1200'}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:p-16 text-white">
          <Link
            to="/shop"
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-4 w-fit"
            data-testid="back-to-shop"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm uppercase tracking-wider">Back to Shop</span>
          </Link>
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight" style={{ fontFamily: 'Anton, sans-serif' }}>
            {category.name}
          </h1>
          <p className="text-white/60 mt-2">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </motion.div>

      {/* Other Categories */}
      <div className="p-8 md:px-12 lg:px-16 border-b border-black/5 overflow-x-auto">
        <div className="flex items-center gap-4 min-w-max">
          <span className="text-xs font-mono uppercase tracking-widest text-black/40">
            Categories:
          </span>
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                cat.slug === slug
                  ? 'bg-black text-white'
                  : 'bg-black/5 text-black hover:bg-black/10'
              }`}
              data-testid={`cat-nav-${cat.slug}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="p-8 md:p-12 lg:p-16">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-black/40">No products in this category yet.</p>
            <Link to="/shop" className="btn-primary mt-4 inline-block">
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
