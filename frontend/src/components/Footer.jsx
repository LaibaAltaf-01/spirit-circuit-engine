import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/#products' },
  { label: 'Sell', href: '/#sell' },
];

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  const containerVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <footer
      ref={ref}
      className="w-full border-t border-indigo-400/30 bg-indigo-900/50 backdrop-blur-md"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="max-w-screen-xl mx-auto px-6 sm:px-12 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6"
      >
        <motion.p
          variants={itemVariants}
          className="font-inter text-xs sm:text-sm font-normal text-indigo-200/70 tracking-wide text-center sm:text-left whitespace-nowrap"
        >
          &copy; {new Date().getFullYear()} modern-shopping-dev. All rights reserved.
        </motion.p>

        <motion.nav
          variants={itemVariants}
          className="flex items-center justify-center gap-5 sm:gap-6"
          aria-label="Footer navigation"
        >
          {NAV_LINKS.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="font-inter text-xs sm:text-sm font-normal uppercase tracking-widest text-indigo-200/60 hover:text-cyan-400 transition-colors duration-200"
            >
              {link.label}
            </motion.a>
          ))}
        </motion.nav>

        <motion.a
          href="/"
          variants={itemVariants}
          whileHover={{ scale: 1.04 }}
          className="flex items-center justify-center sm:justify-end gap-1.5 group"
          aria-label="modern-shopping-dev home"
        >
          <Icons.ShoppingBag
            size={14}
            className="text-indigo-400 group-hover:text-cyan-400 transition-colors duration-200"
            aria-hidden="true"
          />
          <span className="font-inter text-xs sm:text-sm font-semibold tracking-tight text-indigo-100/80 group-hover:text-cyan-400 transition-colors duration-200">
            msd
          </span>
        </motion.a>
      </motion.div>
    </footer>
  );
}