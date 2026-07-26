import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';

interface MagicLampProps {
  isOpen: boolean;
  isShaking: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onClick: () => void;
}

export const MagicLamp: React.FC<MagicLampProps> = ({
  isOpen,
  isShaking,
  isMuted,
  onToggleMute,
  onClick,
}) => {
  return (
    <div className="relative group cursor-pointer select-none">
      {/* Audio Mute Toggle Pill floating above lamp */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleMute();
        }}
        title={isMuted ? 'Unmute Magic Sound Effects' : 'Mute Sound Effects'}
        className="absolute -top-8 right-0 z-30 px-1.5 py-0.5 rounded-full bg-zinc-900/90 border border-cyan-500/30 text-cyan-300 hover:text-white hover:bg-cyan-600/30 backdrop-blur-md transition-all shadow-md text-[10px] flex items-center gap-1"
      >
        {isMuted ? <VolumeX className="w-3 h-3 text-zinc-400" /> : <Volume2 className="w-3 h-3 text-cyan-400 animate-pulse" />}
        <span className="text-[9px] font-mono hidden sm:inline">{isMuted ? 'Muted' : 'Sound'}</span>
      </button>

      {/* Sleek Mystical Aura Glow behind lamp matching UI */}
      <motion.div
        animate={{
          scale: isOpen ? [1.05, 1.2, 1.05] : [0.95, 1.1, 0.95],
          opacity: isOpen ? [0.5, 0.8, 0.5] : [0.3, 0.55, 0.3],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 -m-3 rounded-full bg-gradient-to-tr from-cyan-500/30 via-indigo-500/20 to-amber-400/30 blur-xl pointer-events-none"
      />

      {/* Main Lamp Container - Scaled down for compact sleekness */}
      <motion.div
        animate={
          isShaking
            ? {
                x: [-4, 4, -4, 4, -2, 2, 0],
                y: [-2, 2, -2, 2, 0],
                rotate: [-6, 6, -4, 4, 0],
                scale: [1, 1.1, 1.03],
              }
            : {
                y: [0, -5, 0],
                rotate: [0, 1, -1, 0],
              }
        }
        transition={
          isShaking
            ? { duration: 0.5, ease: 'easeOut' }
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
        onClick={onClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative z-20 w-16 h-13 sm:w-18 sm:h-14 flex items-center justify-center filter drop-shadow-[0_4px_12px_rgba(56,189,248,0.35)]"
      >
        {/* Sleek 3D SVG Magic Aladdin Lamp matching dark UI tech theme */}
        <svg
          viewBox="0 0 200 150"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Cyber Metallic Gold & Cyan Body Gradient */}
            <linearGradient id="cyberGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="35%" stopColor="#f59e0b" />
              <stop offset="70%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Specular Highlight */}
            <linearGradient id="cyberHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>

            {/* Cyan Spout Emitter */}
            <radialGradient id="cyanSpout" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.8" />
            </radialGradient>

            {/* Floor Shadow */}
            <linearGradient id="lampShadow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,0,0,0)" />
              <stop offset="50%" stopColor="rgba(0,0,0,0.6)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>
          </defs>

          {/* Base Shadow */}
          <ellipse cx="100" cy="142" rx="42" ry="5" fill="url(#lampShadow)" />

          {/* Lamp Base Stand */}
          <path
            d="M75 132 C75 125, 125 125, 125 132 L130 140 C130 142, 70 142, 70 140 Z"
            fill="url(#cyberGold)"
            stroke="#0284c7"
            strokeWidth="1.2"
          />

          {/* Main Lamp Body Bowl */}
          <path
            d="M45 80 C30 80, 20 100, 35 118 C50 132, 150 132, 165 118 C180 100, 170 80, 155 80 Z"
            fill="url(#cyberGold)"
            stroke="#0f172a"
            strokeWidth="1.5"
          />

          {/* Highlight Specular Curve on Body */}
          <path
            d="M50 86 C65 82, 135 82, 150 86 C120 100, 80 100, 50 86 Z"
            fill="url(#cyberHighlight)"
          />

          {/* Tech Engraved Accent Line */}
          <path
            d="M40 100 C70 108, 130 108, 160 100"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeDasharray="4 2"
            fill="none"
          />

          {/* Long Spout extending left */}
          <path
            d="M45 85 C25 80, 5 65, 15 42 C18 36, 28 36, 32 44 C26 58, 42 70, 55 76 Z"
            fill="url(#cyberGold)"
            stroke="#0284c7"
            strokeWidth="1.2"
          />

          {/* Spout Tip Glowing Nozzle */}
          <ellipse cx="18" cy="40" rx="8" ry="4.5" fill="url(#cyanSpout)" />
          <circle cx="18" cy="40" r="3" fill="#ffffff" />

          {/* Spout Light Emitter */}
          {(isOpen || isShaking) && (
            <path
              d="M18 38 L4 12 L32 12 Z"
              fill="url(#cyanSpout)"
              className="animate-pulse opacity-90"
            />
          )}

          {/* Lamp Handle extending right */}
          <path
            d="M152 82 C185 70, 195 105, 175 120 C165 128, 155 120, 158 112 C172 100, 168 85, 148 90 Z"
            fill="url(#cyberGold)"
            stroke="#0284c7"
            strokeWidth="1.2"
          />

          {/* Top Lid Neck */}
          <path
            d="M85 78 C85 72, 115 72, 115 78 Z"
            fill="url(#cyberGold)"
            stroke="#0284c7"
            strokeWidth="1.2"
          />

          {/* Ornate Lid Dome */}
          <path
            d="M88 74 C88 60, 112 60, 112 74 Z"
            fill="url(#cyberGold)"
            stroke="#38bdf8"
            strokeWidth="1.2"
          />

          {/* Lid Knob Gem */}
          <circle cx="100" cy="56" r="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          <circle cx="98.5" cy="54.5" r="1.2" fill="#ffffff" />
        </svg>

        {/* Floating Sparkle Badge */}
        <div className="absolute -top-1 -right-1 p-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-amber-300 text-slate-950 shadow-sm animate-bounce">
          <Sparkles className="w-3 h-3" />
        </div>

        {/* Sleek Callout Tag when idle */}
        {!isOpen && !isShaking && (
          <motion.div
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded-full bg-zinc-900/90 text-cyan-300 text-[9px] font-semibold tracking-wide border border-cyan-500/40 shadow-md pointer-events-none"
          >
            Magic Lamp ✨
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
