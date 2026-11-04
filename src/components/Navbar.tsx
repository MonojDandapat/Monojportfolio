import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Menu, X, Sun, Moon, Download } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDarkMode, toggleTheme }: NavbarProps) {
  const [personalInfo, setPersonalInfo] = useState(getPortfolioData().personalInfo);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setPersonalInfo(newData.personalInfo);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'py-3 sm:py-4' 
        : 'py-5 sm:py-6'
    }`}>
      <div className="w-[92%] max-w-[1200px] mx-auto">
        <nav className={`w-full px-5 py-3 rounded-2xl transition-all duration-500 flex items-center justify-between ${
          scrolled
            ? isDarkMode
              ? 'bg-[#09090b]/75 border border-zinc-800/60 shadow-lg shadow-black/40 backdrop-blur-md'
              : 'bg-white/80 border border-zinc-200/50 shadow-md shadow-zinc-150/10 backdrop-blur-md'
            : isDarkMode
              ? 'bg-transparent border border-transparent'
              : 'bg-transparent border border-transparent'
        }`}>
          {/* Brand/Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className={`p-1.5 rounded-xl transition-all duration-300 ${
              isDarkMode 
                ? 'bg-blue-600/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white shadow-inner' 
                : 'bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white shadow-xs'
            }`}>
              <Cpu className="w-5 h-5 transition-transform duration-500 group-hover:rotate-[360deg]" />
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-extrabold text-sm sm:text-base leading-none tracking-tight transition-colors duration-300 ${
                isDarkMode ? 'text-zinc-100 group-hover:text-blue-400' : 'text-zinc-900 group-hover:text-blue-600'
              }`}>
                Monoj Dandapat
              </span>
              <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-500 uppercase mt-0.5">
                ECE • VLSI • Embedded
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                  isDarkMode
                    ? 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/40'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/50'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Actions: Theme Switcher & CV Download */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                isDarkMode
                  ? 'bg-zinc-900 hover:bg-zinc-850 text-yellow-400 hover:text-yellow-300 border border-zinc-850'
                  : 'bg-zinc-100 hover:bg-zinc-200/70 text-zinc-600 hover:text-zinc-800 border border-zinc-200/50'
              }`}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Resume Button */}
            <a
              href="#resume"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                isDarkMode
                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/10 hover:shadow-blue-500/20'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/15'
              }`}
            >
              Resume
              <Download className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Actions block */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Theme Switcher */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl transition-all ${
                isDarkMode
                  ? 'bg-zinc-900 text-yellow-400 border border-zinc-850'
                  : 'bg-zinc-100 text-zinc-600 border border-zinc-200/50'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl transition-all ${
                isDarkMode
                  ? 'bg-zinc-900 text-zinc-300 border border-zinc-850'
                  : 'bg-zinc-100 text-zinc-600 border border-zinc-200/50'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className={`absolute left-0 right-0 mt-2 mx-1 p-5 rounded-2xl border shadow-xl z-40 backdrop-blur-xl ${
                isDarkMode
                  ? 'bg-[#09090b]/95 border-zinc-850 text-zinc-100'
                  : 'bg-white/95 border-zinc-200/80 text-zinc-900'
              }`}
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-mono font-bold uppercase tracking-wider transition-all ${
                      isDarkMode
                        ? 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/40'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/50'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}

                <div className={`h-[1px] my-2 ${isDarkMode ? 'bg-zinc-850' : 'bg-zinc-200'}`} />

                {/* Resume Download Mobile CTA */}
                <a
                  href="#resume"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-widest transition-all ${
                    isDarkMode
                      ? 'bg-blue-600 text-white hover:bg-blue-500'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  Download Resume
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
