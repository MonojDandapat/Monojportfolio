import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface SkillsProps {
  isDarkMode: boolean;
  searchQuery?: string;
}

// Icon helper to dynamically render Lucide Icons by name
function SkillIcon({ name, className }: { name: string; className?: string }) {
  // Safe lookup for any lucide icon
  const IconComponent = (Icons as any)[name] || Icons.Code;
  return <IconComponent className={className} />;
}

export default function Skills({ isDarkMode, searchQuery: parentSearchQuery }: SkillsProps) {
  const [skillsData, setSkillsData] = useState(getPortfolioData().skillsData);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [localSearchQuery, setLocalSearchQuery] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setSkillsData(newData.skillsData);
    });
    return () => unsubscribe();
  }, []);

  const activeSearchQuery = parentSearchQuery !== undefined ? parentSearchQuery : localSearchQuery;

  // Get all unique categories
  const categories = skillsData.map(cat => cat.title);

  // Filter skills based on search query and selected category
  const filteredSkillsData = skillsData.map(category => {
    // If a category is selected and it doesn't match, skip
    if (selectedCategory && category.title !== selectedCategory) {
      return { ...category, skills: [] };
    }

    const filteredSkills = category.skills.filter(skill => 
      skill.name.toLowerCase().includes(activeSearchQuery.toLowerCase())
    );

    return {
      ...category,
      skills: filteredSkills
    };
  }).filter(category => category.skills.length > 0);

  return (
    <section id="skills" className="py-24 relative overflow-hidden wafer-grid dark:wafer-grid-dark">
      <div className="w-[92%] max-w-[1200px] mx-auto">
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
            02 / Expertise
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
          >
            Skills & Competencies
          </motion.h2>
          <div className={`h-1 w-12 mx-auto mt-4 rounded-full ${
            isDarkMode ? 'bg-blue-500' : 'bg-blue-600'
          }`} />
        </div>

        {/* Filter controls & Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                selectedCategory === null
                  ? isDarkMode 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                    : 'bg-blue-600 text-white shadow-md shadow-blue-600/10'
                  : isDarkMode
                    ? 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850'
                    : 'bg-zinc-100 text-zinc-600 hover:text-zinc-850 hover:bg-zinc-200 border border-zinc-200/50'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? isDarkMode 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                      : 'bg-blue-600 text-white shadow-md shadow-blue-600/10'
                    : isDarkMode
                      ? 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850'
                      : 'bg-zinc-100 text-zinc-600 hover:text-zinc-850 hover:bg-zinc-200 border border-zinc-200/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search specific skills..."
              value={activeSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              className={`w-full px-4 py-2.5 pl-10 rounded-xl text-sm font-sans focus:outline-hidden transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-zinc-900/60 border border-zinc-800 text-zinc-200 focus:border-blue-500/50' 
                  : 'bg-white border border-zinc-200 text-zinc-800 focus:border-blue-600/50 shadow-xs'
              }`}
            />
            <Icons.Search className={`w-4 h-4 absolute left-3 top-3.5 ${
              isDarkMode ? 'text-zinc-500' : 'text-zinc-400'
            }`} />
          </div>
        </div>

        {/* Skills Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSkillsData.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIndex * 0.05 }}
              className={`p-8 rounded-3xl ${
                isDarkMode 
                  ? 'bento-card-dark' 
                  : 'bento-card-light shadow-md shadow-zinc-100/50'
              }`}
            >
              <h3 className={`font-display font-bold text-base mb-6 flex items-center gap-2 ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`}>
                <span className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-blue-400' : 'bg-blue-600'}`} />
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono font-medium">
                      <span className={`flex items-center gap-2 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                        <SkillIcon name={skill.icon} className={`w-4 h-4 ${isDarkMode ? 'text-blue-400/80' : 'text-blue-600/80'}`} />
                        {skill.name}
                      </span>
                      <span className={isDarkMode ? 'text-blue-400' : 'text-blue-600'}>
                        {skill.level}%
                      </span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className={`h-2 w-full rounded-full overflow-hidden ${
                      isDarkMode ? 'bg-zinc-950/80 border border-zinc-800/20' : 'bg-zinc-200/50'
                    }`}>
                      {/* Animated Progress Bar */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: skillIndex * 0.05 }}
                        className={`h-full rounded-full ${
                          isDarkMode 
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-500' 
                            : 'bg-gradient-to-r from-blue-700 to-blue-500'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
