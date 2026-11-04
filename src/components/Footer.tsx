import { useState, useEffect } from 'react';
import { Cpu, Github, Linkedin, ArrowUp } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const [personalInfo, setPersonalInfo] = useState(getPortfolioData().personalInfo);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setPersonalInfo(newData.personalInfo);
    });
    return () => unsubscribe();
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t py-12 relative z-10 transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-[#09090b] border-zinc-900/55 text-zinc-400' 
        : 'bg-zinc-50 border-zinc-200 text-zinc-500'
    }`}>
      <div className="w-[92%] max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Logo & Info */}
        <div className="flex items-center gap-2 group">
          <div className={`p-1.5 rounded-lg ${
            isDarkMode ? 'bg-blue-950/45 text-blue-400' : 'bg-blue-50 text-blue-600'
          }`}>
            <Cpu className="w-4 h-4" />
          </div>
          <span className={`font-display font-bold text-sm tracking-tight ${
            isDarkMode ? 'text-zinc-200' : 'text-zinc-800'
          }`}>
            {personalInfo.name} • Portfolio
          </span>
        </div>

        {/* Center: Social links & Quick buttons */}
        <div className="flex items-center gap-5">
          <a 
            href={personalInfo.linkedin} 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-blue-400 transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a 
            href={personalInfo.github} 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-blue-400 transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

        {/* Right Side: Back to top and Copyright */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <button 
            onClick={handleBackToTop}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all duration-300 cursor-pointer ${
              isDarkMode 
                ? 'bg-zinc-900 hover:bg-zinc-850 text-blue-400' 
                : 'bg-white border border-zinc-200 hover:bg-zinc-50 text-blue-700 shadow-xs'
            }`}
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <p className="text-[11px] font-mono opacity-80">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
