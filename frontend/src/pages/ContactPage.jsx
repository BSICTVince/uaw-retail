import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen" data-testid="contact-page">
      {/* Header */}
      <motion.div
        className="px-8 md:px-16 pt-8 pb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2 block">
          Get in Touch
        </span>
        <h1 
          className="text-5xl md:text-7xl font-bold uppercase tracking-tight"
          style={{ fontFamily: 'Anton, sans-serif' }}
        >
          Contact <span className="text-white/30">Us</span>
        </h1>
        <p className="text-white/60 max-w-lg mt-4 font-serif italic">
          Have a question or want to collaborate? We'd love to hear from you.
        </p>
      </motion.div>

      <div className="px-8 md:px-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white text-black flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-wider mb-1" style={{ fontFamily: 'Anton, sans-serif' }}>Email</h3>
                  <a href="mailto:hello@uaworldwide.com" className="text-white/60 hover:text-white transition-colors">
                    hello@uaworldwide.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white text-black flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-wider mb-1" style={{ fontFamily: 'Anton, sans-serif' }}>Phone</h3>
                  <a href="tel:+1234567890" className="text-white/60 hover:text-white transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white text-black flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-wider mb-1" style={{ fontFamily: 'Anton, sans-serif' }}>Location</h3>
                  <p className="text-white/60">
                    Los Angeles, CA<br />
                    United States
                  </p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-12 p-6 bg-white/5">
              <h3 className="font-bold uppercase tracking-wider mb-4" style={{ fontFamily: 'Anton, sans-serif' }}>Business Hours</h3>
              <ul className="space-y-2 text-white/60">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest mb-2 block">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-white/40 focus:border-white/60 outline-none transition-colors"
                  placeholder="Your name"
                  data-testid="contact-name"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest mb-2 block">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-white/40 focus:border-white/60 outline-none transition-colors"
                  placeholder="Your email"
                  data-testid="contact-email"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest mb-2 block">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-white/40 focus:border-white/60 outline-none transition-colors"
                  placeholder="Subject"
                  data-testid="contact-subject"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest mb-2 block">Message</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-white/40 focus:border-white/60 outline-none transition-colors resize-none"
                  placeholder="Your message"
                  data-testid="contact-message"
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-white text-black font-bold uppercase tracking-wider hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
                data-testid="contact-submit"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
