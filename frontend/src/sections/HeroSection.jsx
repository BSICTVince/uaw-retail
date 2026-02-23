import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const HeroSection = ({ onSectionVisible }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.5 });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  useEffect(() => {
    if (isInView) {
      onSectionVisible();
    }
  }, [isInView, onSectionVisible]);

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 2.8,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const title = "URBAN";
  const subtitle = "AUTHENTIC";

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-container relative"
      data-testid="hero-section"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ scale }}
      >
        <img
          src="https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 gradient-bottom z-10 pointer-events-none" />
      <div className="absolute inset-0 gradient-top z-10 pointer-events-none opacity-50" />

      {/* Content */}
      <motion.div
        className="relative z-20 h-full flex flex-col justify-center items-center text-center px-8"
        style={{ y: textY, opacity }}
      >
        {/* Pre-title */}
        <motion.p
          className="hero-subtitle mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.6 }}
        >
          Defining the culture
        </motion.p>

        {/* Main Title */}
        <motion.h1
          className="hero-title overflow-hidden"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          <span className="block">
            {title.split('').map((char, i) => (
              <motion.span
                key={`title-${i}`}
                variants={letterVariants}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
          <span className="block text-white/30">
            {subtitle.split('').map((char, i) => (
              <motion.span
                key={`subtitle-${i}`}
                variants={letterVariants}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.5 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-white/50">
            Scroll to explore
          </span>
          <motion.div
            className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
