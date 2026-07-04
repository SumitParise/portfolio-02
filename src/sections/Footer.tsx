import { motion } from 'framer-motion';
import { Mail, ArrowUp, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { socials, personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-slate-100 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center">
        {/* Brand/Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
          className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white group focus:outline-hidden"
        >
          <Code2 className="w-5 h-5 text-sky-500 transition-transform group-hover:rotate-12" />
          <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
            {personal.name}
          </span>
        </a>

        {/* Social Icons Row */}
        <div className="flex items-center gap-4">
          {[
            { icon: <GithubIcon size={18} />, href: socials.github, label: 'GitHub' },
            { icon: <LinkedinIcon size={18} />, href: socials.linkedin, label: 'LinkedIn' },
            { icon: <TwitterIcon size={18} />, href: socials.twitter, label: 'Twitter/X' },
            { icon: <Mail size={18} />, href: `mailto:${socials.email}`, label: 'Email' },
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-200/50 hover:bg-sky-500/10 hover:text-sky-500 dark:bg-slate-800/50 dark:hover:bg-sky-400/10 dark:hover:text-sky-400 text-slate-650 dark:text-slate-400 transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              aria-label={item.label}
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-500 dark:text-slate-500 font-light">
          &copy; {new Date().getFullYear()} {personal.name}. All rights reserved. Crafted with React, Tailwind CSS, and Framer Motion.
        </p>
      </div>

      {/* Floating Back to Top Button */}
      <div className="absolute right-6 sm:right-10 top-0 -translate-y-1/2">
        <motion.button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-sky-500 hover:bg-sky-600 text-white shadow-lg hover:shadow-sky-500/30 transition-all cursor-pointer flex items-center justify-center focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
          aria-label="Back to top"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowUp size={18} />
        </motion.button>
      </div>
    </footer>
  );
}
