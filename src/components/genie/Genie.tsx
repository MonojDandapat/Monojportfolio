import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface GenieProps {
  isEmerging: boolean;
  isSpeaking: boolean;
  isVanishing: boolean;
  onSpeechDone?: () => void;
}

export const Genie: React.FC<GenieProps> = ({
  isEmerging,
  isSpeaking,
  isVanishing,
}) => {
  const [blink, setBlink] = useState(false);
  const [wave, setWave] = useState(true);

  // Natural eye blinking timer
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 200);
    }, 3500);
    return () => clearInterval(blinkInterval);
  }, []);

  // Periodic waving arm gesture
  useEffect(() => {
    const waveInterval = setInterval(() => {
      setWave(true);
      setTimeout(() => setWave(false), 2500);
    }, 8000);
    return () => clearInterval(waveInterval);
  }, []);

  return (
    <AnimatePresence>
      {!isVanishing && (
        <motion.div
          initial={{ opacity: 0, scale: 0.1, y: 120, rotate: -15 }}
          animate={
            isEmerging
              ? { opacity: 1, scale: 1, y: 0, rotate: 0 }
              : {
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                  rotate: [-1.5, 1.5, -1.5],
                }
          }
          exit={{
            opacity: 0,
            scale: 0.1,
            y: 120,
            rotate: 20,
            transition: { duration: 0.8, ease: 'easeInOut' },
          }}
          transition={
            isEmerging
              ? { duration: 0.9, type: 'spring', damping: 14 }
              : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative w-28 h-36 sm:w-32 sm:h-40 select-none flex flex-col items-center justify-end overflow-visible filter drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]"
        >
          {/* Ethereal Mystical Blue Aura Glow */}
          <div className="absolute inset-0 -m-8 rounded-full bg-gradient-to-t from-cyan-500/30 via-indigo-500/20 to-blue-400/40 blur-2xl pointer-events-none animate-pulse" />

          {/* 3D SVG Genie Body */}
          <svg
            viewBox="0 0 240 320"
            className="w-full h-full overflow-visible z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Ethereal Cyan Blue Skin Gradient */}
              <linearGradient id="genieSkin" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#bae6fd" />
                <stop offset="35%" stopColor="#38bdf8" />
                <stop offset="75%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#0369a1" />
              </linearGradient>

              {/* Glowing Inner Magic Body */}
              <linearGradient id="genieInner" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
              </linearGradient>

              {/* Gold Accessories Gradient */}
              <linearGradient id="genieGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>

              {/* Vest Dark Indigo Gradient */}
              <linearGradient id="genieVest" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#312e81" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>

              {/* Eye Glow Radial */}
              <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#38bdf8" />
              </radialGradient>
            </defs>

            {/* 1. Mystical Lower Body Smoke Tail (connecting to lamp) */}
            <path
              d="M120 180 C80 210, 160 250, 110 280 C90 300, 120 310, 120 320 C120 310, 150 290, 130 270 C180 240, 110 210, 140 180 Z"
              fill="url(#genieSkin)"
              opacity="0.85"
            />
            <path
              d="M120 185 C95 215, 145 245, 115 275 C100 290, 120 315, 120 320 C120 315, 135 295, 125 275 C155 245, 115 215, 135 185 Z"
              fill="url(#genieInner)"
            />

            {/* 2. Genie Torso & Chest */}
            <path
              d="M75 120 C75 90, 165 90, 165 120 C175 150, 150 185, 120 185 C90 185, 65 150, 75 120 Z"
              fill="url(#genieSkin)"
              stroke="#0284c7"
              strokeWidth="1.5"
            />

            {/* Chest Highlight Lines */}
            <path
              d="M90 125 C105 135, 135 135, 150 125"
              stroke="#7dd3fc"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* 3. Golden Magic Vest */}
            <path
              d="M75 120 C85 110, 100 145, 100 160 C85 160, 70 140, 75 120 Z"
              fill="url(#genieVest)"
              stroke="url(#genieGold)"
              strokeWidth="2"
            />
            <path
              d="M165 120 C155 110, 140 145, 140 160 C155 160, 170 140, 165 120 Z"
              fill="url(#genieVest)"
              stroke="url(#genieGold)"
              strokeWidth="2"
            />

            {/* Golden Belt */}
            <rect x="95" y="172" width="50" height="10" rx="3" fill="url(#genieGold)" />
            <circle cx="120" cy="177" r="4" fill="#ef4444" stroke="#fef08a" strokeWidth="1" />

            {/* 4. Left Arm (resting / gesturing) */}
            <path
              d="M75 125 C50 135, 40 155, 55 170 C62 177, 72 165, 65 155 C55 145, 65 135, 78 132 Z"
              fill="url(#genieSkin)"
            />
            <rect x="48" y="158" width="14" height="8" rx="2" fill="url(#genieGold)" />

            {/* 5. Right Arm (Waving Gesture) */}
            <g className={wave ? 'animate-bounce' : ''}>
              <path
                d="M165 125 C190 110, 205 90, 215 70 C220 62, 210 58, 202 68 C192 85, 180 100, 162 118 Z"
                fill="url(#genieSkin)"
              />
              <rect x="198" y="75" width="14" height="8" rx="2" fill="url(#genieGold)" />

              {/* Hand & Fingers */}
              <circle cx="215" cy="65" r="8" fill="url(#genieSkin)" />
              {/* Magic sparkle off hand */}
              <circle cx="225" cy="55" r="3" fill="#fef08a" className="animate-ping" />
            </g>

            {/* 6. Genie Neck & Head */}
            <path
              d="M105 95 C105 85, 135 85, 135 95 Z"
              fill="url(#genieSkin)"
            />
            {/* Head oval */}
            <ellipse cx="120" cy="72" rx="28" ry="32" fill="url(#genieSkin)" />

            {/* Pointy Ears */}
            <path d="M92 70 C80 62, 82 78, 93 76 Z" fill="url(#genieSkin)" />
            <path d="M148 70 C160 62, 158 78, 147 76 Z" fill="url(#genieSkin)" />

            {/* Genie Beard & Mustache */}
            <path
              d="M105 82 C112 96, 128 96, 135 82 C138 98, 120 112, 120 112 C120 112, 102 98, 105 82 Z"
              fill="#0f172a"
            />
            <path
              d="M102 78 Q120 88 138 78 Q120 82 102 78 Z"
              fill="#1e293b"
            />

            {/* Expressive Eyes */}
            {blink ? (
              // Blinked eyes
              <>
                <path d="M104 64 Q112 68 116 64" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M124 64 Q128 68 136 64" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
              </>
            ) : (
              // Open Glowing Eyes
              <>
                <ellipse cx="110" cy="63" rx="5" ry="6" fill="url(#eyeGlow)" />
                <circle cx="110" cy="63" r="2.5" fill="#0284c7" />
                <circle cx="111.5" cy="61.5" r="1" fill="#ffffff" />

                <ellipse cx="130" cy="63" rx="5" ry="6" fill="url(#eyeGlow)" />
                <circle cx="130" cy="63" r="2.5" fill="#0284c7" />
                <circle cx="131.5" cy="61.5" r="1" fill="#ffffff" />
              </>
            )}

            {/* Eyebrows */}
            <path d="M103 54 Q110 50 117 55" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M123 55 Q130 50 137 54" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Smiling Mouth */}
            <path
              d={isSpeaking ? "M112 78 Q120 88 128 78 Z" : "M112 76 Q120 83 128 76"}
              fill={isSpeaking ? "#ef4444" : "none"}
              stroke="#0f172a"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* 7. Majestic Turban & Jewel */}
            <path
              d="M92 52 C92 30, 148 30, 148 52 C148 58, 92 58, 92 52 Z"
              fill="url(#genieVest)"
              stroke="url(#genieGold)"
              strokeWidth="2"
            />
            {/* Top Turban Feather / Ponytail */}
            <path
              d="M120 32 C125 10, 145 12, 150 25 C140 28, 128 28, 120 32 Z"
              fill="url(#genieGold)"
            />

            {/* Turban Center Ruby Jewel */}
            <polygon points="120,38 126,46 120,54 114,46" fill="#0ea5e9" stroke="#fef08a" strokeWidth="1.5" />
            <circle cx="120" cy="46" r="2" fill="#ffffff" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
