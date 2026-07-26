import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu } from 'lucide-react';

interface ChipLoaderProps {
  onComplete: () => void;
  isDarkMode: boolean;
  key?: string;
}

export default function ChipLoader({ onComplete, isDarkMode }: ChipLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('INIT');

  useEffect(() => {
    // Stage transition text
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 4;
        if (next >= 100) {
          clearInterval(interval);
          setStage('READY');
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }

        if (next > 75) {
          setStage('OPTIMIZING LAYOUT');
        } else if (next > 45) {
          setStage('ROUTING SIGNALS');
        } else if (next > 20) {
          setStage('SYNTHESIZING CORES');
        }
        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      key="chip-loader-root"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className={`fixed inset-0 flex flex-col items-center justify-center p-6 z-50 overflow-hidden font-mono select-none ${
        isDarkMode ? 'bg-[#09090b]' : 'bg-[#fafafa]'
      }`}
    >
      {/* Dynamic Grid Background Accent */}
      <div 
        className={`absolute inset-0 opacity-[0.03] transition-opacity duration-500 pointer-events-none ${
          isDarkMode ? 'bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]' : 'bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:24px_24px]'
        }`} 
      />

      {/* Decorative Silicon Wafer Ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div className={`w-[500px] h-[500px] rounded-full border border-dashed transition-colors duration-500 ${
          isDarkMode ? 'border-zinc-800' : 'border-zinc-300'
        } animate-[spin_120s_linear_infinite]`} />
        <div className={`absolute w-[400px] h-[400px] rounded-full border border-dashed transition-colors duration-500 ${
          isDarkMode ? 'border-zinc-800' : 'border-zinc-300'
        } animate-[spin_80s_linear_infinite_reverse]`} />
      </div>

      <div className="relative w-72 flex flex-col items-center space-y-10 z-10">
        
        {/* The Microchip / Wafer Wrapper */}
        <div className="relative flex items-center justify-center w-48 h-48">
          
          {/* Circular Progress Ring Tracker */}
          <svg className="absolute w-52 h-52 -rotate-90 transform" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="88"
              className={`fill-none stroke-2 transition-colors duration-500 ${
                isDarkMode ? 'stroke-zinc-900' : 'stroke-zinc-200'
              }`}
            />
            <motion.circle
              cx="100"
              cy="100"
              r="88"
              className="fill-none stroke-[2.5]"
              stroke={isDarkMode ? '#06b6d4' : '#0ea5e9'} // cyan-500 / sky-500
              strokeDasharray={2 * Math.PI * 88}
              initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - progress / 100) }}
              transition={{ ease: 'easeOut' }}
              strokeLinecap="round"
            />
          </svg>

          {/* Pulse Waves radiating from chip */}
          <AnimatePresence>
            {progress > 0 && (
              <motion.div
                key="pulse-1"
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{ scale: 1.3, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
                className={`absolute w-36 h-36 rounded-3xl border transition-colors duration-500 ${
                  isDarkMode ? 'border-cyan-500/20 bg-cyan-500/5' : 'border-sky-500/20 bg-sky-500/5'
                }`}
              />
            )}
          </AnimatePresence>

          {/* Silicon Die outer frame */}
          <motion.div
            animate={{ 
              boxShadow: isDarkMode 
                ? [
                    "0 0 15px rgba(6, 182, 212, 0.15)",
                    "0 0 35px rgba(6, 182, 212, 0.35)",
                    "0 0 15px rgba(6, 182, 212, 0.15)"
                  ]
                : [
                    "0 0 15px rgba(14, 165, 233, 0.1)",
                    "0 0 30px rgba(14, 165, 233, 0.25)",
                    "0 0 15px rgba(14, 165, 233, 0.1)"
                  ]
            }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className={`relative w-36 h-36 rounded-3xl p-1 border-2 transition-all duration-500 flex items-center justify-center ${
              isDarkMode 
                ? 'border-zinc-800 bg-zinc-950/90' 
                : 'border-zinc-200 bg-white'
            }`}
          >
            {/* Silicon wafer visual subdivisions */}
            <div className="absolute inset-2 border border-dashed border-zinc-500/20 rounded-2xl grid grid-cols-3 grid-rows-3 gap-0.5 p-0.5">
              {[...Array(9)].map((_, i) => (
                <div key={i} className={`rounded-sm transition-colors duration-300 ${
                  progress > (i + 1) * 10
                    ? isDarkMode ? 'bg-cyan-950/40 border border-cyan-500/10' : 'bg-sky-50/50 border border-sky-400/20'
                    : 'bg-transparent'
                }`} />
              ))}
            </div>

            {/* Microchip Center core */}
            <motion.div 
              animate={{ 
                scale: [0.96, 1.04, 0.96],
              }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className={`relative w-16 h-16 rounded-xl flex items-center justify-center shadow-md transition-all duration-500 border ${
                isDarkMode 
                  ? 'bg-zinc-900 border-zinc-700 text-cyan-400' 
                  : 'bg-zinc-100 border-zinc-200 text-sky-500'
              }`}
            >
              <Cpu className="w-8 h-8" />
              
              {/* Core Active status dot */}
              <span className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ${
                progress === 100 
                  ? 'bg-emerald-500 animate-pulse' 
                  : isDarkMode ? 'bg-cyan-500 animate-ping' : 'bg-sky-500 animate-ping'
              }`} />
            </motion.div>

            {/* External Connection Pins (Silicon package legs) */}
            {/* Top Pins */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 flex space-x-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`w-1 h-1.5 rounded-b-sm transition-colors duration-300 ${
                  progress > 15 ? (isDarkMode ? 'bg-cyan-400' : 'bg-sky-500') : 'bg-zinc-600'
                }`} />
              ))}
            </div>
            {/* Bottom Pins */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex space-x-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`w-1 h-1.5 rounded-t-sm transition-colors duration-300 ${
                  progress > 70 ? (isDarkMode ? 'bg-cyan-400' : 'bg-sky-500') : 'bg-zinc-600'
                }`} />
              ))}
            </div>
            {/* Left Pins */}
            <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 flex flex-col space-y-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`h-1 w-1.5 rounded-r-sm transition-colors duration-300 ${
                  progress > 35 ? (isDarkMode ? 'bg-cyan-400' : 'bg-sky-500') : 'bg-zinc-600'
                }`} />
              ))}
            </div>
            {/* Right Pins */}
            <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 flex flex-col space-y-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`h-1 w-1.5 rounded-l-sm transition-colors duration-300 ${
                  progress > 55 ? (isDarkMode ? 'bg-cyan-400' : 'bg-sky-500') : 'bg-zinc-600'
                }`} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Text Details & Status Diagnostics */}
        <div className="flex flex-col items-center space-y-3 w-full">
          {/* Progress Percentage */}
          <div className="relative">
            <span className={`text-4xl font-extrabold tracking-wider ${
              isDarkMode ? 'text-zinc-100' : 'text-zinc-850'
            }`}>
              {progress}%
            </span>
          </div>

          {/* Current synthesis stage */}
          <div className="h-6 flex items-center justify-center">
            <motion.p
              key={stage}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className={`text-[10px] font-bold tracking-widest uppercase text-center ${
                progress === 100 
                  ? 'text-emerald-500' 
                  : isDarkMode ? 'text-cyan-400' : 'text-sky-500'
              }`}
            >
              {stage === 'READY' ? '✔ POWER ON SUCCESSFUL' : `⚙ ${stage}...`}
            </motion.p>
          </div>

          {/* Tech Spec Indicator */}
          <div className="pt-2">
            <p className="text-[9px] text-zinc-500 uppercase tracking-widest text-center">
              MONOJ DANDAPAT • ECE • HARDWARE LABS
            </p>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
