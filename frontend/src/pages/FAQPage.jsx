import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';

const faqs = [
  {
    category: 'Orders & Shipping',
    questions: [
      {
        q: 'How long does shipping take?',
        a: 'Standard shipping takes 5-7 business days within the US. International shipping varies by location, typically 10-14 business days.'
      },
      {
        q: 'Do you offer free shipping?',
        a: 'Yes! We offer free shipping on all orders over $100 within the United States.'
      },
      {
        q: 'Can I track my order?',
        a: 'Absolutely. Once your order ships, you\'ll receive a confirmation email with your tracking number.'
      },
    ]
  },
  {
    category: 'Returns & Exchanges',
    questions: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns within 30 days of delivery. Items must be unworn, unwashed, and in original packaging with tags attached.'
      },
      {
        q: 'How do I initiate a return?',
        a: 'Contact our support team at hello@uaworldwide.com with your order number, and we\'ll guide you through the process.'
      },
      {
        q: 'Do you offer exchanges?',
        a: 'Yes, we offer exchanges for different sizes or colors. Contact us within 30 days of receiving your order.'
      },
    ]
  },
  {
    category: 'Products & Sizing',
    questions: [
      {
        q: 'How do your sizes run?',
        a: 'Our products are designed with a relaxed, oversized fit. We recommend checking our Size Guide for detailed measurements.'
      },
      {
        q: 'What materials do you use?',
        a: 'We use premium heavyweight cotton, typically 400-500 GSM, ensuring durability and comfort in every piece.'
      },
      {
        q: 'Are your products pre-shrunk?',
        a: 'Yes, all our garments are pre-shrunk to maintain their fit after washing. Follow care instructions for best results.'
      },
    ]
  },
  {
    category: 'Account & Payment',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards (Visa, MasterCard, Amex), PayPal, and Apple Pay.'
      },
      {
        q: 'Is my payment information secure?',
        a: 'Absolutely. We use industry-standard SSL encryption to protect all transactions.'
      },
      {
        q: 'Do I need an account to order?',
        a: 'No, you can checkout as a guest. However, creating an account allows you to track orders and save favorites.'
      },
    ]
  },
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      faq => 
        faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen" data-testid="faq-page">
      {/* Header */}
      <motion.div
        className="p-8 md:p-12 lg:p-16 pb-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2 block">
          Help Center
        </span>
        <h1 className="section-heading">FAQ</h1>
        <p className="text-black/60 max-w-lg mt-4">
          Find answers to commonly asked questions about orders, shipping, and more.
        </p>

        {/* Search */}
        <div className="relative max-w-md mt-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions..."
            className="input-field w-full pl-12"
            data-testid="faq-search"
          />
        </div>
      </motion.div>

      {/* FAQ Content */}
      <div className="p-8 md:p-12 lg:p-16">
        <div className="max-w-3xl">
          {filteredFaqs.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="text-xl font-bold uppercase tracking-tight mb-6" style={{ fontFamily: 'Anton, sans-serif' }}>
                {category.category}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((faq, faqIndex) => {
                  const globalIndex = `${catIndex}-${faqIndex}`;
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <div
                      key={faqIndex}
                      className="border-b border-black/10"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                        className="w-full py-4 flex items-center justify-between text-left"
                        data-testid={`faq-toggle-${catIndex}-${faqIndex}`}
                      >
                        <span className="font-medium pr-4">{faq.q}</span>
                        <ChevronDown 
                          className={`w-5 h-5 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
                        />
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-4 text-black/60">{faq.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-black/40">No results found for "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
