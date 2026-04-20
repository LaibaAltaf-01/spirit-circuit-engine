import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function ThemeToggle({ isDark, onToggle }) {
  const SunIcon = Icons.Sun;
  const MoonIcon = Icons.Moon;

  return (
    <motion.button
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="relative flex items-center gap-2 h-8 px-3 rounded-full border border-indigo-400/60 bg-white/10 backdrop-blur-md shadow-lg shadow-indigo-500/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent hover:bg-white/20 hover:border-indigo-400 transition-colors duration-300"
    >
      <span
        className="relative flex items-center justify-center w-5 h-5 rounded-full transition-colors duration-300"
        aria-hidden="true"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <MoonIcon
                size={14}
                strokeWidth={2}
                className="text-indigo-300"
              />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: 30, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -30, scale: 0.7 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <SunIcon
                size={14}
                strokeWidth={2}
                className="text-amber-500"
              />
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      <span className="relative w-8 h-4 rounded-full bg-indigo-100/30 border border-indigo-400/40 flex-shrink-0 transition-colors duration-300">
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-0.5 w-3 h-3 rounded-full bg-indigo-500 shadow-md shadow-indigo-500/50"
          style={{}}
          animate={{ x: isDark ? 17 : 1 }}
        />
      </span>

      <span className="text-xs font-inter font-medium tracking-wide select-none transition-colors duration-300 text-indigo-700 dark:text-indigo-200">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </motion.button>
  );
}