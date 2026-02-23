import "@/App.css";
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CartProvider } from "./context/CartContext";

// Layout Components
import Navigation from "./components/Navigation";
import FullscreenMenu from "./components/FullscreenMenu";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

// Immersive Home Sections
import HeroSection from "./sections/HeroSection";
import ManifestoSection from "./sections/ManifestoSection";
import CollectionSection from "./sections/CollectionSection";
import LookbookSection from "./sections/LookbookSection";
import ContactSection from "./sections/ContactSection";

// Ecommerce Pages
import ShopPage from "./pages/ShopPage";
import CategoryPage from "./pages/CategoryPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";
import SizeGuidePage from "./pages/SizeGuidePage";
import LookbookPage from "./pages/LookbookPage";
import BlogPage from "./pages/BlogPage";
import AccountPage from "./pages/AccountPage";

// Immersive Homepage Component
const ImmersiveHome = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const sections = ["hero", "manifesto", "collection", "lookbook", "contact"];

  return (
    <main>
      <HeroSection onSectionVisible={() => setCurrentSection(0)} />
      <ManifestoSection onSectionVisible={() => setCurrentSection(1)} />
      <CollectionSection onSectionVisible={() => setCurrentSection(2)} />
      <LookbookSection onSectionVisible={() => setCurrentSection(3)} />
      <ContactSection onSectionVisible={() => setCurrentSection(4)} />
    </main>
  );
};

// Page wrapper with dark theme
const PageWrapper = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20">
      {children}
    </div>
  );
};

// Main App with routing
const AppContent = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMenuOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <FullscreenMenu
            onNavigate={scrollToSection}
            onClose={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <Navigation onMenuClick={() => setMenuOpen(true)} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<ImmersiveHome />} />
          <Route path="/shop" element={<PageWrapper><ShopPage /></PageWrapper>} />
          <Route path="/category/:slug" element={<PageWrapper><CategoryPage /></PageWrapper>} />
          <Route path="/product/:id" element={<PageWrapper><ProductDetailPage /></PageWrapper>} />
          <Route path="/cart" element={<PageWrapper><CartPage /></PageWrapper>} />
          <Route path="/wishlist" element={<PageWrapper><WishlistPage /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
          <Route path="/faq" element={<PageWrapper><FAQPage /></PageWrapper>} />
          <Route path="/size-guide" element={<PageWrapper><SizeGuidePage /></PageWrapper>} />
          <Route path="/lookbook" element={<PageWrapper><LookbookPage /></PageWrapper>} />
          <Route path="/blog" element={<PageWrapper><BlogPage /></PageWrapper>} />
          <Route path="/blog/:id" element={<PageWrapper><BlogPage /></PageWrapper>} />
          <Route path="/account" element={<PageWrapper><AccountPage /></PageWrapper>} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <CartProvider>
      <div className="relative bg-[#0a0a0a] text-white min-h-screen noise-overlay">
        <AnimatePresence mode="wait">
          {isLoading && <Loader key="loader" />}
        </AnimatePresence>

        {!isLoading && (
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        )}
      </div>
    </CartProvider>
  );
}

export default App;
