import React from 'react';
import { motion } from 'framer-motion';
import HeroCarousel from '../components/home/HeroCarousel';
import ProductCard from '../components/ui/ProductCard';
import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import { ArrowRight } from 'lucide-react';

const HomePage = () => {
  const featuredProducts = products.slice(0, 8);
  const newArrivals = products.filter(p => !p.soldOut).slice(0, 4);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div data-testid="home-page">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Featured Products Section */}
      <motion.section
        className="p-8 md:p-12 lg:p-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2 block">
              Collection
            </span>
            <h2 className="section-heading">Featured</h2>
          </div>
          <Link
            to="/shop"
            className="btn-link flex items-center gap-2"
            data-testid="featured-view-all"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </motion.section>

      {/* Category Banner */}
      <motion.section
        className="p-8 md:p-12 lg:p-16 bg-black text-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4 block">
              Discover
            </span>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-6" style={{ fontFamily: 'Anton, sans-serif' }}>
              Shop By<br />Category
            </h2>
            <p className="text-white/60 max-w-md mb-8">
              Explore our curated collections of premium streetwear. From hoodies to sneakers, find your perfect fit.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {categories.slice(0, 4).map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/category/${category.slug}`}
                  className="block group relative overflow-hidden aspect-square"
                  data-testid={`category-banner-${category.slug}`}
                >
                  <img
                    src={products.find(p => p.category === category.slug)?.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white font-bold uppercase tracking-wider text-lg">
                      {category.name}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* New Arrivals */}
      <motion.section
        className="p-8 md:p-12 lg:p-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2 block">
              Just Dropped
            </span>
            <h2 className="section-heading">New Arrivals</h2>
          </div>
          <Link
            to="/shop"
            className="btn-link flex items-center gap-2"
            data-testid="arrivals-view-all"
          >
            Shop New <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {newArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </motion.section>

      {/* Brand Story Banner */}
      <motion.section
        className="relative h-[60vh] overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <img
          src="https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Brand Story"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-white/60 mb-4 block">
              Our Story
            </span>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-6" style={{ fontFamily: 'Anton, sans-serif' }}>
              Defining Urban Culture
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              UA Worldwide isn't just clothing—it's a movement. Crafted for those who dare to be different.
            </p>
            <Link
              to="/about"
              className="inline-block bg-white text-black px-8 py-3 font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
              data-testid="about-cta"
            >
              Learn More
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;
