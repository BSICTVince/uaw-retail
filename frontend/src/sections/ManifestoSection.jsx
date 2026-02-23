import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const ManifestoSection = ({ onSectionVisible }) => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });
  const textInView = useInView(textRef, { once: true, amount: 0.5 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  useEffect(() => {
    if (isInView) {
      onSectionVisible();
    }
  }, [isInView, onSectionVisible]);

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.8, 
        delay: i * 0.1,
        ease: [0.16, 1, 0.3, 1] 
      }
    })
  };

  const manifestoText = [
    { text: "We don't follow", highlight: false },
    { text: "trends—", highlight: true },
    { text: "we set them.", highlight: false },
    { text: "Every piece is a", highlight: false },
    { text: "statement,", highlight: true },
    { text: "every drop a", highlight: false },
    { text: "moment.", highlight: true },
  ];

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="min-h-screen flex items-center justify-center py-32 md:py-48 px-8"
      data-testid="manifesto-section"
    >
      <motion.div 
        className="max-w-5xl mx-auto text-center"
        style={{ opacity }}
      >
        {/* Pre-text */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-white/40">
            Our Philosophy
          </span>
        </motion.div>

        {/* Manifesto Text */}
        <div ref={textRef} className="manifesto-text">
          {manifestoText.map((item, index) => (
            <motion.span
              key={index}
              custom={index}
              variants={wordVariants}
              initial="hidden"
              animate={textInView ? "visible" : "hidden"}
              className={`inline ${item.highlight ? 'manifesto-highlight' : ''}`}
            >
              {item.text}{' '}
            </motion.span>
          ))}
        </div>

        {/* Decorative Line */}
        <motion.div
          className="w-24 h-[1px] bg-white/30 mx-auto mt-16"
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />

        {/* Bottom Text */}
        <motion.p
          className="mt-8 text-sm tracking-[0.2em] uppercase text-white/40"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          Est. 2020 — Los Angeles
        </motion.p>
      </motion.div>
    </section>
  );
};

export default ManifestoSection;
