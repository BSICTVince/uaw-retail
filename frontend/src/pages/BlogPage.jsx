import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'The Evolution of Streetwear: From Subculture to Mainstream',
    excerpt: 'How underground fashion became a global phenomenon and continues to shape modern style.',
    image: 'https://images.pexels.com/photos/9558712/pexels-photo-9558712.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: 'Jan 15, 2026',
    readTime: '5 min read',
    category: 'Culture'
  },
  {
    id: 2,
    title: 'Styling Guide: How to Wear Oversized Hoodies',
    excerpt: 'Master the art of the oversized look with these essential styling tips and outfit ideas.',
    image: 'https://images.pexels.com/photos/15759705/pexels-photo-15759705.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: 'Jan 10, 2026',
    readTime: '4 min read',
    category: 'Style'
  },
  {
    id: 3,
    title: 'Behind the Drop: Making of the F.C.O. Collection',
    excerpt: 'An exclusive look at the design process and inspiration behind our latest collection.',
    image: 'https://images.pexels.com/photos/15759696/pexels-photo-15759696.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: 'Jan 5, 2026',
    readTime: '6 min read',
    category: 'Behind the Scenes'
  },
  {
    id: 4,
    title: 'Sustainability in Streetwear: Our Commitment',
    excerpt: 'How we\'re working towards a more sustainable future without compromising on quality.',
    image: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: 'Dec 28, 2025',
    readTime: '4 min read',
    category: 'Sustainability'
  },
];

const BlogPage = () => {
  return (
    <div className="min-h-screen" data-testid="blog-page">
      {/* Header */}
      <motion.div
        className="p-8 md:p-12 lg:p-16 pb-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2 block">
          Stories
        </span>
        <h1 className="section-heading">Journal</h1>
        <p className="text-black/60 max-w-lg mt-4">
          Insights, style guides, and behind-the-scenes from the world of UA Worldwide.
        </p>
      </motion.div>

      {/* Featured Post */}
      <div className="p-8 md:p-12 lg:p-16 pb-0">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="group"
        >
          <Link to={`/blog/${blogPosts[0].id}`} className="grid md:grid-cols-2 gap-8" data-testid={`featured-post-${blogPosts[0].id}`}>
            <div className="relative overflow-hidden aspect-[4/3]">
              <img
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1">
                Featured
              </span>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2">
                {blogPosts[0].category}
              </span>
              <h2 
                className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-4 group-hover:underline underline-offset-4"
                style={{ fontFamily: 'Anton, sans-serif' }}
              >
                {blogPosts[0].title}
              </h2>
              <p className="text-black/60 mb-6">{blogPosts[0].excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-black/40">
                <span>{blogPosts[0].date}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {blogPosts[0].readTime}
                </span>
              </div>
            </div>
          </Link>
        </motion.article>
      </div>

      {/* Blog Grid */}
      <div className="p-8 md:p-12 lg:p-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link to={`/blog/${post.id}`} data-testid={`blog-post-${post.id}`}>
                <div className="relative overflow-hidden aspect-[4/3] mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2 block">
                  {post.category}
                </span>
                <h3 className="text-lg font-bold uppercase tracking-tight mb-2 group-hover:underline underline-offset-4">
                  {post.title}
                </h3>
                <p className="text-black/60 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-black/40">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.readTime}
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 md:p-12 bg-black text-white text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-4" style={{ fontFamily: 'Anton, sans-serif' }}>
            Stay Updated
          </h2>
          <p className="text-white/60 mb-6 max-w-md mx-auto">
            Subscribe to our newsletter for the latest drops, stories, and exclusive content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 bg-transparent border-2 border-white/20 focus:border-white text-white placeholder:text-white/40 outline-none"
              data-testid="blog-newsletter-email"
            />
            <button className="px-8 py-3 bg-white text-black font-bold uppercase tracking-wider hover:bg-white/90 transition-colors" data-testid="blog-newsletter-submit">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogPage;
