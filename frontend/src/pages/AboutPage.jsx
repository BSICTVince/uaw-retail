import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="min-h-screen" data-testid="about-page">
      {/* Hero */}
      <motion.div
        className="relative h-[60vh] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="About UA Worldwide"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white/60 mb-4 block">
              About Us
            </span>
            <h1 
              className="text-5xl md:text-7xl font-bold uppercase tracking-tight"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Our Story
            </h1>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="px-8 md:px-16 py-20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 
              className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-6"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Defining Urban <span className="text-white/30">Culture</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8 font-serif italic">
              UA Worldwide was born from the streets—a collective vision to redefine what streetwear means in the modern era. We're not just a clothing brand; we're a movement that celebrates individuality, creativity, and the raw energy of urban culture.
            </p>
            <p className="text-white/60 text-lg leading-relaxed mb-8 font-serif italic">
              Every piece we create is designed with intention, crafted with premium materials, and built to make a statement. From our signature hoodies to our limited-edition drops, each item tells a story of craftsmanship and authenticity.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            className="grid md:grid-cols-3 gap-12 my-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              <h3 
                className="text-xl font-bold uppercase tracking-tight mb-4"
                style={{ fontFamily: 'Anton, sans-serif' }}
              >
                Quality First
              </h3>
              <p className="text-white/60">
                Premium materials and meticulous construction in every piece we make.
              </p>
            </div>
            <div>
              <h3 
                className="text-xl font-bold uppercase tracking-tight mb-4"
                style={{ fontFamily: 'Anton, sans-serif' }}
              >
                Authenticity
              </h3>
              <p className="text-white/60">
                True to our roots, we create for the culture, not just the trends.
              </p>
            </div>
            <div>
              <h3 
                className="text-xl font-bold uppercase tracking-tight mb-4"
                style={{ fontFamily: 'Anton, sans-serif' }}
              >
                Community
              </h3>
              <p className="text-white/60">
                Built by creatives, for creatives. We grow together.
              </p>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="text-center mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 
              className="text-2xl font-bold uppercase tracking-tight mb-6"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Join the Movement
            </h3>
            <Link 
              to="/shop" 
              className="inline-block px-8 py-3 bg-white text-black font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
              data-testid="shop-cta"
            >
              Shop the Collection
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
