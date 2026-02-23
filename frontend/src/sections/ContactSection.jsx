import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const ContactSection = ({ onSectionVisible }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"]
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  useEffect(() => {
    if (isInView) {
      onSectionVisible();
    }
  }, [isInView, onSectionVisible]);

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="min-h-screen flex flex-col justify-center py-32 md:py-48 px-8 md:px-16"
      data-testid="contact-section"
    >
      {/* Main Content */}
      <motion.div 
        className="max-w-6xl mx-auto w-full"
        style={{ opacity }}
      >
        {/* Pre-title */}
        <motion.span
          className="contact-title block mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Get in Touch
        </motion.span>

        {/* Large Email Link */}
        <motion.div
          style={{ y: titleY }}
        >
          <motion.a
            href="mailto:hello@uaworldwide.com"
            className="contact-link block"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            data-testid="contact-email-link"
          >
            hello@ua<span className="text-white/30">worldwide</span>.com
          </motion.a>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="w-full h-[1px] bg-white/10 my-16 md:my-24"
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />

        {/* Grid Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
              Location
            </span>
            <p className="font-serif italic text-lg text-white/80">
              Los Angeles, California<br />
              United States
            </p>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
              Follow Us
            </span>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-white/80 hover:text-white transition-colors text-lg font-serif italic" data-testid="social-instagram">
                Instagram
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors text-lg font-serif italic" data-testid="social-twitter">
                Twitter
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors text-lg font-serif italic" data-testid="social-tiktok">
                TikTok
              </a>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
              Stay Updated
            </span>
            <form className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Your email"
                className="bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/30 focus:border-white/60 outline-none transition-colors"
                data-testid="newsletter-email"
              />
              <button
                type="submit"
                className="self-start text-xs tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors flex items-center gap-2"
                data-testid="newsletter-submit"
              >
                Subscribe
                <span>→</span>
              </button>
            </form>
          </motion.div>
        </div>
      </motion.div>

      {/* Large Background Text */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 pointer-events-none overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <p 
          className="text-[20vw] font-display uppercase tracking-tighter text-white/[0.02] whitespace-nowrap"
          style={{ fontFamily: 'Anton, sans-serif' }}
        >
          UA WORLDWIDE
        </p>
      </motion.div>
    </section>
  );
};

export default ContactSection;
