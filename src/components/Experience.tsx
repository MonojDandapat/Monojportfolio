import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface ExperienceProps {
  isDarkMode: boolean;
  searchQuery?: string;
}

export default function Experience({ isDarkMode, searchQuery }: ExperienceProps) {
  const [data, setData] = useState(getPortfolioData());

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setData({ ...newData });
    });
    return () => unsubscribe();
  }, []);

  const experienceData = data.experienceData;
  const educationData = data.educationData;
  const filteredExperience = experienceData.filter(item => 
    !searchQuery || 
    item.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
    item.description.some(bullet => bullet.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredEducation = educationData.filter(item => 
    !searchQuery || 
    item.degree.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.achievements.some(ach => ach.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="w-[92%] max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`font-mono text-[10px] font-bold uppercase tracking-widest mb-2 ${
              isDarkMode ? 'text-blue-400' : 'text-blue-600'
            }`}
          >
            04 / History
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
            Education & Professional Journey
          </motion.h2>
          <div className={`h-1 w-12 mx-auto mt-4 rounded-full ${
            isDarkMode ? 'bg-blue-500' : 'bg-blue-600'
          }`} />
        </div>

        {/* Dual Timelines Grid: Experience Left, Education Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Experience Timeline (Left) */}
          <div className={`lg:col-span-7 p-8 rounded-3xl ${
            isDarkMode ? 'bento-card-dark' : 'bento-card-light shadow-md shadow-zinc-200/50'
          }`}>
            <h3 className={`font-display font-bold text-xl flex items-center gap-3 mb-8 ${
              isDarkMode ? 'text-zinc-100' : 'text-zinc-800'
            }`}>
              <Briefcase className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              Professional Experience
            </h3>

            <div className="relative border-l border-zinc-800/60 pl-6 ml-3 space-y-12">
              {filteredExperience.length === 0 ? (
                <p className="text-xs text-zinc-500 italic">No experiences match your search query.</p>
              ) : (
                filteredExperience.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="relative group"
                >
                  {/* Timeline bullet dot */}
                  <span className={`absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                    isDarkMode 
                      ? 'bg-zinc-950 border-blue-500/50 group-hover:bg-blue-400 group-hover:border-blue-400' 
                      : 'bg-white border-blue-600/50 group-hover:bg-blue-600 group-hover:border-blue-600'
                  }`} />

                  {/* Header metadata info */}
                  <div className="mb-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider mb-2 ${
                      item.type === 'Internship' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                      item.type === 'Research' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                      item.type === 'Membership' || item.type === 'Volunteering' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      item.type === 'Leadership' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                    }`}>
                      {item.type}
                    </span>
                    <h4 className={`font-display font-bold text-lg group-hover:text-blue-400 transition-colors duration-300 ${
                      isDarkMode ? 'text-zinc-100' : 'text-zinc-850'
                    }`}>
                      {item.role}
                    </h4>
                    <p className={`font-sans text-sm font-semibold mb-1 ${
                      isDarkMode ? 'text-zinc-300' : 'text-zinc-650'
                    }`}>
                      {item.company}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Bullet points description */}
                  <ul className="space-y-2 mb-4">
                    {item.description.map((bullet, bulletIndex) => (
                      <li key={bulletIndex} className="flex items-start gap-2 text-sm leading-relaxed text-zinc-455">
                        <span className={`w-1 h-1 rounded-full mt-2 shrink-0 ${
                          isDarkMode ? 'bg-blue-400' : 'bg-blue-600'
                        }`} />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map(tag => (
                      <span 
                        key={tag}
                        className={`px-3 py-1 rounded-lg text-[10px] font-mono ${
                          isDarkMode 
                            ? 'bg-zinc-900 text-blue-400 border border-zinc-800' 
                            : 'bg-zinc-100 text-zinc-700 border border-zinc-200/50'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )))}
            </div>
          </div>

          {/* Education Timeline (Right) */}
          <div className={`lg:col-span-5 p-8 rounded-3xl ${
            isDarkMode ? 'bento-card-dark' : 'bento-card-light shadow-md shadow-zinc-200/50'
          }`}>
            <h3 className={`font-display font-bold text-xl flex items-center gap-3 mb-8 ${
              isDarkMode ? 'text-zinc-100' : 'text-zinc-800'
            }`}>
              <GraduationCap className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              Academic History
            </h3>

            <div className="relative border-l border-zinc-800/60 pl-6 ml-3 space-y-12">
              {filteredEducation.length === 0 ? (
                <p className="text-xs text-zinc-500 italic">No academic history matches your search query.</p>
              ) : (
                filteredEducation.map((item, index) => (
                  <motion.div 
                    key={item.id}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="relative group"
                >
                  {/* Timeline bullet dot */}
                  <span className={`absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                    isDarkMode 
                      ? 'bg-zinc-950 border-blue-500/50 group-hover:bg-blue-400 group-hover:border-blue-400' 
                      : 'bg-white border-blue-600/50 group-hover:bg-blue-600 group-hover:border-blue-600'
                  }`} />

                  {/* Header metadata info */}
                  <div className="mb-4">
                    <h4 className={`font-display font-bold text-lg group-hover:text-blue-400 transition-colors duration-300 ${
                      isDarkMode ? 'text-zinc-100' : 'text-zinc-850'
                    }`}>
                      {item.degree}
                    </h4>
                    <p className={`font-sans text-sm font-semibold mb-2 ${
                      isDarkMode ? 'text-zinc-300' : 'text-zinc-650'
                    }`}>
                      {item.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.period}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md font-bold ${
                        isDarkMode ? 'bg-blue-950/45 text-blue-400' : 'bg-blue-50 text-blue-700'
                      }`}>
                        {item.grade}
                      </span>
                    </div>
                  </div>

                  {/* Achievements and honors */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h5 className="font-display font-bold text-xs uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" /> Academic Merits
                      </h5>
                      <ul className="space-y-1.5">
                        {item.achievements.map((ach, achIndex) => (
                          <li key={achIndex} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400">
                            <span className="text-emerald-400 shrink-0 mt-0.5">✓</span>
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Coursework list */}
                    <div className="space-y-2">
                      <h5 className="font-display font-bold text-xs uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> Key Coursework
                      </h5>
                      <div className="flex flex-wrap gap-1.5">
                        {item.coursework.map(course => (
                          <span 
                            key={course}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono ${
                              isDarkMode 
                                ? 'bg-zinc-900 text-zinc-300 border border-zinc-800' 
                                : 'bg-zinc-100 text-zinc-650 border border-zinc-200'
                            }`}
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
