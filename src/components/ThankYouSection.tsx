import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Mail, FileText, Linkedin, Github, Rocket, Heart, Sparkles, Quote, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface ThankYouSectionProps {
  isDarkMode: boolean;
}

export default function ThankYouSection({ isDarkMode }: ThankYouSectionProps) {
  const [personalInfo, setPersonalInfo] = useState(getPortfolioData().personalInfo);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [showHeartSurprise, setShowHeartSurprise] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.35, once: true });

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setPersonalInfo(newData.personalInfo);
    });
    return () => unsubscribe();
  }, []);

  // Trigger entrance effects when scrolled into view
  useEffect(() => {
    if (isInView && !hasTriggered) {
      setHasTriggered(true);

      // Light, elegant confetti burst
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.85 },
          colors: ['#38bdf8', '#fbbf24', '#818cf8', '#34d399', '#f472b6'],
          disableForReducedMotion: true,
        });
      } catch (e) {
        // Fallback gracefully if confetti unavailable
      }

      // Show extra surprise message after 2 seconds
      const timer = setTimeout(() => {
        setShowHeartSurprise(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isInView, hasTriggered]);

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToResume = () => {
    const resumeElem = document.getElementById('resume');
    if (resumeElem) {
      resumeElem.scrollIntoView({ behavior: 'smooth' });
    } else if (personalInfo.resumeUrl) {
      window.open(personalInfo.resumeUrl, '_blank');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="thank-you"
      className="relative w-full py-20 px-4 sm:px-6 overflow-hidden select-none"
    >
      {/* Ambient Animated Gradient & Particle Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Glowing Orbs */}
        <div className={`absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full blur-[120px] transition-opacity duration-1000 ${
          isDarkMode ? 'bg-gradient-to-r from-cyan-500/20 via-blue-600/15 to-amber-500/15' : 'bg-gradient-to-r from-cyan-300/30 via-blue-200/25 to-amber-200/30'
        }`} />

        <div className={`absolute bottom-0 right-10 w-96 h-96 rounded-full blur-[100px] ${
          isDarkMode ? 'bg-amber-500/10' : 'bg-amber-300/20'
        }`} />

        <div className={`absolute top-1/2 left-10 w-80 h-80 rounded-full blur-[90px] ${
          isDarkMode ? 'bg-cyan-500/10' : 'bg-cyan-300/20'
        }`} />

        {/* Floating Stars / Sparkle SVG dots */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-10 left-[15%] w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <div className="absolute top-24 right-[20%] w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <div className="absolute bottom-20 left-[25%] w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <div className="absolute bottom-12 right-[15%] w-2.5 h-2.5 rounded-full bg-amber-300 animate-ping" />
        </div>
      </div>

      {/* Main Glassmorphism Container */}
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`relative rounded-3xl p-6 sm:p-12 border shadow-2xl backdrop-blur-2xl transition-all ${
            isDarkMode
              ? 'bg-zinc-950/80 border-zinc-800/80 shadow-black/80'
              : 'bg-white/90 border-zinc-200/80 shadow-zinc-200/60'
          }`}
        >
          {/* Subtle Top Accent Glow Line */}
          <div className="absolute top-0 left-12 right-12 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-amber-400 opacity-70" />

          {/* Section Header with Staggered Entrance */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wide border shadow-sm bg-gradient-to-r from-cyan-500/10 via-amber-500/10 to-indigo-500/10 border-cyan-500/30 text-cyan-400"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              <span>Final Portfolio Chapter</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className={`text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}
            >
              ✨ Thank You for Visiting My Portfolio
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className={`text-sm sm:text-base leading-relaxed font-sans ${
                isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
              }`}
            >
              Thank you for taking the time to explore my work. Every project on this website represents countless hours of learning, creativity, and problem-solving.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className={`text-xs sm:text-sm leading-relaxed font-sans ${
                isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              I truly appreciate your visit and hope my work has inspired confidence in my skills and passion for technology. If you believe we can build something amazing together, I'd be delighted to connect with you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="pt-2"
            >
              <span className="inline-block px-4 py-1.5 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-amber-500/20 to-indigo-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-bold tracking-wide">
                🚀 Let's create something extraordinary.
              </span>
            </motion.div>
          </div>

          {/* Interactive Call-To-Action Buttons Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-8 pt-8 border-t border-zinc-800/60 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            {/* Contact Me */}
            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>

            {/* Let's Work Together */}
            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 hover:from-amber-300 hover:to-yellow-400 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Rocket className="w-4 h-4" />
              <span>Let's Work Together</span>
            </button>

            {/* Download Resume */}
            <button
              type="button"
              onClick={scrollToResume}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                isDarkMode
                  ? 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:border-cyan-400 hover:text-cyan-300'
                  : 'bg-zinc-100 border-zinc-300 text-zinc-800 hover:bg-zinc-200 hover:border-cyan-500'
              }`}
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Download Resume</span>
            </button>

            {/* LinkedIn */}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all hover:scale-105 active:scale-95 ${
                  isDarkMode
                    ? 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:border-blue-500 hover:text-blue-400'
                    : 'bg-zinc-100 border-zinc-300 text-zinc-800 hover:bg-zinc-200 hover:border-blue-600'
                }`}
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>
            )}

            {/* GitHub */}
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all hover:scale-105 active:scale-95 ${
                  isDarkMode
                    ? 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:border-amber-400 hover:text-amber-300'
                    : 'bg-zinc-100 border-zinc-300 text-zinc-800 hover:bg-zinc-200 hover:border-amber-500'
                }`}
              >
                <Github className="w-4 h-4 text-amber-400" />
                <span>GitHub</span>
              </a>
            )}
          </motion.div>

          {/* Signature Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className={`mt-10 p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left ${
              isDarkMode
                ? 'bg-zinc-900/60 border-zinc-800'
                : 'bg-zinc-100/80 border-zinc-200'
            }`}
          >
            <div className="flex items-center gap-3">
              {personalInfo.profilePictureUrl && (
                <img
                  src={personalInfo.profilePictureUrl}
                  alt={personalInfo.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-cyan-400 shadow-md shrink-0"
                />
              )}
              <div>
                <p className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold">
                  With gratitude,
                </p>
                <h3 className={`text-base font-bold ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
                  {personalInfo.name}
                </h3>
                <p className="text-xs text-zinc-400 font-sans">
                  {personalInfo.title || 'Electronics & Communication Engineer'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center sm:justify-end gap-1.5 text-[11px] font-mono text-zinc-400">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                VLSI
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Embedded Systems
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                AI
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                Blockchain
              </span>
              <span className="px-2 py-0.5 rounded bg-pink-500/10 text-pink-300 border border-pink-500/20">
                Web Dev
              </span>
            </div>
          </motion.div>

          {/* Surprise Heart Banner (Appears 2 Seconds After Scroll) */}
          <AnimatePresence>
            {showHeartSurprise && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ type: 'spring', damping: 15 }}
                className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-rose-500/20 via-amber-500/15 to-cyan-500/20 border border-rose-500/40 backdrop-blur-md flex items-center justify-center gap-3 text-center shadow-lg"
              >
                <motion.div
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className="text-rose-400 shrink-0"
                >
                  <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                </motion.div>

                <div className="text-xs sm:text-sm font-semibold text-rose-200">
                  <span>Thanks for scrolling all the way to the end. </span>
                  <span className="text-amber-300 font-bold">You're awesome! ✨</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Inspirational Quote */}
          <div className="mt-8 pt-6 border-t border-zinc-800/40 text-center">
            <Quote className="w-5 h-5 mx-auto text-amber-400/80 mb-2" />
            <blockquote className={`italic text-xs sm:text-sm font-serif ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
              "The journey of innovation begins with curiosity."
            </blockquote>
            <p className="text-[11px] font-mono text-cyan-400 mt-1">
              — Monoj Dandapat
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
