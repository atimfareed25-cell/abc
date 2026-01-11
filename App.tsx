
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingChat from './components/FloatingChat';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#121212] text-white selection:bg-[#00d2ff] selection:text-[#121212] bg-grid">
      <Navbar scrolled={scrolled} />
      
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
};

export default App;
