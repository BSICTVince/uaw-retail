import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="md:ml-64 lg:ml-80 bg-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10 p-8 md:p-12">
        <div className="max-w-4xl">
          <h3 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4" style={{ fontFamily: 'Anton, sans-serif' }}>
            Join the Movement
          </h3>
          <p className="text-white/60 mb-6 max-w-md">
            Subscribe to get exclusive drops, early access, and insider content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 bg-transparent border-2 border-white/20 focus:border-white transition-colors outline-none text-white placeholder:text-white/40"
              data-testid="newsletter-email"
            />
            <button className="px-8 py-3 bg-white text-black font-bold uppercase tracking-wider hover:bg-white/90 transition-colors" data-testid="newsletter-submit">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 md:p-12">
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Shop</h4>
          <ul className="space-y-2">
            <li><Link to="/category/hoodies" className="text-white/70 hover:text-white transition-colors" data-testid="footer-hoodies">Hoodies</Link></li>
            <li><Link to="/category/t-shirts" className="text-white/70 hover:text-white transition-colors" data-testid="footer-tshirts">T-Shirts</Link></li>
            <li><Link to="/category/pants" className="text-white/70 hover:text-white transition-colors" data-testid="footer-pants">Pants</Link></li>
            <li><Link to="/category/accessories" className="text-white/70 hover:text-white transition-colors" data-testid="footer-accessories">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Help</h4>
          <ul className="space-y-2">
            <li><Link to="/faq" className="text-white/70 hover:text-white transition-colors" data-testid="footer-faq">FAQ</Link></li>
            <li><Link to="/size-guide" className="text-white/70 hover:text-white transition-colors" data-testid="footer-size-guide">Size Guide</Link></li>
            <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors" data-testid="footer-contact">Contact</Link></li>
            <li><Link to="/shipping" className="text-white/70 hover:text-white transition-colors" data-testid="footer-shipping">Shipping</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Company</h4>
          <ul className="space-y-2">
            <li><Link to="/about" className="text-white/70 hover:text-white transition-colors" data-testid="footer-about">About Us</Link></li>
            <li><Link to="/blog" className="text-white/70 hover:text-white transition-colors" data-testid="footer-blog">Journal</Link></li>
            <li><Link to="/lookbook" className="text-white/70 hover:text-white transition-colors" data-testid="footer-lookbook">Lookbook</Link></li>
            <li><Link to="/careers" className="text-white/70 hover:text-white transition-colors" data-testid="footer-careers">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Connect</h4>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors" data-testid="footer-instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors" data-testid="footer-twitter">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 p-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-bold tracking-tighter uppercase" style={{ fontFamily: 'Anton, sans-serif' }}>
            UA<span className="text-white/40">WORLDWIDE</span>
          </h2>
          <span className="text-white/40 text-sm">&copy; 2026. All rights reserved.</span>
        </div>
        <div className="flex gap-6 text-xs text-white/40">
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
