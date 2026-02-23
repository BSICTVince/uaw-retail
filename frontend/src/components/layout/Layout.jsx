import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <Header />
      <main className="md:ml-64 lg:ml-80 pt-16 min-h-screen">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
