import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, Instagram, Facebook, Linkedin, MessageCircle, ChevronRight, MapPin, Clock } from 'lucide-react';
import { cn } from './lib/utils';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products & Range', path: '/products' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300",
      scrolled ? "glass-nav py-4" : "bg-transparent py-8"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex flex-col gap-0.5">
          <span className="text-accent font-black text-xl md:text-2xl leading-none uppercase tracking-tighter">BASOTHO</span>
          <span className="text-white/40 font-mono text-[9px] tracking-[0.4em] font-bold uppercase">POULTRY.VOL.24</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:text-accent",
                location.pathname === link.path ? "text-accent" : "text-white/60"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary">
            Request Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-forest overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 border-t border-white/10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block text-lg font-medium py-2",
                    location.pathname === link.path ? "text-gold" : "text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-primary block text-center"
              >
                Request Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-bg text-white/40 pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute left-[-2%] bottom-[10%] vertical-text pointer-events-none opacity-20">
        SOUTH AFRICAN POULTRY ARCHIVE v24.0.1
      </div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-accent font-black text-3xl leading-none tracking-tighter">BASOTHO</span>
              <span className="text-white font-bold text-[10px] tracking-[0.5em] uppercase opacity-40">Pty Ltd</span>
            </Link>
            <p className="text-[13px] leading-relaxed font-light text-white/50 max-w-xs">
              An exploration of poultry excellence, sustainable farming, and functional clarity. Designed for visual impact.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-accent text-[10px] font-bold uppercase tracking-[0.4em]">System Map</h4>
            <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest">
              <li><Link to="/about" className="hover:text-white transition-colors">Heritage</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Catalogue</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Procurement</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">RFQ Portal</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">Reference</h4>
            <ul className="space-y-6 text-xs font-mono">
              <li className="flex flex-col gap-1">
                <span className="text-[9px] opacity-30 tracking-widest uppercase">Location</span>
                <span>01 Kingfisher Cres, Meyersdal, Alberton, Gauteng, 1448</span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-[9px] opacity-30 tracking-widest uppercase">Direct Line</span>
                <a href="tel:+27123456789" className="hover:text-accent transition-colors">+27 12 345 6789</a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-[9px] opacity-30 tracking-widest uppercase">SSL Verify</span>
                <span className="text-accent">ENCRYPTED // SECURE</span>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-8 justify-end items-end">
            <div className="flex gap-4">
              <a href="#" className="p-3 border border-white/10 hover:border-accent hover:text-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-3 border border-white/10 hover:border-accent hover:text-accent transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
            <button className="btn-primary w-full">Join Network</button>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] uppercase tracking-[0.4em] font-bold">© 2026 BASOTHO POULTRY SYSTEMS</p>
          <div className="flex h-[1px] w-32 bg-white/10"></div>
          <div className="font-mono text-[10px] tracking-widest text-accent">
            STABLE BUILD // ZA_0492_BUILD
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/27123456789"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-40 border-2 border-white/20"
      >
        <MessageCircle size={28} fill="currentColor" className="text-white" />
      </a>
    </footer>
  );
}

function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen pt-20"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </PageTransition>
        <Footer />
      </div>
    </Router>
  );
}
