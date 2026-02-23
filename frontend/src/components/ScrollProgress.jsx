import React from 'react';
import { motion } from 'framer-motion';

const ScrollProgress = ({ sections, currentSection, onDotClick }) => {
  return (
    <div className="hidden md:block">
      <motion.div
        className="scroll-progress flex"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 3 }}
        data-testid="scroll-progress"
      >
      {sections.map((section, index) => (
        <button
          key={section}
          className={`scroll-dot ${currentSection === index ? 'active' : ''}`}
          onClick={() => onDotClick(index)}
          aria-label={`Go to ${section} section`}
          data-testid={`scroll-dot-${index}`}
        />
      ))}
      </motion.div>
    </div>
  );
};

export default ScrollProgress;
