import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Resume from './components/Resume';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import ThankYouSection from './components/ThankYouSection';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import ChipLoader from './components/ChipLoader';
// AIChatbot removed

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.backgroundColor = isDarkMode ? '#09090b' : '#fafafa';
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <ChipLoader 
          key="chip-loader" 
          isDarkMode={isDarkMode} 
          onComplete={() => setIsLoading(false)} 
        />
      ) : (
        <motion.div
          key="portfolio-app-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className={`min-h-screen relative flex flex-col justify-between transition-colors duration-500 ${
            isDarkMode 
              ? 'bg-[#09090b] text-[#f4f4f5]' 
              : 'bg-[#fafafa] text-[#18181b]'
          }`}
        >
          {/* Decorative Background Particle Grid layer */}
          <ParticleBackground isDarkMode={isDarkMode} />

          {/* Floating Top Nav bar */}
          <Navbar 
            isDarkMode={isDarkMode} 
            toggleTheme={toggleTheme} 
          />

          {/* Main Portfolio Sections wrapper */}
          <main className="flex-1 w-full z-10 space-y-12 pb-16">
            <Hero isDarkMode={isDarkMode} />

            <div className="space-y-1">
              <About isDarkMode={isDarkMode} />
              <Skills isDarkMode={isDarkMode} />
              <Projects isDarkMode={isDarkMode} />
              <Experience isDarkMode={isDarkMode} />
              <Achievements isDarkMode={isDarkMode} />
              <Resume isDarkMode={isDarkMode} />
              <Gallery isDarkMode={isDarkMode} />
              <Contact isDarkMode={isDarkMode} />
              <ThankYouSection isDarkMode={isDarkMode} />
            </div>
          </main>

          {/* Footer branding */}
          <Footer isDarkMode={isDarkMode} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
