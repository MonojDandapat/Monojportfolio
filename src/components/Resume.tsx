import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, FileText, CheckCircle, Mail, Phone, MapPin, Globe, ExternalLink, Award, Sparkles, BookOpen, Layers } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface ResumeProps {
  isDarkMode: boolean;
}

export default function Resume({ isDarkMode }: ResumeProps) {
  const [personalInfo, setPersonalInfo] = useState(getPortfolioData().personalInfo);
  const [showFullPreview, setShowFullPreview] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setPersonalInfo(newData.personalInfo);
    });
    return () => unsubscribe();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <section id="resume" className="py-24 relative overflow-hidden">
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
              06 / RESUME
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
                isDarkMode ? 'text-zinc-100' : 'text-zinc-900'
              }`}
            >
              Curriculum Vitae
            </motion.h2>
            <div className={`h-1 w-12 mx-auto mt-4 rounded-full ${
              isDarkMode ? 'bg-blue-500' : 'bg-blue-600'
            }`} />
          </div>

          {/* Content Split: Description on left, Miniature styled Document Preview on right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Resume Summary Details (Left) */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className={`font-display text-2xl font-bold leading-tight ${
                isDarkMode ? 'text-zinc-100' : 'text-zinc-850'
              }`}>
                Ready for professional VLSI, FPGA & Embedded Systems roles.
              </h3>
              <p className={`font-sans text-base leading-relaxed ${
                isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}>
                My curriculum vitae represents a dedicated track record in digital electronics, RTL synthesis, firmware engineering, and IoT integration.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className={`text-sm font-sans ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    Pre-formatted for standard A4/Letter multi-page paper output.
                  </span>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className={`text-sm font-sans ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    Includes verified academic scores, C-DAC & Jadavpur University internships, and real hardware projects.
                  </span>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className={`text-sm font-sans ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    One-click high-fidelity PDF printing natively via your browser.
                  </span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={handlePrint}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-sans text-sm font-bold uppercase tracking-tight transition-all duration-300 cursor-pointer ${
                    isDarkMode 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/10' 
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200/20'
                  }`}
                >
                  <Download className="w-4 h-4 animate-bounce" />
                  Print / Save PDF
                </button>
                
                <button
                  onClick={() => setShowFullPreview(true)}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-sans text-sm font-bold uppercase tracking-tight transition-all duration-300 cursor-pointer border ${
                    isDarkMode 
                      ? 'border-zinc-700 text-zinc-300 hover:bg-zinc-850' 
                      : 'border-zinc-300 text-zinc-700 hover:bg-zinc-50'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  View Full Screen
                </button>
              </div>
            </div>

            {/* Miniature Document Preview Card (Right) */}
            <div className="lg:col-span-7 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.4 }}
                onClick={() => setShowFullPreview(true)}
                className={`w-full max-w-lg p-6 rounded-3xl border text-left font-sans select-none relative group cursor-pointer transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-zinc-950 border-zinc-850 shadow-2xl shadow-black/45' 
                    : 'bg-white border-zinc-200 shadow-xl shadow-zinc-100/60'
                }`}
              >
                {/* Visual Header Block */}
                <div className="flex justify-between items-start border-b pb-4 mb-4 dark:border-zinc-800 border-zinc-200">
                  <div>
                    <h4 className={`font-display font-bold text-lg tracking-tight ${
                      isDarkMode ? 'text-zinc-100' : 'text-zinc-850'
                    }`}>
                      {personalInfo.name}
                    </h4>
                    <p className={`font-mono text-xs ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      Transforming Ideas into Innovation
                    </p>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2.5 text-[9px] text-zinc-500 font-mono">
                      <span>📞 7501334668</span>
                      <span>📧 manojdandapat46@gmail.com</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-300 shrink-0 bg-cyan-900/40 flex items-center justify-center font-bold font-display text-cyan-300 text-sm">
                    {personalInfo.profilePictureUrl ? (
                      <img src={personalInfo.profilePictureUrl} alt="Monoj" className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    ) : (
                      'MD'
                    )}
                  </div>
                </div>

                {/* Simulated Content Lines */}
                <div className="space-y-3.5 text-[10.5px] leading-relaxed text-zinc-500">
                  <div>
                    <h5 className="font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider text-[9px] mb-1">Summary</h5>
                    <p className="line-clamp-2">ECE undergraduate passionate about Embedded Systems, IoT, FPGA, and smart hardware development. Experienced in developing real-time monitoring and automation projects using ESP32...</p>
                  </div>

                  <div>
                    <h5 className="font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider text-[9px] mb-1">Experience</h5>
                    <div className="space-y-1 border-l pl-2 dark:border-zinc-800 border-zinc-200">
                      <p className="font-semibold text-zinc-700 dark:text-zinc-300">CDAC INDIA (3D Printing Intern)</p>
                      <p className="text-[9px]">01/2026 - 02/2026 • Product Prototyping & Additive Manufacturing</p>
                      <p className="font-semibold text-zinc-700 dark:text-zinc-300 mt-1">Jadavpur University (IC Fabrication & Microelectronics Intern)</p>
                      <p className="text-[9px]">06/07/2026 - 06/08/2026 • IC Fabrication & Microelectronics</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider text-[9px] mb-1">Education</h5>
                    <div className="space-y-1 border-l pl-2 dark:border-zinc-800 border-zinc-200">
                      <p className="font-semibold text-zinc-700 dark:text-zinc-300">Dr. B.C. Roy Engineering College</p>
                      <p className="text-[9px]">B.Tech ECE (01/2024 - 12/2028)</p>
                    </div>
                  </div>
                </div>

                {/* Hover Trigger Action Overlay */}
                <div className="absolute inset-0 bg-zinc-950/25 backdrop-blur-xs rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-blue-600 text-white font-sans text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-lg">
                    <FileText className="w-3.5 h-3.5" />
                    Open Document Preview
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Interactive Preview Modal */}
      <AnimatePresence>
        {showFullPreview && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`w-full max-w-4xl rounded-2xl border flex flex-col h-[90vh] shadow-2xl overflow-hidden ${
                isDarkMode ? 'bg-[#151b22] border-[#21262d] text-[#f0f6fc]' : 'bg-white border-[#e0e0e0] text-[#191919]'
              }`}
            >
              {/* Modal Header */}
              <div className="p-4 sm:px-6 flex justify-between items-center border-b dark:border-[#21262d] border-[#e0e0e0]">
                <div className="flex items-center gap-2">
                  <FileText className="text-[#0a66c2] w-5 h-5" />
                  <span className="font-bold font-sans text-sm sm:text-base">Curriculum Vitae Preview</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="bg-[#0a66c2] text-white hover:bg-[#004182] px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Print / Save PDF
                  </button>
                  <button
                    onClick={() => setShowFullPreview(false)}
                    className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-700 text-xs font-bold"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Scrollable Document Container */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-zinc-100 dark:bg-zinc-900/50 flex justify-center">
                <div className="bg-white text-zinc-900 w-full max-w-[800px] p-8 sm:p-12 rounded-xl shadow-lg border border-zinc-200 text-left font-sans">
                  {/* Page 1 */}
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-zinc-900 pb-4 gap-4">
                      <div>
                        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">MONOJ DANDAPAT</h1>
                        <p className="text-[#0a66c2] font-semibold text-sm mt-1">Transforming Ideas into Innovation</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600 mt-2 font-mono">
                          <span>📞 7501334668</span>
                          <span>📧 manojdandapat46@gmail.com</span>
                          <span>🔗 linkedin.com/in/monoj-dandapat-2ba7a025b</span>
                          <span>📍 Durgapur</span>
                        </div>
                      </div>
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-zinc-200 shrink-0 bg-cyan-900/40 flex items-center justify-center font-bold font-display text-cyan-300 text-lg">
                        {personalInfo.profilePictureUrl ? (
                          <img src={personalInfo.profilePictureUrl} alt="Monoj" className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        ) : (
                          'MD'
                        )}
                      </div>
                    </div>

                    {/* Body Dual Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Left Column (Span 7) */}
                      <div className="md:col-span-7 space-y-5">
                        {/* Summary */}
                        <div>
                          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Summary</h2>
                          <p className="text-xs text-zinc-750 leading-relaxed text-justify">
                            ECE undergraduate passionate about Embedded Systems, IoT, FPGA, and smart hardware development. Experienced in developing real-time monitoring and automation projects using ESP32 and Arduino Nano, including AQI monitoring, smart miner safety systems, and forest fire detection with automated response mechanisms. Skilled in sensor interfacing, hardware debugging, IoT integration, and Embedded C/Python programming with strong interest in AI hardware and intelligent electronic systems.
                          </p>
                        </div>

                        {/* Experience */}
                        <div>
                          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Experience</h2>
                          <div className="space-y-4">
                            <div>
                              <div className="flex justify-between font-bold text-xs text-zinc-900">
                                <span>Internship</span>
                                <span className="text-zinc-500 font-normal">01/2026 - 02/2026</span>
                              </div>
                              <div className="flex justify-between font-bold text-xs text-[#0a66c2] mt-0.5">
                                <span>CDAC INDIA</span>
                                <span className="text-zinc-500 font-normal">📍 Durgapur</span>
                              </div>
                              <p className="text-xs text-zinc-650 mt-1.5 text-justify leading-relaxed">
                                Centre for Development of Advanced Computing (C-DAC) is a premier research and development organization under the Ministry of Electronics and Information Technology (MeitY), Government of India. Established in 1988, C-DAC specializes in advanced computing, supercomputers, embedded systems, AI, cybersecurity, software technologies, and electronics research. The organization develops innovative IT and electronics solutions for national projects, industry applications, and technological advancement in India.
                              </p>
                            </div>

                            <div>
                              <div className="flex justify-between font-bold text-xs text-zinc-900">
                                <span>Volunteer</span>
                                <span className="text-zinc-500 font-normal">08/2025</span>
                              </div>
                              <div className="flex justify-between font-bold text-xs text-[#0a66c2] mt-0.5">
                                <span>IETE</span>
                                <span className="text-zinc-500 font-normal">📍 Durgapur</span>
                              </div>
                              <p className="text-xs text-zinc-650 mt-1.5 text-justify leading-relaxed">
                                Member of the Institution of Electronics and Telecommunication Engineers (IETE), actively engaged in learning and exploring advancements in electronics, communication systems, embedded technology, and professional technical development through seminars, workshops, and technical activities.
                              </p>
                            </div>

                            <div>
                              <div className="flex justify-between font-bold text-xs text-zinc-900">
                                <span>Internship</span>
                                <span className="text-zinc-500 font-normal">06/07/2026 - 06/08/2026</span>
                              </div>
                              <div className="flex justify-between font-bold text-xs text-[#0a66c2] mt-0.5">
                                <span>Jadavpur University</span>
                                <span className="text-zinc-500 font-normal">📍 Kolkata</span>
                              </div>
                              <p className="text-xs text-zinc-650 mt-1.5 text-justify leading-relaxed">
                                Completed hands-on training and practical work in IC fabrication processes and microelectronic device manufacturing techniques. Gained exposure to cleanroom protocols, photolithography, semiconductor material characterization, and device layout verification. Enhanced knowledge of microfabrication workflows, etching processes, and foundational microelectronics fabrication principles.
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Education */}
                        <div>
                          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Education</h2>
                          <div className="space-y-3">
                            <div>
                              <p className="font-bold text-xs text-zinc-900">Bachelor of Technology - BTech, Electrical, Electronic and Communications Engineering Technology/Technician</p>
                              <div className="flex justify-between text-xs text-[#0a66c2] mt-0.5">
                                <span>Dr. B.C. Roy Engineering College</span>
                                <span className="text-zinc-500">01/2024 - 12/2028</span>
                              </div>
                            </div>
                            <div>
                              <p className="font-bold text-xs text-zinc-900">Higher secondary, Science</p>
                              <div className="flex justify-between text-xs text-[#0a66c2] mt-0.5">
                                <span>Amrai High School</span>
                                <span className="text-zinc-500">05/2022 - 02/2024</span>
                              </div>
                            </div>
                            <div>
                              <p className="font-bold text-xs text-zinc-900">Secondary</p>
                              <div className="flex justify-between text-xs text-[#0a66c2] mt-0.5">
                                <span>Ramkrishna Pally Vivekananda Vidyapith</span>
                                <span className="text-zinc-500">01/2020 - 04/2022</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Column (Span 5) */}
                      <div className="md:col-span-5 space-y-5 md:pl-4 md:border-l border-zinc-200">
                        {/* Strengths */}
                        <div>
                          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Strengths</h2>
                          <div className="space-y-2">
                            <div>
                              <p className="font-bold text-xs text-zinc-900">📋 Problem-Solving Skills</p>
                              <p className="text-xs text-zinc-650 mt-0.5">Able to analyze hardware and embedded system challenges and develop practical solutions during project development.</p>
                            </div>
                            <div>
                              <p className="font-bold text-xs text-zinc-900">⚡ Quick Learner</p>
                              <p className="text-xs text-zinc-650 mt-0.5">Fast at understanding new technologies, microcontrollers, sensors, and software tools related to IoT and embedded systems.</p>
                            </div>
                            <div>
                              <p className="font-bold text-xs text-zinc-900">🤝 Teamwork & Communication</p>
                              <p className="text-xs text-zinc-650 mt-0.5">Works effectively in team projects with good coordination, technical discussion, and project presentation skills.</p>
                            </div>
                          </div>
                        </div>

                        {/* Skills */}
                        <div>
                          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Skills</h2>
                          <div className="flex flex-wrap gap-1.5">
                            {['C', 'Python', 'Verilog', 'Vivado', 'Project management', 'Leadership', 'C++', 'Ltspice', 'PCB design', 'HTML', 'JAVA', 'Android studio'].map((skill, i) => (
                              <span key={i} className="text-[10px] bg-zinc-100 px-2.5 py-0.5 rounded border border-zinc-200 text-zinc-800 font-mono">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Certifications */}
                        <div>
                          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Certification</h2>
                          <div>
                            <p className="font-bold text-xs text-zinc-900">IDE boot camp</p>
                            <p className="text-xs text-zinc-650 mt-1 leading-relaxed">
                              IDE Bootcamp is a hands-on training program focused on innovation, design thinking, prototyping, IoT/embedded systems, entrepreneurship, and startup development. It helps students build real-world projects.
                            </p>
                          </div>
                        </div>

                        {/* Languages */}
                        <div>
                          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Languages</h2>
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-zinc-800">Bangla</span>
                              <span className="text-[#0a66c2] font-mono font-bold">Native • IIIII</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-zinc-800">Hindi</span>
                              <span className="text-[#0a66c2] font-mono font-bold">Native • IIIII</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-zinc-800">English</span>
                              <span className="text-[#0a66c2] font-mono font-bold">Advanced • IIII•</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Divider mimicking clean paper page split */}
                  <div className="my-10 border-t-2 border-dashed border-zinc-300 relative flex justify-center">
                    <span className="absolute -top-3 px-3 bg-white text-zinc-400 font-mono text-[9px] uppercase tracking-widest">
                      Page 2 Divider
                    </span>
                  </div>

                  {/* Page 2 */}
                  <div className="space-y-6 pt-2">
                    <div className="flex justify-between items-center border-b-2 border-zinc-900 pb-3">
                      <div>
                        <h2 className="text-xl font-bold tracking-tight text-zinc-900">MONOJ DANDAPAT</h2>
                        <p className="text-[#0a66c2] font-semibold text-xs mt-0.5">ECE student specializing in Hardware & Systems Engineering</p>
                      </div>
                      <span className="text-xs text-zinc-400 font-mono">Page 2 of 2</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Left Column (Interests & Online Certs) */}
                      <div className="md:col-span-6 space-y-5">
                        <div>
                          <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2.5">Interests</h3>
                          <div className="space-y-3">
                            <div>
                              <p className="font-bold text-xs text-zinc-900">✔️ Embedded Systems Development</p>
                              <p className="text-xs text-zinc-650 mt-1 leading-relaxed text-justify">
                                The company attracts me because of its strong learning environment, exposure to advanced technologies, hands-on project opportunities, skilled team collaboration, and career growth in embedded systems, IoT, and electronics innovation.
                              </p>
                            </div>
                            <div>
                              <p className="font-bold text-xs text-zinc-900">⚡ AI Hardware & Smart Electronics</p>
                              <p className="text-xs text-zinc-650 mt-1 leading-relaxed text-justify">
                                The company attracts me because it provides opportunities to work on AI Hardware & Smart Electronics, learn advanced technologies, gain hands-on industry experience, and enhance my skills through innovative real-world projects and continuous learning.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2.5">Certifications</h3>
                          <div className="space-y-3 text-xs">
                            <div>
                              <p className="font-bold text-zinc-900">Deloitte Australia - Technology Job Simulation</p>
                              <p className="text-zinc-500 font-medium text-[11px]">Forage • Professional Simulation Platform</p>
                            </div>
                            <div>
                              <p className="font-bold text-zinc-900">Free HTML Youtube Course</p>
                              <p className="text-zinc-500 font-medium text-[11px]">United Latino Students Association</p>
                            </div>
                            <div>
                              <p className="font-bold text-zinc-900">Tata - Cybersecurity Analyst Job Simulation</p>
                              <p className="text-zinc-500 font-medium text-[11px]">Forage • Cybersecurity Assessment</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Column (Projects) */}
                      <div className="md:col-span-6 space-y-5 md:pl-4 md:border-l border-zinc-200">
                        <div>
                          <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-3">Projects</h3>
                          <div className="space-y-4">
                            <div>
                              <div className="flex justify-between font-bold text-xs text-zinc-900">
                                <span>AQI meter using ESP32</span>
                                <span className="text-zinc-500 font-normal">01/2026 - 02/2026</span>
                              </div>
                              <p className="text-[10px] text-[#0a66c2] font-semibold">📍 Durgapur</p>
                              <p className="text-xs text-zinc-600 mt-1 text-justify">The project involved designing and developing an Air Quality Index (AQI) Meter.</p>
                              <ul className="list-disc list-outside pl-4 text-[11px] text-zinc-600 mt-1 space-y-0.5">
                                <li>Designed and developed an Air Quality Index (AQI) Meter to monitor and display real-time air quality parameters.</li>
                                <li>Used an MQ-135 gas sensor to detect harmful gases such as CO2, NH3, and smoke.</li>
                                <li>Interfaced with an ESP32 microcontroller for data processing and wireless capability.</li>
                                <li>Employed an OLED display to show AQI values clearly in real time.</li>
                                <li>Involved in sensor calibration, embedded programming, and hardware integration.</li>
                                <li>Designed a 3D-printed enclosure for the device.</li>
                              </ul>
                            </div>

                            <div>
                              <div className="flex justify-between font-bold text-xs text-zinc-900">
                                <span>Smart Forest Fire Detection System</span>
                                <span className="text-zinc-500 font-normal">08/2025</span>
                              </div>
                              <p className="text-[10px] text-[#0a66c2] font-semibold">Arduino Nano | Flame Sensor | MQ Sensors | Water Pump | IoT</p>
                              <p className="text-xs text-zinc-600 mt-1.5 text-justify leading-relaxed">
                                Developed an IoT-based forest fire detection and suppression system using Arduino Nano. Integrated flame sensor, temperature sensor, and MQ gas sensors for real-time fire, smoke, and harmful gas detection. Implemented automatic water pump activation, buzzer, and LED alert system for rapid fire suppression and safety monitoring.
                              </p>
                            </div>

                            <div>
                              <div className="flex justify-between font-bold text-xs text-zinc-900">
                                <span>Smart Coal Miner Safety Mask</span>
                                <span className="text-zinc-500 font-normal">2024</span>
                              </div>
                              <p className="text-[10px] text-[#0a66c2] font-semibold">ESP32 | PMSA003 | MQ Sensors | IoT</p>
                              <p className="text-xs text-zinc-600 mt-1.5 text-justify leading-relaxed">
                                Developed an IoT-based smart safety mask for coal miners using ESP32-WROOM-32. Integrated PMSA003, MQ-7, MQ-4, and MQ-136 for real-time dust and toxic gas detection. Implemented LED and buzzer alert system with HEPA and activated carbon filtration.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 flex justify-end border-t dark:border-[#21262d] border-[#e0e0e0] gap-2 shrink-0">
                <button
                  onClick={() => setShowFullPreview(false)}
                  className={`px-4 py-2 rounded-full text-xs font-bold font-sans transition-colors ${
                    isDarkMode ? 'hover:bg-zinc-800' : 'hover:bg-zinc-150 border border-zinc-350'
                  }`}
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* HIDDEN PRINT-ONLY RESUME CONTAINER TARGETED BY WINDOW.PRINT() */}
      <div id="print-resume-wrapper" className="hidden print:block bg-white text-zinc-900 font-sans p-10 w-[800px] mx-auto">
        {/* Page 1 */}
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center border-b-2 border-zinc-900 pb-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900">MONOJ DANDAPAT</h1>
              <p className="text-[#0a66c2] font-semibold text-xs mt-1">Transforming Ideas into Innovation</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-zinc-600 mt-2 font-mono">
                <span>📞 7501334668</span>
                <span>📧 manojdandapat46@gmail.com</span>
                <span>🔗 linkedin.com/in/monoj-dandapat-2ba7a025b</span>
                <span>📍 Durgapur</span>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-zinc-200 bg-cyan-900/40 flex items-center justify-center font-bold font-display text-cyan-300 text-lg">
              {personalInfo.profilePictureUrl ? (
                <img src={personalInfo.profilePictureUrl} alt="Monoj" className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              ) : (
                'MD'
              )}
            </div>
          </div>

          {/* Body Dual Columns */}
          <div className="grid grid-cols-12 gap-6">
            {/* Left Column (Span 7) */}
            <div className="col-span-7 space-y-4">
              {/* Summary */}
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Summary</h2>
                <p className="text-[10px] text-zinc-750 leading-relaxed text-justify">
                  ECE undergraduate passionate about Embedded Systems, IoT, FPGA, and smart hardware development. Experienced in developing real-time monitoring and automation projects using ESP32 and Arduino Nano, including AQI monitoring, smart miner safety systems, and forest fire detection with automated response mechanisms. Skilled in sensor interfacing, hardware debugging, IoT integration, and Embedded C/Python programming with strong interest in AI hardware and intelligent electronic systems.
                </p>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Experience</h2>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between font-bold text-[10.5px] text-zinc-900">
                      <span>Internship</span>
                      <span className="text-zinc-500 font-normal">01/2026 - 02/2026</span>
                    </div>
                    <div className="flex justify-between font-bold text-[10px] text-[#0a66c2] mt-0.5">
                      <span>CDAC INDIA</span>
                      <span className="text-zinc-500 font-normal">📍 Durgapur</span>
                    </div>
                    <p className="text-[9.5px] text-zinc-650 mt-1 text-justify leading-relaxed">
                      Centre for Development of Advanced Computing (C-DAC) is a premier research and development organization under the Ministry of Electronics and Information Technology (MeitY), Government of India. Established in 1988, C-DAC specializes in advanced computing, supercomputers, embedded systems, AI, cybersecurity, software technologies, and electronics research. The organization develops innovative IT and electronics solutions for national projects, industry applications, and technological advancement in India.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-[10.5px] text-zinc-900">
                      <span>Volunteer</span>
                      <span className="text-zinc-500 font-normal">08/2025</span>
                    </div>
                    <div className="flex justify-between font-bold text-[10px] text-[#0a66c2] mt-0.5">
                      <span>IETE</span>
                      <span className="text-zinc-500 font-normal">📍 Durgapur</span>
                    </div>
                    <p className="text-[9.5px] text-zinc-650 mt-1 text-justify leading-relaxed">
                      Member of the Institution of Electronics and Telecommunication Engineers (IETE), actively engaged in learning and exploring advancements in electronics, communication systems, embedded technology, and professional technical development through seminars, workshops, and technical activities.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-[10.5px] text-zinc-900">
                      <span>Internship</span>
                      <span className="text-zinc-500 font-normal">06/07/2026 - 06/08/2026</span>
                    </div>
                    <div className="flex justify-between font-bold text-[10px] text-[#0a66c2] mt-0.5">
                      <span>Jadavpur University</span>
                      <span className="text-zinc-500 font-normal">📍 Kolkata</span>
                    </div>
                    <p className="text-[9.5px] text-zinc-650 mt-1 text-justify leading-relaxed">
                      Completed hands-on training and practical work in IC fabrication processes and microelectronic device manufacturing techniques. Gained exposure to cleanroom protocols, photolithography, semiconductor material characterization, and device layout verification. Enhanced knowledge of microfabrication workflows, etching processes, and foundational microelectronics fabrication principles.
                    </p>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Education</h2>
                <div className="space-y-3">
                  <div>
                    <p className="font-bold text-[10px] text-zinc-900 leading-tight">Bachelor of Technology - BTech, Electrical, Electronic and Communications Engineering Technology/Technician</p>
                    <div className="flex justify-between text-[9.5px] text-[#0a66c2] mt-0.5">
                      <span>Dr. B.C. Roy Engineering College</span>
                      <span className="text-zinc-500">01/2024 - 12/2028</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-[10px] text-zinc-900 leading-tight">Higher secondary, Science</p>
                    <div className="flex justify-between text-[9.5px] text-[#0a66c2] mt-0.5">
                      <span>Amrai High School</span>
                      <span className="text-zinc-500">05/2022 - 02/2024</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-[10px] text-zinc-900 leading-tight">Secondary</p>
                    <div className="flex justify-between text-[9.5px] text-[#0a66c2] mt-0.5">
                      <span>Ramkrishna Pally Vivekananda Vidyapith</span>
                      <span className="text-zinc-500">01/2020 - 04/2022</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (Span 5) */}
            <div className="col-span-5 space-y-4 pl-4 border-l border-zinc-200">
              {/* Strengths */}
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Strengths</h2>
                <div className="space-y-2">
                  <div>
                    <p className="font-bold text-[10px] text-zinc-900">📋 Problem-Solving Skills</p>
                    <p className="text-[9.5px] text-zinc-650 mt-0.5">Able to analyze hardware and embedded system challenges and develop practical solutions during project development.</p>
                  </div>
                  <div>
                    <p className="font-bold text-[10px] text-zinc-900">⚡ Quick Learner</p>
                    <p className="text-[9.5px] text-zinc-650 mt-0.5">Fast at understanding new technologies, microcontrollers, sensors, and software tools related to IoT and embedded systems.</p>
                  </div>
                  <div>
                    <p className="font-bold text-[10px] text-zinc-900">🤝 Teamwork & Communication</p>
                    <p className="text-[9.5px] text-zinc-650 mt-0.5">Works effectively in team projects with good coordination, technical discussion, and project presentation skills.</p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Skills</h2>
                <div className="flex flex-wrap gap-1">
                  {['C', 'Python', 'Verilog', 'Vivado', 'Project management', 'Leadership', 'C++', 'Ltspice', 'PCB design', 'HTML', 'JAVA', 'Android studio'].map((skill, i) => (
                    <span key={i} className="text-[9px] bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200 text-zinc-800 font-mono">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Certification</h2>
                <div>
                  <p className="font-bold text-[10px] text-zinc-900">IDE boot camp</p>
                  <p className="text-[9.5px] text-zinc-650 mt-1 leading-relaxed">
                    IDE Bootcamp is a hands-on training program focused on innovation, design thinking, prototyping, IoT/embedded systems, entrepreneurship, and startup development. It helps students build real-world projects.
                  </p>
                </div>
              </div>

              {/* Languages */}
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">Languages</h2>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[9.5px]">
                    <span className="font-medium text-zinc-800">Bangla</span>
                    <span className="text-[#0a66c2] font-mono font-bold">Native • IIIII</span>
                  </div>
                  <div className="flex items-center justify-between text-[9.5px]">
                    <span className="font-medium text-zinc-800">Hindi</span>
                    <span className="text-[#0a66c2] font-mono font-bold">Native • IIIII</span>
                  </div>
                  <div className="flex items-center justify-between text-[9.5px]">
                    <span className="font-medium text-zinc-800">English</span>
                    <span className="text-[#0a66c2] font-mono font-bold">Advanced • IIII•</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page 2 */}
        <div className="page-break pt-10">
          <div className="flex justify-between items-center border-b-2 border-zinc-900 pb-3 mb-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-zinc-900">MONOJ DANDAPAT</h2>
              <p className="text-[#0a66c2] font-semibold text-[10px] mt-0.5">ECE student specializing in Hardware & Systems Engineering</p>
            </div>
            <span className="text-[10px] text-zinc-400 font-mono">Page 2 of 2</span>
          </div>

          <div className="grid grid-cols-12 gap-6">
            {/* Left Column (Interests & Online Certs) */}
            <div className="col-span-6 space-y-4">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2.5">Interests</h3>
                <div className="space-y-2.5">
                  <div>
                    <p className="font-bold text-[10px] text-zinc-900">✔️ Embedded Systems Development</p>
                    <p className="text-[9.5px] text-zinc-650 mt-1 leading-relaxed text-justify">
                      The company attracts me because of its strong learning environment, exposure to advanced technologies, hands-on project opportunities, skilled team collaboration, and career growth in embedded systems, IoT, and electronics innovation.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[10px] text-zinc-900">⚡ AI Hardware & Smart Electronics</p>
                    <p className="text-[9.5px] text-zinc-650 mt-1 leading-relaxed text-justify">
                      The company attracts me because it provides opportunities to work on AI Hardware & Smart Electronics, learn advanced technologies, gain hands-on industry experience, and enhance my skills through innovative real-world projects and continuous learning.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2.5">Certifications</h3>
                <div className="space-y-3 text-[10px]">
                  <div>
                    <p className="font-bold text-zinc-900">Deloitte Australia - Technology Job Simulation</p>
                    <p className="text-zinc-500 font-medium text-[9.5px]">Forage • Professional Simulation Platform</p>
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">Free HTML Youtube Course</p>
                    <p className="text-zinc-500 font-medium text-[9.5px]">United Latino Students Association</p>
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">Tata - Cybersecurity Analyst Job Simulation</p>
                    <p className="text-zinc-500 font-medium text-[9.5px]">Forage • Cybersecurity Assessment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (Projects) */}
            <div className="col-span-6 space-y-4 pl-4 border-l border-zinc-200">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-3">Projects</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between font-bold text-[10.5px] text-zinc-900">
                      <span>AQI meter using ESP32</span>
                      <span className="text-zinc-500 font-normal">01/2026 - 02/2026</span>
                    </div>
                    <p className="text-[9px] text-[#0a66c2] font-semibold">📍 Durgapur</p>
                    <p className="text-[9.5px] text-zinc-600 mt-1 text-justify">The project involved designing and developing an Air Quality Index (AQI) Meter.</p>
                    <ul className="list-disc list-outside pl-3 text-[9px] text-zinc-600 mt-1 space-y-0.5">
                      <li>Designed and developed an Air Quality Index (AQI) Meter to monitor and display real-time air quality parameters.</li>
                      <li>Used an MQ-135 gas sensor to detect harmful gases such as CO2, NH3, and smoke.</li>
                      <li>Interfaced with an ESP32 microcontroller for data processing and wireless capability.</li>
                      <li>Employed an OLED display to show AQI values clearly in real time.</li>
                      <li>Involved in sensor calibration, embedded programming, and hardware integration.</li>
                      <li>Designed a 3D-printed enclosure for the device.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-[10.5px] text-zinc-900">
                      <span>Smart Forest Fire Detection System</span>
                      <span className="text-zinc-500 font-normal">08/2025</span>
                    </div>
                    <p className="text-[9px] text-[#0a66c2] font-semibold truncate">Arduino Nano | Flame Sensor | MQ Sensors | Water Pump | IoT</p>
                    <p className="text-[9.5px] text-zinc-600 mt-1 text-justify leading-relaxed">
                      Developed an IoT-based forest fire detection and suppression system using Arduino Nano. Integrated flame sensor, temperature sensor, and MQ gas sensors for real-time fire, smoke, and harmful gas detection. Implemented automatic water pump activation, buzzer, and LED alert system.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-[10.5px] text-zinc-900">
                      <span>Smart Coal Miner Safety Mask</span>
                      <span className="text-zinc-500 font-normal">2024</span>
                    </div>
                    <p className="text-[9px] text-[#0a66c2] font-semibold">ESP32 | PMSA003 | MQ Sensors | IoT</p>
                    <p className="text-[9.5px] text-zinc-650 mt-1 text-justify leading-relaxed">
                      Developed an IoT-based smart safety mask for coal miners using ESP32-WROOM-32. Integrated PMSA003, MQ-7, MQ-4, and MQ-136. Implemented LED and buzzer alert system.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
