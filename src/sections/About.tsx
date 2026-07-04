import { motion } from 'framer-motion';
import { Terminal, Layout, Database, Server, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function About() {
  const { personal, skillsCategories } = portfolioData;

  const getCategoryIcon = (title: string) => {
    switch (title.toLowerCase()) {
      case 'languages':
        return <Terminal className="w-5 h-5 text-sky-500" />;
      case 'frontend stack':
        return <Layout className="w-5 h-5 text-indigo-500" />;
      case 'backend & dbs':
        return <Database className="w-5 h-5 text-purple-500" />;
      case 'devops & tools':
        return <Server className="w-5 h-5 text-emerald-500" />;
      default:
        return <User className="w-5 h-5 text-sky-500" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-100/50 dark:bg-slate-900/20 relative">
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
            About Me
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1 w-16 bg-sky-500 mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Bio & Photo Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left gap-6"
          >
            {/* Profile Avatar Placeholder (highly styled) */}
            <div className="relative group w-64 h-64 sm:w-72 sm:h-72">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-sky-500 to-indigo-600 blur-md opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500" />
              <div className="relative w-full h-full rounded-3xl border-2 border-slate-200/50 dark:border-slate-800/50 overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center shadow-lg group-hover:border-sky-500/50 transition-colors duration-500">
                {/* SVG developer placeholder avatar inside */}
                <svg
                  className="w-32 h-32 text-slate-400 dark:text-slate-600 animate-pulse"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                {/* Visual grid overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 justify-center">
                  <span className="text-white text-xs font-semibold uppercase tracking-wider">Alex Rivera</span>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-slate-850 dark:text-slate-100">
              Who is {personal.name}?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg font-light">
              {personal.bio}
            </p>
          </motion.div>

          {/* Right Column: Skills Categorized Summary */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {skillsCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="p-6 rounded-2xl glass-card flex flex-col gap-4 group"
              >
                <div className="flex items-center gap-3 border-b border-slate-200/50 dark:border-slate-800/50 pb-3">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 group-hover:bg-sky-500/10 dark:group-hover:bg-sky-400/10 transition-colors duration-300">
                    {getCategoryIcon(category.title)}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h4>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-150/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-350 border border-slate-200/30 dark:border-slate-800/30 hover:border-sky-500/30 dark:hover:border-sky-400/30 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
