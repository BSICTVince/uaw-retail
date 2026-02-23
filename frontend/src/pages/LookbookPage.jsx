import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const lookbookImages = [
  {
    id: 1,
    url: 'https://images.pexels.com/photos/15759696/pexels-photo-15759696.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Streetwear Model White Hoodie',
    size: 'large'
  },
  {
    id: 2,
    url: 'https://images.pexels.com/photos/15759705/pexels-photo-15759705.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Urban Fashion Black Hoodie',
    size: 'small'
  },
  {
    id: 3,
    url: 'https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Street Style Editorial',
    size: 'small'
  },
  {
    id: 4,
    url: 'https://images.pexels.com/photos/13769337/pexels-photo-13769337.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Cargo Pants Detail',
    size: 'medium'
  },
  {
    id: 5,
    url: 'https://images.pexels.com/photos/6050910/pexels-photo-6050910.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Sneaker Collection',
    size: 'medium'
  },
  {
    id: 6,
    url: 'https://images.pexels.com/photos/8217299/pexels-photo-8217299.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'T-Shirt Collection',
    size: 'large'
  },
  {
    id: 7,
    url: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Cropped Hoodie Style',
    size: 'small'
  },
  {
    id: 8,
    url: 'https://images.pexels.com/photos/14609477/pexels-photo-14609477.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Joggers Editorial',
    size: 'small'
  },
];

const LookbookPage = () => {
  return (
    <div className="min-h-screen" data-testid="lookbook-page">
      {/* Header */}
      <motion.div
        className="p-8 md:p-12 lg:p-16 pb-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2 block">
          SS26 Collection
        </span>
        <h1 className="section-heading">Lookbook</h1>
        <p className="text-black/60 max-w-lg mt-4">
          Explore our latest collection through the lens of urban culture.
        </p>
      </motion.div>

      {/* Gallery Grid */}
      <div className="p-8 md:p-12 lg:p-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {lookbookImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`gallery-item cursor-pointer ${
                image.size === 'large' ? 'col-span-2 row-span-2' : 
                image.size === 'medium' ? 'col-span-2' : ''
              }`}
              data-testid={`lookbook-image-${image.id}`}
            >
              <div className="relative h-full min-h-[200px] md:min-h-[300px] overflow-hidden group">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end justify-start p-4">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-bold uppercase tracking-wider">
                    {image.alt}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h2 className="text-2xl font-bold uppercase tracking-tight mb-4" style={{ fontFamily: 'Anton, sans-serif' }}>
            Shop the Look
          </h2>
          <p className="text-black/60 mb-8 max-w-md mx-auto">
            Get the pieces featured in our lookbook and create your own urban statement.
          </p>
          <Link to="/shop" className="btn-primary inline-block" data-testid="shop-lookbook">
            Shop Collection
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default LookbookPage;
