import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Cpu, Binary, Layers, Microchip, Brain, Code, CheckCircle, Target, Atom } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface AboutProps {
  isDarkMode: boolean;
  searchQuery?: string;
}

export default function About({ isDarkMode, searchQuery }: AboutProps) {
  const [personalInfo, setPersonalInfo] = useState(getPortfolioData().personalInfo);

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setPersonalInfo(newData.personalInfo);
    });
    return () => unsubscribe();
  }, []);
  const interests = [
    {
      title: "Semiconductor Physics",
      desc: "Semiconductor Physic basics, band gap, Ek diagram, charge carrier transport phenomena, PN junctions, and modern transistor device operations.",
      icon: Atom,
      color: "text-cyan-500 bg-cyan-500/10",
      borderColor: "hover:border-cyan-500/30"
    },
    {
      title: "FPGA Development",
      desc: "Register Transfer Level (RTL) coding in Verilog/SystemVerilog",
      icon: Cpu,
      color: "text-teal-500 bg-teal-500/10",
      borderColor: "hover:border-teal-500/30"
    },
    {
      title: "Digital Electronics",
      desc: "Synchronous state machines, bus architectures (APB, AXI), parallel multipliers, memory arrays, and logic circuit optimization.",
      icon: Binary,
      color: "text-blue-500 bg-blue-500/10",
      borderColor: "hover:border-blue-500/30"
    },
    {
      title: "Embedded Systems",
      desc: "Firmware programming on ESP32, Arduino, Nano, and various microcontrollers, integrating peripheral interfaces (SPI/I2C/UART), sensors, and IoT wireless systems.",
      icon: Microchip,
      color: "text-violet-500 bg-violet-500/10",
      borderColor: "hover:border-violet-500/30"
    },
    {
      title: "Artificial Intelligence",
      desc: "Embedded AI acceleration, Convolutional Neural Networks (CNNs) for visual fault detection, TensorRT quantization, and ML workloads on edge hardware.",
      icon: Brain,
      color: "text-amber-500 bg-amber-500/10",
      borderColor: "hover:border-amber-500/30"
    },
    {
      title: "Software Engineering",
      desc: "Object-oriented programming in C++, Python , C ,UIUX , DSA basics  webdevolapment",
      icon: Code,
      color: "text-emerald-500 bg-emerald-500/10",
      borderColor: "hover:border-emerald-500/30"
    }
  ];

  const filteredInterests = interests.filter(item =>
    !searchQuery ||
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="w-[92%] max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`font-mono text-[10px] font-bold uppercase tracking-widest mb-2 ${
              isDarkMode ? 'text-blue-400' : 'text-blue-600'
            }`}
          >
            01 / Profile
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
          >
            About Me
          </motion.h2>
          <div className={`h-1 w-12 mx-auto mt-4 rounded-full ${
            isDarkMode ? 'bg-blue-500' : 'bg-blue-600'
          }`} />
        </div>

        {/* About Bio & Goals Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-20">
          {/* Left Block: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`lg:col-span-6 space-y-6 p-8 sm:p-10 rounded-3xl ${
              isDarkMode ? 'bento-card-dark' : 'bento-card-light shadow-md shadow-zinc-200/50'
            }`}
          >
            {(personalInfo as any).aboutParagraphs ? (
              (personalInfo as any).aboutParagraphs.map((para: string, pIdx: number) => (
                <p key={pIdx} className={`font-sans leading-relaxed text-sm ${
                  isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                  {para}
                </p>
              ))
            ) : (
              <>
                <p className={`font-sans leading-relaxed text-base ${
                  isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                  {personalInfo.summary}
                </p>
                <p className={`font-sans leading-relaxed text-base ${
                  isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                  I thrive on building highly performant architectures. By bridging the gap between hardware descriptions (Verilog/VHDL) and modern software stacks (Python/C++), I explore new paradigms in neuromorphic acceleration and smart embedded controllers.
                </p>
              </>
            )}
          </motion.div>

          {/* Right Block: Career Goals */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`lg:col-span-6 p-8 rounded-3xl ${
              isDarkMode 
                ? 'bento-card-dark' 
                : 'bento-card-light shadow-md shadow-zinc-200/50'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-amber-500/10 text-amber-500' : 'bg-amber-50 text-amber-600'}`}>
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold">Key Objectives</h3>
            </div>

            <ul className="space-y-4">
              {personalInfo.goals.map((goal, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className={`w-5 h-5 shrink-0 mt-0.5 ${
                    isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  }`} />
                  <span className={`font-sans text-sm ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {goal}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Interests Section */}
        <h3 className="font-display text-xl sm:text-2xl font-bold text-center mb-10">Areas of Specialization</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInterests.length === 0 ? (
            <p className="text-xs text-zinc-500 italic text-center col-span-3">No areas of specialization match your search query.</p>
          ) : (
            filteredInterests.map((item, index) => {
              const Icon = item.icon;
              return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`p-6 rounded-3xl transition-all duration-300 group ${
                  isDarkMode 
                    ? 'bento-card-dark' 
                    : 'bento-card-light shadow-sm hover:shadow-md hover:shadow-zinc-100'
                }`}
              >
                <div className={`p-3 rounded-xl inline-block mb-4 transition-transform duration-300 group-hover:scale-110 ${
                  isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className={`font-display font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors duration-300 ${
                  isDarkMode ? 'text-zinc-100' : 'text-zinc-850'
                }`}>
                  {item.title}
                </h4>
                <p className={`font-sans text-sm leading-relaxed ${
                  isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                  {item.desc}
                </p>
              </motion.div>
            );
          }))}
        </div>
      </div>
    </section>
  );
}
