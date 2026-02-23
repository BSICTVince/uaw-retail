import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Minimal footer for homepage (contact section has its own footer)
  if (isHomePage) {
    return (
      <footer className="px-8 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/5">
        <span className="text-xs tracking-[0.1em] text-white/40">© 2026 UA WORLDWIDE</span>
        <span className="text-xs tracking-[0.1em] text-white/40">CRAFTED WITH INTENTION</span>
      </footer>
    );
  }

  // Full footer for other pages
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10">
      {/* Newsletter Section */}
      <div className="px-8 md:px-16 py-16 border-b border-white/10">
        <div className="max-w-4xl">
          <h3 
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4" 
            style={{ fontFamily: 'Anton, sans-serif' }}
          >
            Join the Movement
          </h3>
          <p className="text-white/60 mb-6 max-w-md">
            Subscribe to get exclusive drops, early access, and insider content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 bg-transparent border border-white/20 focus:border-white transition-colors outline-none text-white placeholder:text-white/40"
              data-testid="footer-newsletter-email"
            />
            <button 
              className="px-8 py-3 bg-white text-black font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
              data-testid="footer-newsletter-submit"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8 md:px-16 py-12">
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Shop</h4>
          <ul className="space-y-2">
            <li><Link to="/category/hoodies" className="text-white/70 hover:text-white transition-colors text-sm">Hoodies</Link></li>
            <li><Link to="/category/t-shirts" className="text-white/70 hover:text-white transition-colors text-sm">T-Shirts</Link></li>
            <li><Link to="/category/pants" className="text-white/70 hover:text-white transition-colors text-sm">Pants</Link></li>
            <li><Link to="/category/accessories" className="text-white/70 hover:text-white transition-colors text-sm">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Help</h4>
          <ul className="space-y-2">
            <li><Link to="/faq" className="text-white/70 hover:text-white transition-colors text-sm">FAQ</Link></li>
            <li><Link to="/size-guide" className="text-white/70 hover:text-white transition-colors text-sm">Size Guide</Link></li>
            <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors text-sm">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Company</h4>
          <ul className="space-y-2">
            <li><Link to="/about" className="text-white/70 hover:text-white transition-colors text-sm">About Us</Link></li>
            <li><Link to="/blog" className="text-white/70 hover:text-white transition-colors text-sm">Journal</Link></li>
            <li><Link to="/lookbook" className="text-white/70 hover:text-white transition-colors text-sm">Lookbook</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Connect</h4>
          <div className="flex gap-4">
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 px-8 md:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="text-lg font-bold tracking-tighter uppercase" style={{ fontFamily: 'Anton, sans-serif' }}>
            UA<span className="text-white/40">WORLDWIDE</span>
          </span>
          <span className="text-white/40 text-xs">© 2026. All rights reserved.</span>
        </div>
        <div className="flex gap-6 text-xs text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
