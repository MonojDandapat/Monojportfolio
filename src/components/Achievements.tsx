import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, ExternalLink, Trophy, Calendar, Sparkles } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface AchievementsProps {
  isDarkMode: boolean;
  searchQuery?: string;
}

export default function Achievements({ isDarkMode, searchQuery }: AchievementsProps) {
  const [data, setData] = useState(getPortfolioData());

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setData({ ...newData });
    });
    return () => unsubscribe();
  }, []);

  const certificationsData = data.certificationsData;
  const achievementsData = data.achievementsData;
  const filteredAchievements = achievementsData.filter(item =>
    !searchQuery ||
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCertifications = certificationsData.filter(item =>
    !searchQuery ||
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.issuer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getBadgeColor = (color: string) => {
    switch (color) {
      case 'teal': return 'bg-teal-500/10 text-teal-400 border-teal-500/20';
      case 'blue': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'amber': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'indigo': return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden wafer-grid dark:wafer-grid-dark">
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
            05 / Accolades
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
            Achievements & Certifications
          </motion.h2>
          <div className={`h-1 w-12 mx-auto mt-4 rounded-full ${
            isDarkMode ? 'bg-blue-500' : 'bg-blue-600'
          }`} />
        </div>

        {/* Grid Split: Left achievements, Right certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Achievements list (Left) */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className={`font-display font-bold text-xl flex items-center gap-3 mb-6 ${
              isDarkMode ? 'text-zinc-200' : 'text-zinc-800'
            }`}>
              <Trophy className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              Honors & Technical Competitions
            </h3>

            <div className="space-y-6">
              {filteredAchievements.length === 0 ? (
                <p className="text-xs text-zinc-500 italic">No achievements match your search query.</p>
              ) : (
                filteredAchievements.map((item, index) => (
                  <motion.div
                    key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`p-6 rounded-3xl transition-all duration-300 group ${
                    isDarkMode 
                      ? 'bento-card-dark' 
                      : 'bento-card-light shadow-md shadow-zinc-100/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <div>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider mb-2 bg-emerald-500/10 text-emerald-450`}>
                        <Sparkles className="w-3 h-3" />
                        {item.rank || 'Honored'}
                      </span>
                      <h4 className={`font-display font-bold text-lg group-hover:text-blue-400 transition-colors duration-300 ${
                        isDarkMode ? 'text-zinc-100' : 'text-zinc-855'
                      }`}>
                        {item.title}
                      </h4>
                    </div>
                    <span className="font-mono text-xs text-zinc-500 shrink-0 flex items-center gap-1 mt-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                  </div>
                  
                  <p className="font-mono text-xs text-zinc-400 font-semibold mb-2">
                    {item.event}
                  </p>
                  
                  <p className={`font-sans text-sm leading-relaxed ${
                    isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                  }`}>
                    {item.description}
                  </p>
                </motion.div>
              )))}
            </div>
          </div>

          {/* Certifications cards (Right) */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className={`font-display font-bold text-xl flex items-center gap-3 mb-6 ${
              isDarkMode ? 'text-zinc-200' : 'text-zinc-800'
            }`}>
              <ShieldCheck className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              Industry Certifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredCertifications.length === 0 ? (
                <p className="text-xs text-zinc-500 italic col-span-2">No certifications match your search query.</p>
              ) : (
                filteredCertifications.map((item, index) => (
                  <motion.div
                    key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`p-5 rounded-3xl flex flex-col justify-between transition-all duration-300 group ${
                    isDarkMode 
                      ? 'bento-card-dark' 
                      : 'bento-card-light shadow-sm hover:shadow-md'
                  }`}
                >
                  <div>
                    {/* Badge */}
                    <div className="flex justify-between items-start mb-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-md text-[9px] font-mono font-bold tracking-wider uppercase border ${getBadgeColor(item.badgeColor)}`}>
                        {item.issuer}
                      </span>
                      <Award className={`w-4 h-4 ${isDarkMode ? 'text-blue-500/40' : 'text-blue-600/40'}`} />
                    </div>

                    <h4 className={`font-display font-bold text-sm mb-2 leading-snug group-hover:text-blue-400 transition-colors duration-300 ${
                      isDarkMode ? 'text-zinc-100' : 'text-zinc-855'
                    }`}>
                      {item.title}
                    </h4>
                  </div>

                  <div className="pt-4 border-t border-zinc-850 flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-500">{item.date}</span>
                    {item.credentialUrl ? (
                      <a 
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center gap-1 font-semibold hover:underline ${
                          isDarkMode ? 'text-blue-400' : 'text-blue-600'
                        }`}
                      >
                        Verify
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-zinc-600 italic">Self-Verified</span>
                    )}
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
