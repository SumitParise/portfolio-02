import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Experience() {
  const { experiences } = portfolioData;
  // Track expanded card IDs
  const [expandedIds, setExpandedIds] = useState<string[]>(['exp-1']); // First one expanded by default

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-sky-400/5 dark:bg-sky-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-indigo-400/5 dark:bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            Work History
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1 w-16 bg-sky-500 mx-auto mt-4 rounded-full"
          />
          <p className="mt-4 text-slate-600 dark:text-slate-400 font-light max-w-xl mx-auto">
            My professional journey and key technical contributions across different roles.
          </p>
        </div>

        {/* Timeline Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative before:absolute before:top-0 before:bottom-0 before:left-4 md:before:left-1/2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800 before:-translate-x-1/2"
        >
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            const isExpanded = expandedIds.includes(exp.id);

            return (
              <div
                key={exp.id}
                className={`relative mb-12 flex flex-col md:flex-row items-stretch ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline node icon */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full border-4 border-slate-50 dark:border-slate-950 bg-sky-500 text-white flex items-center justify-center -translate-x-1/2 z-10 shadow-md">
                  <Briefcase size={12} />
                </div>

                {/* Left/Right empty filler for alignment in desktop */}
                <div className="hidden md:block w-1/2" />

                {/* Timeline Card */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <motion.div
                    layout
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 70, damping: 15 }}
                    className="p-6 rounded-3xl glass-card select-none cursor-pointer flex flex-col gap-4 border border-slate-200/50 dark:border-slate-800/50 hover:border-sky-500/30 dark:hover:border-sky-400/30"
                    onClick={() => toggleExpand(exp.id)}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/40 dark:border-slate-800/40 pb-3">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {exp.role}
                        </h3>
                        <span className="text-sm font-semibold text-sky-500 dark:text-sky-400">
                          {exp.company}
                        </span>
                      </div>
                      <div className="flex flex-col items-start sm:items-end text-xs text-slate-500 dark:text-slate-400 gap-1 font-light">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Expand/Collapse Chevron Indicator */}
                    <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                      <span>Click to {isExpanded ? 'collapse' : 'view details'}</span>
                      <button
                        aria-label={isExpanded ? "Collapse role details" : "Expand role details"}
                        className="p-1 rounded-full bg-slate-100 dark:bg-slate-800"
                      >
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>

                    {/* Animated Expandable Area */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden flex flex-col gap-4"
                        >
                          <ul className="list-disc pl-4 text-sm text-slate-650 dark:text-slate-350 space-y-2 leading-relaxed">
                            {exp.achievements.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>

                          {/* Tech stack badges */}
                          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/40 dark:border-slate-800/40">
                            {exp.skillsUsed.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 text-xs font-semibold rounded-md bg-sky-500/5 text-sky-600 dark:bg-sky-400/5 dark:text-sky-350 border border-sky-500/10 dark:border-sky-400/10"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
