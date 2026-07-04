import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import type { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container Card */}
          <motion.div
            initial={{ scale: 0.93, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.93, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl glass-panel border border-slate-200/60 dark:border-slate-800/60 shadow-2xl flex flex-col focus:outline-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Header/Banner Image */}
            <div className="relative h-48 sm:h-64 w-full bg-slate-200 dark:bg-slate-850 flex items-center justify-center overflow-hidden border-b border-slate-200/50 dark:border-slate-800/50">
              {/* Decorative grid patterns */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,119,198,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,119,198,0.04)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 via-indigo-500/5 to-transparent" />
              
              <div className="relative text-center flex flex-col items-center">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-500/15 text-sky-500 dark:text-sky-400 mb-2">
                  {project.category} Project
                </span>
                <h3 id="modal-title" className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white px-6">
                  {project.title}
                </h3>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full glass-card hover:bg-slate-200/50 dark:hover:bg-slate-800/60 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors focus:outline-hidden"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content body */}
            <div className="p-6 sm:p-8 flex flex-col gap-6">
              {/* Details & description */}
              <div className="flex flex-col gap-3">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Overview</h4>
                <p className="text-slate-600 dark:text-slate-450 leading-relaxed text-sm font-light">
                  {project.longDescription}
                </p>
              </div>

              {/* Highlights List */}
              <div className="flex flex-col gap-3">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Key Features & Achievements</h4>
                <ul className="flex flex-col gap-2">
                  {project.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400 font-light">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack used */}
              <div className="flex flex-col gap-3">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 border border-slate-200/30 dark:border-slate-800/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200/50 dark:border-slate-800/50 mt-2">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md shadow-sky-500/10 hover:scale-102 transition-all duration-300 focus:outline-hidden"
                >
                  <ExternalLink size={16} />
                  Visit Live Demo
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full glass-card hover:bg-slate-200/50 dark:hover:bg-slate-800/40 text-slate-800 dark:text-slate-200 font-medium text-sm flex items-center justify-center gap-2 hover:scale-102 transition-all duration-300 focus:outline-hidden"
                >
                  <GithubIcon size={16} />
                  View GitHub Source
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
