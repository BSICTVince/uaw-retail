import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const lookbookImages = [
  {
    id: 1,
    url: 'https://images.pexels.com/photos/15759696/pexels-photo-15759696.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Streetwear Editorial 1',
    size: 'large',
  },
  {
    id: 2,
    url: 'https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Streetwear Editorial 2',
    size: 'small',
  },
  {
    id: 3,
    url: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Streetwear Editorial 3',
    size: 'small',
  },
  {
    id: 4,
    url: 'https://images.pexels.com/photos/13769337/pexels-photo-13769337.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Streetwear Editorial 4',
    size: 'medium',
  },
  {
    id: 5,
    url: 'https://images.pexels.com/photos/6050910/pexels-photo-6050910.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Streetwear Editorial 5',
    size: 'small',
  },
];

const LookbookSection = ({ onSectionVisible }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const galleryRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const parallax1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const parallax2 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  useEffect(() => {
    if (isInView) {
      onSectionVisible();
    }
  }, [isInView, onSectionVisible]);

  return (
    <section
      ref={sectionRef}
      id="lookbook"
      className="py-32 md:py-48 overflow-hidden"
      data-testid="lookbook-section"
    >
      {/* Section Title */}
      <div className="px-8 md:px-16 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
              Visual Story
            </span>
            <h2 
              className="text-5xl md:text-7xl font-display uppercase tracking-tight"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Look<span className="text-white/30">book</span>
            </h2>
          </div>
          
          <p className="max-w-md text-white/50 text-sm leading-relaxed font-serif italic">
            "Fashion is not about utility. An accessory is merely a piece of jewelry to complement the rest of your outfit."
          </p>
        </motion.div>
      </div>

      {/* Asymmetric Grid */}
      <div className="px-8 md:px-16">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Large Image - Left */}
          <motion.div 
            className="col-span-12 md:col-span-7 lookbook-item aspect-[4/5]"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{ y: parallax1 }}
          >
            <img
              src={lookbookImages[0].url}
              alt={lookbookImages[0].alt}
              className="lookbook-image"
            />
            <div className="lookbook-overlay" />
          </motion.div>

          {/* Stack Right */}
          <div className="col-span-12 md:col-span-5 flex flex-col gap-4 md:gap-6">
            <motion.div 
              className="lookbook-item aspect-[3/2]"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{ y: parallax2 }}
            >
              <img
                src={lookbookImages[1].url}
                alt={lookbookImages[1].alt}
                className="lookbook-image"
              />
              <div className="lookbook-overlay" />
            </motion.div>

            <motion.div 
              className="lookbook-item aspect-square"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <img
                src={lookbookImages[2].url}
                alt={lookbookImages[2].alt}
                className="lookbook-image"
              />
              <div className="lookbook-overlay" />
            </motion.div>
          </div>

          {/* Bottom Row */}
          <motion.div 
            className="col-span-6 md:col-span-5 lookbook-item aspect-[4/5]"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ y: parallax2 }}
          >
            <img
              src={lookbookImages[3].url}
              alt={lookbookImages[3].alt}
              className="lookbook-image"
            />
            <div className="lookbook-overlay" />
          </motion.div>

          <motion.div 
            className="col-span-6 md:col-span-7 lookbook-item aspect-[16/9]"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ y: parallax1 }}
          >
            <img
              src={lookbookImages[4].url}
              alt={lookbookImages[4].alt}
              className="lookbook-image"
            />
            <div className="lookbook-overlay" />
          </motion.div>
        </div>
      </div>

      {/* Text overlay */}
      <motion.div 
        className="text-center mt-24 px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <p className="text-6xl md:text-9xl font-display uppercase tracking-tighter text-white/5" style={{ fontFamily: 'Anton, sans-serif' }}>
          AUTHENTIC
        </p>
      </motion.div>
    </section>
  );
};

export default LookbookSection;
