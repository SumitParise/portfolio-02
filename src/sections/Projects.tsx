import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ProjectModal } from '../components/ProjectModal';

const categories = ['All', 'Fullstack', 'Frontend', 'Backend', 'DevOps'] as const;
type CategoryFilter = typeof categories[number];

export function Projects() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.category.toLowerCase() === activeFilter.toLowerCase();
  });

  const openProjectDetails = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-100/50 dark:bg-slate-900/20 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1 w-16 bg-sky-500 mx-auto mt-4 rounded-full"
          />
          <p className="mt-4 text-slate-600 dark:text-slate-400 font-light max-w-xl mx-auto">
            A curated showcase of applications and infrastructure setups I have architected and developed.
          </p>
        </div>

        {/* Filter Categories Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer focus:outline-hidden ${
                activeFilter === cat
                  ? 'text-white'
                  : 'text-slate-600 dark:text-slate-450 hover:bg-slate-200/50 dark:hover:bg-slate-800/40'
              }`}
            >
              {activeFilter === cat && (
                <motion.span
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full -z-10 shadow-md shadow-sky-500/10"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group rounded-3xl glass-card overflow-hidden cursor-pointer flex flex-col h-full border border-slate-200/45 dark:border-slate-800/45 hover:border-sky-500/35 dark:hover:border-sky-400/35 shadow-sm hover:shadow-xl"
                onClick={() => openProjectDetails(project)}
              >
                {/* Decorative image/placeholder box */}
                <div className="relative h-48 sm:h-56 bg-slate-200 dark:bg-slate-900/60 overflow-hidden flex items-center justify-center border-b border-slate-200/40 dark:border-slate-800/40">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,119,198,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,119,198,0.03)_1px,transparent_1px)] bg-[size:1rem_1rem]" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 via-transparent to-transparent opacity-60 group-hover:scale-105 transition-transform duration-500" />
                  
                  {/* Styled Project Card Header Decoration */}
                  <div className="flex flex-col items-center justify-center p-6 text-center z-10 select-none">
                    <FolderGit2 className="w-12 h-12 text-slate-400 dark:text-slate-600 mb-3 group-hover:scale-110 group-hover:text-sky-500 transition-all duration-300" />
                    <span className="text-[10px] font-bold tracking-wider uppercase bg-slate-300/40 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded-md border border-slate-200/10">
                      {project.category}
                    </span>
                  </div>

                  {/* View Details Floating Arrow */}
                  <div className="absolute top-4 right-4 p-2 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                    <ArrowUpRight size={16} className="text-slate-700 dark:text-slate-350" />
                  </div>
                </div>

                {/* Card Content details */}
                <div className="p-6 flex flex-col gap-4 flex-grow">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light line-clamp-2">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Top 3 tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[10px] font-semibold rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-350 border border-slate-200/20 dark:border-slate-800/20"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500">
                        +{project.tech.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Links Row */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-200/30 dark:border-slate-800/30 mt-2">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()} // Prevent card click trigger
                      className="text-xs font-semibold text-slate-600 hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-400 flex items-center gap-1 transition-colors focus:outline-hidden"
                      aria-label={`Open live demo for ${project.title}`}
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()} // Prevent card click trigger
                      className="text-xs font-semibold text-slate-600 hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-400 flex items-center gap-1 transition-colors focus:outline-hidden"
                      aria-label={`Open GitHub repository for ${project.title}`}
                    >
                      <GithubIcon size={14} />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project details modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </section>
  );
}
