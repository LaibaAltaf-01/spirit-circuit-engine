import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/#products' },
  { label: 'Sell', href: '/#sell' },
];

export default function Header({ onSubscribeClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const MenuIcon = Icons.Menu;
  const XIcon = Icons.X;
  const SunIcon = Icons.Sun;
  const MoonIcon = Icons.Moon;
  const ShoppingBagIcon = Icons.ShoppingBag;

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-30 transition-all duration-300',
        'border-b border-indigo-400/30',
        'bg-white/60 dark:bg-slate-900/60 backdrop-blur-[20px]',
        scrolled ? 'shadow-lg shadow-indigo-500/10' : '',
      ].join(' ')}
    >
      <div className="max-w-screen-xl mx-auto px-8 md:px-16 h-16 flex items-center justify-between gap-6">

        <a
          href="/"
          className="flex items-center gap-2 flex-shrink-0 group"
          aria-label="modern-shopping-dev home"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-md shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-200">
            <ShoppingBagIcon size={16} className="text-white" strokeWidth={2.5} />
          </span>
          <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white font-inter select-none">
            modern<span className="text-indigo-500">shop</span>
          </span>
        </a>

        <nav className="hidden sm:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-500 group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
          >
            {theme === 'light' ? <MoonIcon size={17} /> : <SunIcon size={17} />}
          </button>

          <button
            onClick={onSubscribeClick}
            aria-label="Subscribe to premium membership"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 focus-visible:outline-offset-2"
          >
            Subscribe
          </button>

          <button
            className="sm:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors duration-200"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="sm:hidden border-t border-indigo-400/20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-[20px] px-8 pb-6 pt-4 flex flex-col gap-4"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.18, ease: 'easeOut' }}
                className="text-xs font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-200 py-1"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.06 + 0.04, duration: 0.18, ease: 'easeOut' }}
              onClick={() => { setMenuOpen(false); onSubscribeClick?.(); }}
              className="mt-2 w-full py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 active:scale-95 transition-all duration-200"
            >
              Subscribe
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
