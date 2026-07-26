import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Linkedin, Github, Mail, Cpu, Layers, Activity, Sparkles, Check, ArrowRight, Play, RefreshCw, Zap, Terminal, Code2, CircuitBoard } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface HeroProps {
  isDarkMode: boolean;
}

type WaveformType = 'sine' | 'square' | 'triangle';
type GateType = 'and' | 'or' | 'xor' | 'nand';

export default function Hero({ isDarkMode }: HeroProps) {
  const [personalInfo, setPersonalInfo] = useState(getPortfolioData().personalInfo);
  const [activeLabTab, setActiveLabTab] = useState<'oscilloscope' | 'logic-gate'>('oscilloscope');
  const [activeDomainTab, setActiveDomainTab] = useState<'rtl' | 'embedded' | 'software'>('rtl');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [typedText, setTypedText] = useState('');
  const fullText = "Transforming Ideas into Innovation...";

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setPersonalInfo(newData.personalInfo);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timeoutId: any;

    const tick = () => {
      setTypedText(fullText.slice(0, index));

      let delta = isDeleting ? 30 : 60; // Deleting is faster than typing

      if (!isDeleting && index === fullText.length) {
        // Full text reached, pause before deleting
        isDeleting = true;
        delta = 2500; // Pause for 2.5s
      } else if (isDeleting && index === 0) {
        // Fully deleted, pause before typing again
        isDeleting = false;
        delta = 600; // Pause for 0.6s
      }

      if (isDeleting) {
        index--;
      } else {
        index++;
      }

      timeoutId = setTimeout(tick, delta);
    };

    tick();

    return () => clearTimeout(timeoutId);
  }, []);

  // Oscilloscope States
  const [waveType, setWaveType] = useState<WaveformType>('sine');
  const [frequency, setFrequency] = useState<number>(100); // 10Hz to 200Hz
  const [amplitude, setAmplitude] = useState<number>(3.5); // 1V to 5V
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Logic Gate States
  const [inputA, setInputA] = useState<boolean>(false);
  const [inputB, setInputB] = useState<boolean>(true);
  const [selectedGate, setSelectedGate] = useState<GateType>('and');

  // Copy email action
  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Oscilloscope Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeLabTab !== 'oscilloscope') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let offset = 0;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      const w = canvas.width / window.devicePixelRatio;
      const h = canvas.height / window.devicePixelRatio;

      // Clear with vintage phosphor grid trail
      ctx.fillStyle = isDarkMode ? 'rgba(9, 9, 11, 0.2)' : 'rgba(255, 255, 255, 0.2)';
      ctx.fillRect(0, 0, w, h);

      // Draw Grid Lines (Scope Division lines)
      ctx.strokeStyle = isDarkMode ? 'rgba(6, 182, 212, 0.08)' : 'rgba(79, 70, 229, 0.06)';
      ctx.lineWidth = 1;
      const divisionsX = 10;
      const divisionsY = 6;
      for (let i = 1; i < divisionsX; i++) {
        ctx.beginPath();
        ctx.moveTo((w / divisionsX) * i, 0);
        ctx.lineTo((w / divisionsX) * i, h);
        ctx.stroke();
      }
      for (let i = 1; i < divisionsY; i++) {
        ctx.beginPath();
        ctx.moveTo(0, (h / divisionsY) * i);
        ctx.lineTo(w, (h / divisionsY) * i);
        ctx.stroke();
      }

      // Draw Center Reference Axes
      ctx.strokeStyle = isDarkMode ? 'rgba(6, 182, 212, 0.25)' : 'rgba(79, 70, 229, 0.2)';
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Waveform
      ctx.strokeStyle = isDarkMode ? '#22d3ee' : '#4f46e5'; // neon cyan or indigo
      ctx.lineWidth = 2.5;
      ctx.shadowColor = isDarkMode ? 'rgba(34, 211, 238, 0.4)' : 'rgba(79, 70, 229, 0.2)';
      ctx.shadowBlur = isDarkMode ? 8 : 4;
      ctx.beginPath();

      const midY = h / 2;
      const maxAmp = h * 0.35; // Maximum bounds
      const scaledAmp = (amplitude / 5) * maxAmp;

      for (let x = 0; x < w; x++) {
        const radians = (x / w) * (frequency / 25) * Math.PI * 2 + offset;
        let y = midY;

        if (waveType === 'sine') {
          y = midY + Math.sin(radians) * scaledAmp;
        } else if (waveType === 'square') {
          y = midY + (Math.sin(radians) >= 0 ? 1 : -1) * scaledAmp;
        } else if (waveType === 'triangle') {
          // Triangle Wave formula: (2/pi) * arcsin(sin(x))
          y = midY + (2 / Math.PI) * Math.asin(Math.sin(radians)) * scaledAmp;
        }

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Offset step for horizontal scrolling motion
      offset += (frequency / 500);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [waveType, frequency, amplitude, isDarkMode, activeLabTab]);

  // Logic Gate Solver
  const getGateOutput = (): boolean => {
    switch (selectedGate) {
      case 'and': return inputA && inputB;
      case 'or': return inputA || inputB;
      case 'xor': return inputA !== inputB;
      case 'nand': return !(inputA && inputB);
    }
  };

  const gateOutput = getGateOutput();

  const getGateVerilog = (): string => {
    switch (selectedGate) {
      case 'and': return 'assign Y = A & B;';
      case 'or': return 'assign Y = A | B;';
      case 'xor': return 'assign Y = A ^ B;';
      case 'nand': return 'assign Y = ~(A & B);';
    }
  };

  return (
    <section id="home" className="pt-28 pb-16 relative overflow-hidden wafer-grid dark:wafer-grid-dark">
      <div className="w-[92%] max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Personal info & Quick links */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Status Indicator Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono font-bold text-blue-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              #OPENTOWORK • INTERNSHIP SEEKER
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-8">
              <div className="space-y-4 flex-1">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-tight">
                  Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">{personalInfo.name}</span>
                </h1>
                <h2 className={`font-mono text-base sm:text-lg font-bold tracking-tight ${
                  isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}>
                  {personalInfo.title}
                </h2>
                <p className={`font-mono text-sm sm:text-base font-semibold tracking-tight min-h-[1.5rem] flex items-center ${
                  isDarkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  <span>{typedText}</span>
                  <span className="w-1.5 h-4 ml-1 bg-current animate-pulse rounded-xs" />
                </p>
              </div>

              {/* Enhanced Square Photo of Monoj on the right with Big Frame & Pro 3D/Floating Animation */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1,
                  y: [0, -8, 0],
                }}
                transition={{ 
                  scale: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.8 },
                  y: { 
                    repeat: Infinity, 
                    duration: 6, 
                    ease: "easeInOut" 
                  }
                }}
                whileHover={{ 
                  scale: 1.08, 
                  rotateY: 8, 
                  rotateX: -5,
                  z: 10,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                style={{ perspective: 1200, transformStyle: "preserve-3d" }}
                className="relative group shrink-0 self-start sm:self-center cursor-pointer"
              >
                {/* Advanced pulsing & rotating multi-color modern backdrop glow */}
                <motion.div 
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ 
                    rotate: { repeat: Infinity, duration: 15, ease: 'linear' },
                    scale: { repeat: Infinity, duration: 4, ease: 'easeInOut' }
                  }}
                  className="absolute -inset-4 bg-gradient-to-tr from-cyan-400 via-blue-600 to-indigo-500 rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-85 transition duration-700"
                />

                {/* Sub-glow for dynamic depth */}
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-blue-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
                
                <div className={`relative p-2.5 rounded-[2rem] border-2 overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-500 ${
                  isDarkMode 
                    ? 'border-zinc-800 bg-zinc-950/90 shadow-black/90' 
                    : 'border-zinc-200 bg-white shadow-zinc-300/40'
                }`}
                style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Premium technical alignment corner brackets with modern glowing colors */}
                  <div className="absolute top-5 left-5 w-4 h-4 border-t-2 border-l-2 border-cyan-400 pointer-events-none opacity-90 transition-all duration-300 group-hover:scale-110 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                  <div className="absolute top-5 right-5 w-4 h-4 border-t-2 border-r-2 border-cyan-400 pointer-events-none opacity-90 transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  <div className="absolute bottom-5 left-5 w-4 h-4 border-b-2 border-l-2 border-cyan-400 pointer-events-none opacity-90 transition-all duration-300 group-hover:scale-110 group-hover:-translate-x-1 group-hover:translate-y-1" />
                  <div className="absolute bottom-5 right-5 w-4 h-4 border-b-2 border-r-2 border-cyan-400 pointer-events-none opacity-90 transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1 group-hover:translate-y-1" />

                  <motion.div 
                    style={{ transform: "translateZ(30px)" }}
                    className="relative rounded-2xl overflow-hidden"
                  >
                    {(() => {
                      const profileImageUrl = personalInfo.profilePictureUrl;
                      if (!profileImageUrl || imgError) {
                        return (
                          <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-2xl bg-gradient-to-br from-cyan-950 via-zinc-900 to-blue-950 flex flex-col items-center justify-center border border-cyan-500/30 p-4 text-center shadow-inner">
                            <span className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-1">
                              MD
                            </span>
                            <span className="font-mono text-[10px] sm:text-xs text-cyan-300 tracking-widest uppercase">
                              Monoj Dandapat
                            </span>
                          </div>
                        );
                      }
                      return (
                        <img 
                          src={profileImageUrl} 
                          alt={personalInfo.name} 
                          className="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          onError={() => setImgError(true)}
                        />
                      );
                    })()}
                    
                    {/* Glassmorphism gradient sheen overlay that sweeps across on hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
                  </motion.div>
                  
                  {/* Active online status badge with dynamic sonar ping ripple */}
                  <span className="absolute bottom-5 right-5 flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-emerald-500 border-2 border-white dark:border-zinc-950 shadow-md"></span>
                  </span>
                </div>
              </motion.div>
            </div>            {/* Professional Hardware & Software Engineering Matrix */}
            <div className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
              isDarkMode 
                ? 'bg-zinc-900/60 border-zinc-800 text-zinc-300 shadow-xl backdrop-blur-md' 
                : 'bg-white border-zinc-200 text-zinc-800 shadow-md'
            }`}>
              {/* Header & Category Tabs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-zinc-800/40 dark:border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <CircuitBoard className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">Core Specializations</h3>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-zinc-900/90 dark:bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setActiveDomainTab('rtl')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      activeDomainTab === 'rtl'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    RTL / FPGA
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDomainTab('embedded')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      activeDomainTab === 'embedded'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    Embedded
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDomainTab('software')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      activeDomainTab === 'software'
                        ? 'bg-teal-600 text-white shadow-md'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    Software & RF
                  </button>
                </div>
              </div>

              {/* Logical Specification Cards */}
              <AnimatePresence mode="wait">
                {activeDomainTab === 'rtl' && (
                  <motion.div
                    key="rtl"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Hardware Description</span>
                      <span className="text-sm font-bold text-blue-400 block">Verilog</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">Digital Logic Design & Synthesizable RTL</p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Timing & Optimization</span>
                      <span className="text-sm font-bold text-cyan-400 block">STA (Static Timing)</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">Setup/Hold Margin Verification</p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">EDA Toolchains</span>
                      <span className="text-sm font-bold text-emerald-400 block">Vivado / ModelSim</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">Simulation & FPGA Synthesis</p>
                    </div>
                  </motion.div>
                )}

                {activeDomainTab === 'embedded' && (
                  <motion.div
                    key="embedded"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Languages</span>
                      <span className="text-sm font-bold text-indigo-400 block">Embedded C / C++</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">Low-level MCU Programming</p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Microcontrollers</span>
                      <span className="text-sm font-bold text-purple-400 block">ESP32 / Arduino / Nano</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">Hardware Interfacing & Control</p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Protocols</span>
                      <span className="text-sm font-bold text-teal-400 block">I2C / SPI / UART</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">Serial Bus Communications</p>
                    </div>
                  </motion.div>
                )}

                {activeDomainTab === 'software' && (
                  <motion.div
                    key="software"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Software Development</span>
                      <span className="text-sm font-bold text-teal-400 block">C / C++ / Python</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">System & Scripting Logic</p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">RF & Electromagnetics</span>
                      <span className="text-sm font-bold text-amber-400 block">Antenna Design</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">Wireless & RF Hardware</p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900/40 dark:bg-zinc-900/60 border border-zinc-800/60 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Hardware Analysis</span>
                      <span className="text-sm font-bold text-emerald-400 block">Circuit Simulation</span>
                      <p className="text-[11px] text-zinc-400 leading-tight">SPICE Modeling & Analysis</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Actions and Social Connect */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Primary Contact Link */}
              <a 
                href="#contact"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/15 transition-all"
              >
                Inquire (InMail)
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* View Projects Link */}
              <a 
                href="#projects"
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-widest border transition-all ${
                  isDarkMode 
                    ? 'border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900 hover:border-zinc-700 text-zinc-300' 
                    : 'border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 shadow-sm'
                }`}
              >
                View Lab Work
              </a>

              {/* Social Channels icons */}
              <div className="flex items-center justify-center gap-2.5 mt-2 sm:mt-0 sm:ml-2">
                <a 
                  href={personalInfo.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className={`p-2.5 rounded-xl border transition-all ${
                    isDarkMode 
                      ? 'border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900 text-zinc-400 hover:text-[#0077b5]' 
                      : 'border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-600 hover:text-[#0077b5] shadow-xs'
                  }`}
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href={personalInfo.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className={`p-2.5 rounded-xl border transition-all ${
                    isDarkMode 
                      ? 'border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900 text-zinc-400 hover:text-white' 
                      : 'border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-600 hover:text-black shadow-xs'
                  }`}
                  title="GitHub Codebase"
                >
                  <Github className="w-4 h-4" />
                </a>
                <button 
                  onClick={handleCopyEmail}
                  className={`p-2.5 rounded-xl border transition-all ${
                    isDarkMode 
                      ? 'border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900 text-zinc-400 hover:text-blue-400' 
                      : 'border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-600 hover:text-blue-600 shadow-xs'
                  }`}
                  title="Copy Direct Email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Mail className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Interactive Lab Sandbox Dashboard */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className={`rounded-3xl border overflow-hidden shadow-xl transition-all ${
              isDarkMode 
                ? 'bg-zinc-950/80 border-zinc-850 shadow-black/50' 
                : 'bg-white border-zinc-200 shadow-zinc-200/50'
            }`}>
              {/* Lab Panel Header bar */}
              <div className={`px-5 py-3.5 border-b flex items-center justify-between flex-wrap gap-2 ${
                isDarkMode ? 'border-zinc-900 bg-zinc-900/10' : 'border-zinc-150 bg-zinc-50/50'
              }`}>
                <div className="flex items-center gap-2">
                  <div className={`p-1 rounded-md ${isDarkMode ? 'bg-blue-950 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest">
                    Interactive Engineering Labs
                  </span>
                </div>

                {/* Sub Tab selection */}
                <div className={`flex rounded-lg p-0.5 border text-[10px] font-mono font-bold uppercase tracking-wider ${
                  isDarkMode ? 'bg-zinc-950 border-zinc-850' : 'bg-zinc-100 border-zinc-200'
                }`}>
                  <button
                    onClick={() => setActiveLabTab('oscilloscope')}
                    className={`px-3 py-1 rounded-md transition-all duration-200 ${
                      activeLabTab === 'oscilloscope'
                        ? isDarkMode ? 'bg-zinc-900 text-blue-400 shadow-inner' : 'bg-white text-blue-700 shadow-sm'
                        : 'text-zinc-500 hover:text-zinc-400'
                    }`}
                  >
                    Oscilloscope
                  </button>
                  <button
                    onClick={() => setActiveLabTab('logic-gate')}
                    className={`px-3 py-1 rounded-md transition-all duration-200 ${
                      activeLabTab === 'logic-gate'
                        ? isDarkMode ? 'bg-zinc-900 text-blue-400 shadow-inner' : 'bg-white text-blue-700 shadow-sm'
                        : 'text-zinc-500 hover:text-zinc-400'
                    }`}
                  >
                    Logic Gate
                  </button>
                </div>
              </div>

              {/* Lab Content Area */}
              <div className="p-5 min-h-[340px] flex flex-col justify-between">
                
                {/* LAB 1: Virtual Oscilloscope */}
                {activeLabTab === 'oscilloscope' && (
                  <div className="space-y-4">
                    {/* Screen wrapper */}
                    <div className={`relative aspect-video rounded-2xl overflow-hidden border ${
                      isDarkMode 
                        ? 'bg-zinc-950 border-zinc-900 shadow-inner' 
                        : 'bg-zinc-50 border-zinc-200 shadow-inner'
                    }`}>
                      <canvas ref={canvasRef} className="w-full h-full block" />
                      
                      {/* Phosphor HUD reading labels overlay */}
                      <div className="absolute top-3 left-3 flex flex-col font-mono text-[9px] text-[#22d3ee]/90 bg-black/40 backdrop-blur-md border border-white/5 p-1.5 rounded-md leading-tight pointer-events-none select-none">
                        <span className="font-extrabold uppercase text-xs mb-0.5 text-white">CH-1 SELECT</span>
                        <span>FREQ: {frequency}Hz</span>
                        <span>AMP: {amplitude}Vpp</span>
                        <span>WAVE: {waveType.toUpperCase()}</span>
                      </div>

                      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 font-mono text-[8px] text-[#22d3ee]/80 bg-black/30 backdrop-blur-md p-1 rounded-sm pointer-events-none select-none">
                        <Activity className="w-2.5 h-2.5 animate-pulse" />
                        SWEEP: AC_COUPLING
                      </div>
                    </div>

                    {/* Oscilloscope Hardware Interface controllers */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Left Control: Waveform Select */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono font-bold uppercase text-zinc-500 tracking-wider">
                          Signal Type
                        </label>
                        <div className={`grid grid-cols-3 gap-1 rounded-xl p-1 border ${
                          isDarkMode ? 'bg-zinc-950 border-zinc-900' : 'bg-zinc-100 border-zinc-200'
                        }`}>
                          {(['sine', 'square', 'triangle'] as WaveformType[]).map((t) => (
                            <button
                              key={t}
                              onClick={() => setWaveType(t)}
                              className={`py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase transition-all ${
                                waveType === t
                                  ? isDarkMode 
                                    ? 'bg-zinc-900 text-blue-400 border border-zinc-850 shadow-inner' 
                                    : 'bg-white text-blue-700 border border-zinc-200/50 shadow-xs'
                                  : 'text-zinc-500 hover:text-zinc-400'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Right Controls: Freq & Amp Sliders */}
                      <div className="space-y-2.5">
                        {/* Freq Slider */}
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-zinc-500 uppercase">
                          <span>Frequency ({frequency}Hz)</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="200"
                          value={frequency}
                          onChange={(e) => setFrequency(Number(e.target.value))}
                          className="w-full h-1 bg-zinc-800 dark:bg-zinc-900 rounded-full appearance-none cursor-pointer accent-blue-500"
                        />

                        {/* Amp Slider */}
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-zinc-500 uppercase">
                          <span>Amplitude ({amplitude}V)</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          step="0.5"
                          value={amplitude}
                          onChange={(e) => setAmplitude(Number(e.target.value))}
                          className="w-full h-1 bg-zinc-800 dark:bg-zinc-900 rounded-full appearance-none cursor-pointer accent-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* LAB 2: Logic Gate Simulator */}
                {activeLabTab === 'logic-gate' && (
                  <div className="space-y-4 flex-1 flex flex-col justify-between">
                    
                    {/* Visual Gate Simulator Screen */}
                    <div className={`p-4 rounded-2xl border flex flex-col items-center justify-center min-h-[180px] relative overflow-hidden ${
                      isDarkMode 
                        ? 'bg-zinc-950/60 border-zinc-900' 
                        : 'bg-zinc-50/50 border-zinc-200'
                    }`}>
                      
                      {/* Background Silicon Grid pattern */}
                      <div className="absolute inset-0 opacity-5 bg-grid pointer-events-none" />

                      {/* Interactive Logical Wiring Diagram */}
                      <div className="flex items-center gap-6 relative z-10 w-full justify-center max-w-sm">
                        {/* Inputs Block */}
                        <div className="flex flex-col gap-6">
                          {/* Input A Switch */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setInputA(!inputA)}
                              className={`w-9 h-6 rounded-full flex items-center p-0.5 transition-colors duration-300 ${
                                inputA ? 'bg-emerald-500' : 'bg-zinc-800'
                              }`}
                            >
                              <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 ${
                                inputA ? 'translate-x-3' : 'translate-x-0'
                              }`} />
                            </button>
                            <span className="font-mono text-xs font-bold uppercase text-zinc-500">
                              A: <strong className={inputA ? 'text-emerald-500' : 'text-zinc-600'}>{inputA ? '1' : '0'}</strong>
                            </span>
                          </div>

                          {/* Input B Switch */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setInputB(!inputB)}
                              className={`w-9 h-6 rounded-full flex items-center p-0.5 transition-colors duration-300 ${
                                inputB ? 'bg-emerald-500' : 'bg-zinc-800'
                              }`}
                            >
                              <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 ${
                                inputB ? 'translate-x-3' : 'translate-x-0'
                              }`} />
                            </button>
                            <span className="font-mono text-xs font-bold uppercase text-zinc-500">
                              B: <strong className={inputB ? 'text-emerald-500' : 'text-zinc-600'}>{inputB ? '1' : '0'}</strong>
                            </span>
                          </div>
                        </div>

                        {/* Connection Wires to Gate */}
                        <div className="flex flex-col gap-8 w-12 shrink-0">
                          <svg className="w-full h-12" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path 
                              d="M 0 10 L 50 10 M 0 40 L 50 40" 
                              stroke={isDarkMode ? '#27272a' : '#e4e4e7'} 
                              strokeWidth="3" 
                            />
                            <path 
                              d="M 0 10 L 50 10" 
                              stroke={inputA ? '#10b981' : '#4b5563'} 
                              strokeWidth="2" 
                              className="transition-colors duration-300"
                            />
                            <path 
                              d="M 0 40 L 50 40" 
                              stroke={inputB ? '#10b981' : '#4b5563'} 
                              strokeWidth="2" 
                              className="transition-colors duration-300"
                            />
                          </svg>
                        </div>

                        {/* Interactive Vector Gate Visualizer */}
                        <div className={`px-4 py-3 rounded-2xl border bg-zinc-950 border-zinc-850 flex items-center justify-center w-24 h-24 shadow-md ${
                          gateOutput ? 'shadow-emerald-500/10 border-emerald-500/20' : ''
                        }`}>
                          <div className="flex flex-col items-center gap-1.5">
                            <span className="font-mono font-black text-white text-base tracking-widest">
                              {selectedGate.toUpperCase()}
                            </span>
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                          </div>
                        </div>

                        {/* Output Connection Wire */}
                        <div className="flex items-center w-12 shrink-0">
                          <svg className="w-full h-12" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path 
                              d="M 0 25 L 50 25" 
                              stroke={isDarkMode ? '#27272a' : '#e4e4e7'} 
                              strokeWidth="3" 
                            />
                            <path 
                              d="M 0 25 L 50 25" 
                              stroke={gateOutput ? '#10b981' : '#4b5563'} 
                              strokeWidth="2" 
                              className="transition-colors duration-300"
                            />
                          </svg>
                        </div>

                        {/* Output Display LED */}
                        <div className="flex flex-col items-center gap-1">
                          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            gateOutput 
                              ? 'bg-emerald-500/15 border-emerald-500 text-emerald-400 shadow-md shadow-emerald-500/25 animate-pulse' 
                              : 'bg-zinc-900 border-zinc-800 text-zinc-600'
                          }`}>
                            <span className="font-mono text-xs font-bold leading-none">
                              Y
                            </span>
                          </div>
                          <span className="font-mono text-[9px] font-bold text-zinc-500">Y={gateOutput ? '1' : '0'}</span>
                        </div>

                      </div>
                    </div>

                    {/* Gate Hardware select pills */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono font-bold uppercase text-zinc-500 tracking-wider">
                        Gate Function (RTL)
                      </label>
                      <div className={`grid grid-cols-4 gap-1.5 rounded-xl p-1 border ${
                        isDarkMode ? 'bg-zinc-950 border-zinc-900' : 'bg-zinc-100 border-zinc-200'
                      }`}>
                        {(['and', 'or', 'xor', 'nand'] as GateType[]).map((g) => (
                          <button
                            key={g}
                            onClick={() => setSelectedGate(g)}
                            className={`py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase transition-all ${
                              selectedGate === g
                                ? isDarkMode 
                                  ? 'bg-zinc-900 text-blue-400 border border-zinc-850 shadow-inner' 
                                  : 'bg-white text-blue-700 border border-zinc-200/50 shadow-xs'
                                : 'text-zinc-500 hover:text-zinc-400'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Verilog RTL Snippet output */}
                    <div className={`p-2 rounded-xl border text-[10px] font-mono flex items-center justify-between ${
                      isDarkMode ? 'bg-zinc-950 border-zinc-900 text-zinc-300' : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                    }`}>
                      <span className="text-zinc-500 select-none">// RTL Verilog Synth Output</span>
                      <strong className="text-emerald-500">{getGateVerilog()}</strong>
                    </div>

                  </div>
                )}

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
