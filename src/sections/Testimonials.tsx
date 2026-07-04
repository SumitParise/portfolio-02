import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Testimonials() {
  const { testimonials } = portfolioData;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.35, ease: 'easeOut' as const },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.3, ease: 'easeIn' as const },
    }),
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-100/50 dark:bg-slate-900/20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            Client Testimonials
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1 w-16 bg-sky-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Carousel Wrapper */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full flex flex-col items-center text-center px-4 sm:px-12 md:px-20 gap-6"
            >
              {/* Quote Mark */}
              <div className="p-4 rounded-2xl bg-sky-500/10 dark:bg-sky-400/10 text-sky-500 dark:text-sky-400">
                <Quote size={28} className="fill-current" />
              </div>

              {/* Quote Text */}
              <blockquote className="text-lg sm:text-xl md:text-2xl text-slate-700 dark:text-slate-300 font-light italic leading-relaxed max-w-2xl">
                "{current.quote}"
              </blockquote>

              {/* Author Info */}
              <div className="flex flex-col items-center gap-2 mt-2">
                {/* Visual Avatar Placeholder */}
                <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-300/40 dark:border-slate-800 flex items-center justify-center font-bold text-sky-500 text-sm">
                  {current.author.split(' ').map(n => n[0]).join('')}
                </div>
                <cite className="not-italic font-bold text-slate-900 dark:text-white text-base">
                  {current.author}
                </cite>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {current.role} at <span className="font-semibold text-slate-600 dark:text-slate-300">{current.company}</span>
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute left-0 p-2.5 rounded-full glass-card hover:bg-slate-200/50 dark:hover:bg-slate-800/60 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer focus:outline-hidden"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute right-0 p-2.5 rounded-full glass-card hover:bg-slate-200/50 dark:hover:bg-slate-800/60 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer focus:outline-hidden"
            aria-label="Next testimonial"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Carousel Indicators / Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-6 bg-sky-500' : 'w-2 bg-slate-300 dark:bg-slate-700'
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
