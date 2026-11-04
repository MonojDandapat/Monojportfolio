import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Search, X, Layers, Cpu, Brain, Code, Microchip } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';
import { Project } from '../types';

interface ProjectsProps {
  isDarkMode: boolean;
  searchQuery?: string;
}

export default function Projects({ isDarkMode, searchQuery: parentSearchQuery }: ProjectsProps) {
  const [projectsData, setProjectsData] = useState(getPortfolioData().projectsData);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setProjectsData(newData.projectsData);
    });
    return () => unsubscribe();
  }, []);

  const activeSearchQuery = parentSearchQuery !== undefined ? parentSearchQuery : localSearchQuery;

  const categories = ['All', 'VLSI', 'FPGA', 'Software', 'Embedded'];

  // Filter projects
  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(activeSearchQuery.toLowerCase()) || 
                          project.tags.some(tag => tag.toLowerCase().includes(activeSearchQuery.toLowerCase())) ||
                          project.description.toLowerCase().includes(activeSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'VLSI': return <Layers className="w-4 h-4" />;
      case 'FPGA': return <Cpu className="w-4 h-4" />;
      case 'Software': return <Code className="w-4 h-4" />;
      case 'Embedded': return <Microchip className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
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
            03 / Portfolio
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
            Featured Engineering Projects
          </motion.h2>
          <div className={`h-1 w-12 mx-auto mt-4 rounded-full ${
            isDarkMode ? 'bg-blue-500' : 'bg-blue-600'
          }`} />
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-tight transition-all duration-300 ${
                  selectedCategory === cat
                    ? isDarkMode 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                      : 'bg-blue-600 text-white shadow-md shadow-blue-600/10'
                    : isDarkMode
                      ? 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850'
                      : 'bg-zinc-100 text-zinc-600 hover:text-zinc-850 hover:bg-zinc-200 border border-zinc-200/50'
                }`}
              >
                {getCategoryIcon(cat)}
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search projects or tags..."
              value={activeSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              className={`w-full px-4 py-2.5 pl-10 rounded-xl text-sm font-sans focus:outline-hidden transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-zinc-900/60 border border-zinc-800 text-zinc-200 focus:border-blue-500/50' 
                  : 'bg-white border border-zinc-200 text-zinc-800 focus:border-blue-600/50 shadow-xs'
              }`}
            />
            <Search className={`w-4 h-4 absolute left-3 top-3.5 ${
              isDarkMode ? 'text-zinc-500' : 'text-zinc-400'
            }`} />
          </div>
        </div>

        {/* Grid layout of project cards */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <p className={`text-base ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              No projects found matching the criteria. Try a different category or search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className={`flex flex-col h-full rounded-3xl overflow-hidden cursor-pointer group transition-all duration-300 ${
                    isDarkMode 
                      ? 'bento-card-dark' 
                      : 'bento-card-light hover:shadow-md hover:shadow-zinc-100'
                  }`}
                  onClick={() => setActiveModalProject(project)}
                >
                  {/* Card Thumbnail Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                    {(() => {
                      const projImg = project.image;
                      if (!projImg) {
                        return (
                          <div className="w-full h-full bg-gradient-to-br from-zinc-900 to-zinc-950 flex flex-col items-center justify-center p-4 border border-zinc-800">
                            <Cpu className="h-10 w-10 text-cyan-400 mb-2 opacity-80" />
                            <span className="text-xs font-mono text-zinc-400">{project.category} Architecture</span>
                          </div>
                        );
                      }
                      return (
                        <img 
                          src={projImg}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      );
                    })()}
                    <div className="absolute top-3 right-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm ${
                        project.category === 'VLSI' ? 'bg-blue-600/90 text-white' :
                        project.category === 'FPGA' ? 'bg-blue-500/90 text-white' :
                        project.category === 'AI' ? 'bg-amber-500/90 text-zinc-950' :
                        project.category === 'Software' ? 'bg-zinc-800 text-zinc-200 border border-zinc-700/50' :
                        'bg-zinc-700 text-zinc-200 border border-zinc-600/50'
                      }`}>
                        {getCategoryIcon(project.category)}
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Body content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className={`font-display font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors duration-300 ${
                        isDarkMode ? 'text-zinc-100' : 'text-zinc-850'
                      }`}>
                        {project.title}
                      </h3>
                      <p className={`font-sans text-xs leading-relaxed mb-4 line-clamp-3 ${
                        isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}>
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tags.slice(0, 3).map(tag => (
                          <span 
                            key={tag}
                            className={`px-3 py-1 rounded-lg text-[10px] font-mono ${
                              isDarkMode 
                                ? 'bg-zinc-800/80 text-blue-400 border border-zinc-700/50' 
                                : 'bg-zinc-100 text-zinc-700 border border-zinc-200/50'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="text-[10px] font-mono text-zinc-500 pl-1 self-center">
                            +{project.tags.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* Read More link */}
                      <div className="flex items-center justify-between text-xs font-mono pt-3 border-t border-zinc-800/40">
                        <span className={`font-semibold group-hover:underline ${
                          isDarkMode ? 'text-blue-400' : 'text-blue-600'
                        }`}>
                          Technical details →
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Immersive Project Modal Details */}
        <AnimatePresence>
          {activeModalProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveModalProject(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
              />

              {/* Modal Card content */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl z-10 border shadow-2xl ${
                  isDarkMode 
                    ? 'bg-zinc-950 border-zinc-850 text-zinc-100' 
                    : 'bg-white border-zinc-200 text-zinc-900'
                }`}
              >
                {/* Image Cover */}
                <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-zinc-900">
                  {activeModalProject.image ? (
                    <img 
                      src={activeModalProject.image}
                      alt={activeModalProject.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950 flex items-center justify-center border-b border-zinc-800">
                      <Cpu className="h-16 w-16 text-cyan-400 opacity-60" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  
                  {/* Close button */}
                  <button 
                    onClick={() => setActiveModalProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors duration-200"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-4 left-6">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono font-bold uppercase tracking-wider bg-blue-500 text-white mb-2">
                      {activeModalProject.category}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {activeModalProject.title}
                    </h3>
                  </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Core Description */}
                  <div className="space-y-3">
                    <h4 className={`font-display font-bold text-base ${isDarkMode ? 'text-zinc-200' : 'text-zinc-850'}`}>System Architecture & Overview</h4>
                    <p className={`font-sans text-sm sm:text-base leading-relaxed ${
                      isDarkMode ? 'text-zinc-300' : 'text-zinc-600'
                    }`}>
                      {activeModalProject.detailedDescription || activeModalProject.description}
                    </p>
                  </div>

                  {/* Highlights Bullet List */}
                  {activeModalProject.highlights && activeModalProject.highlights.length > 0 && (
                    <div className="space-y-3">
                      <h4 className={`font-display font-bold text-base ${isDarkMode ? 'text-zinc-200' : 'text-zinc-850'}`}>Key Engineering Outcomes</h4>
                      <ul className="space-y-2">
                        {activeModalProject.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                              isDarkMode ? 'bg-blue-400' : 'bg-blue-600'
                            }`} />
                            <span className={`font-sans text-sm leading-relaxed ${
                              isDarkMode ? 'text-zinc-300' : 'text-zinc-600'
                            }`}>
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies tags list */}
                  <div className="space-y-3">
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider text-zinc-500">Tech Stack & Tools</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeModalProject.tags.map(tag => (
                        <span 
                          key={tag}
                          className={`px-3 py-1 rounded-lg text-xs font-mono font-medium ${
                            isDarkMode 
                              ? 'bg-zinc-900 text-blue-400 border border-zinc-800' 
                              : 'bg-zinc-100 text-zinc-600 border border-zinc-200'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links Row */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-zinc-800/40">
                    {activeModalProject.githubUrl && (
                      <a 
                        href={activeModalProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-sans text-xs font-semibold transition-all duration-300 ${
                          isDarkMode 
                            ? 'bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-200' 
                            : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-850 border border-zinc-200'
                        }`}
                      >
                        <Github className="w-4 h-4" />
                        View Source on GitHub
                      </a>
                    )}
                    {activeModalProject.demoUrl && (
                      <a 
                        href={activeModalProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-sans text-xs font-semibold transition-all duration-300 ${
                          isDarkMode 
                            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-900/20' 
                            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200/20'
                        }`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Launch Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
