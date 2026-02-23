import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Package, Heart, Settings, LogOut } from 'lucide-react';

const AccountPage = () => {
  const menuItems = [
    { icon: Package, label: 'Orders', description: 'Track your orders and view history', link: '/account/orders' },
    { icon: Heart, label: 'Wishlist', description: 'Items you\'ve saved for later', link: '/wishlist' },
    { icon: Settings, label: 'Settings', description: 'Manage your account preferences', link: '/account/settings' },
  ];

  return (
    <div className="min-h-screen" data-testid="account-page">
      {/* Header */}
      <motion.div
        className="p-8 md:p-12 lg:p-16 pb-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2 block">
          My Account
        </span>
        <h1 className="section-heading">Account</h1>
      </motion.div>

      <div className="p-8 md:p-12 lg:p-16">
        <div className="max-w-3xl">
          {/* User Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-6 p-6 bg-[#f8f8f8] mb-8"
          >
            <div className="w-20 h-20 bg-black text-white flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-bold uppercase tracking-tight">Guest User</h2>
              <p className="text-black/60">Sign in to access your account</p>
            </div>
          </motion.div>

          {/* Sign In Prompt */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-8 border-2 border-black/10 mb-8"
          >
            <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Sign In</h3>
            <p className="text-black/60 mb-6">
              Create an account or sign in to track orders, save items to your wishlist, and enjoy a faster checkout.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary flex-1" data-testid="sign-in-btn">
                Sign In
              </button>
              <button className="btn-secondary flex-1" data-testid="create-account-btn">
                Create Account
              </button>
            </div>
          </motion.div>

          {/* Menu Items */}
          <div className="space-y-4">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Link
                  to={item.link}
                  className="flex items-center gap-4 p-4 border-2 border-black/10 hover:border-black transition-colors group"
                  data-testid={`account-menu-${item.label.toLowerCase()}`}
                >
                  <div className="w-12 h-12 bg-black/5 group-hover:bg-black group-hover:text-white flex items-center justify-center transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold uppercase tracking-wider">{item.label}</h4>
                    <p className="text-black/60 text-sm">{item.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Sign Out (placeholder) */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-2 mt-8 text-black/40 hover:text-black transition-colors"
            data-testid="sign-out-btn"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm uppercase tracking-wider">Sign Out</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
