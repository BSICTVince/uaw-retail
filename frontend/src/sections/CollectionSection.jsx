import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Premium Hoodie',
    subtitle: 'Midnight Black',
    price: '$149',
    image: 'https://images.pexels.com/photos/15759705/pexels-photo-15759705.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: 'Oversized Tee',
    subtitle: 'Cloud White',
    price: '$69',
    image: 'https://images.pexels.com/photos/6311651/pexels-photo-6311651.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: 'Tech Joggers',
    subtitle: 'Stealth Black',
    price: '$119',
    image: 'https://images.pexels.com/photos/14609477/pexels-photo-14609477.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const CollectionSection = ({ onSectionVisible }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const horizontalRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const titleX = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const numberY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  useEffect(() => {
    if (isInView) {
      onSectionVisible();
    }
  }, [isInView, onSectionVisible]);

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="py-32 md:py-48 overflow-hidden"
      data-testid="collection-section"
    >
      {/* Section Title */}
      <div className="px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
            SS26 Collection
          </span>
        </motion.div>
        
        <motion.h2 
          className="collection-title"
          style={{ x: titleX }}
        >
          <span className="collection-title-fill">NEW</span> DROP
        </motion.h2>
      </div>

      {/* Marquee */}
      <div className="marquee-container mb-24 opacity-30">
        <div className="marquee-content">
          <span>PREMIUM</span>
          <span>STREETWEAR</span>
          <span>AUTHENTIC</span>
          <span>CULTURE</span>
          <span>PREMIUM</span>
          <span>STREETWEAR</span>
          <span>AUTHENTIC</span>
          <span>CULTURE</span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-8 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="product-showcase group cursor-pointer"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              data-testid={`product-${product.id}`}
            >
              {/* Number */}
              <motion.span 
                className="product-number -top-20 -left-8"
                style={{ y: numberY }}
              >
                0{index + 1}
              </motion.span>
              
              {/* Image */}
              <div className="product-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
                
                {/* Overlay Info */}
                <motion.div 
                  className="absolute inset-0 flex items-end p-6 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                >
                  <span className="text-xs tracking-[0.2em] uppercase">
                    View Details →
                  </span>
                </motion.div>
              </div>

              {/* Info */}
              <div className="mt-6">
                <h3 className="text-lg font-display uppercase tracking-wide" style={{ fontFamily: 'Anton, sans-serif' }}>
                  {product.name}
                </h3>
                <p className="text-white/50 text-sm mt-1 font-serif italic">
                  {product.subtitle}
                </p>
                <p className="text-white/80 text-sm mt-3 font-mono">
                  {product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* View All CTA */}
      <motion.div
        className="text-center mt-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Link
          to="/shop"
          className="inline-flex items-center gap-4 text-sm tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors group"
          data-testid="view-all-collection"
        >
          <span>View Full Collection</span>
          <motion.span
            className="inline-block"
            initial={{ x: 0 }}
            whileHover={{ x: 10 }}
            transition={{ duration: 0.3 }}
          >
            →
          </motion.span>
        </Link>
      </motion.div>
    </section>
  );
};

export default CollectionSection;
