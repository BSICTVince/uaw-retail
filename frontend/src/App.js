import "@/App.css";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "./components/Navigation";
import FullscreenMenu from "./components/FullscreenMenu";
import ScrollProgress from "./components/ScrollProgress";
import HeroSection from "./sections/HeroSection";
import ManifestoSection from "./sections/ManifestoSection";
import CollectionSection from "./sections/CollectionSection";
import LookbookSection from "./sections/LookbookSection";
import ContactSection from "./sections/ContactSection";
import Loader from "./components/Loader";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);

  const sections = ["hero", "manifesto", "collection", "lookbook", "contact"];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (index) => {
    const element = document.getElementById(sections[index]);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <div className="relative bg-[#0a0a0a] text-white min-h-screen noise-overlay">
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="loader" />}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <FullscreenMenu
            sections={sections}
            onNavigate={scrollToSection}
            onClose={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <Navigation onMenuClick={() => setMenuOpen(true)} />
      
      <ScrollProgress
        sections={sections}
        currentSection={currentSection}
        onDotClick={scrollToSection}
      />

      <main>
        <HeroSection onSectionVisible={() => setCurrentSection(0)} />
        <ManifestoSection onSectionVisible={() => setCurrentSection(1)} />
        <CollectionSection onSectionVisible={() => setCurrentSection(2)} />
        <LookbookSection onSectionVisible={() => setCurrentSection(3)} />
        <ContactSection onSectionVisible={() => setCurrentSection(4)} />
      </main>

      {/* Footer */}
      <footer className="footer-minimal">
        <span className="footer-text">© 2026 UA WORLDWIDE</span>
        <span className="footer-text">CRAFTED WITH INTENTION</span>
      </footer>
    </div>
  );
}

export default App;
