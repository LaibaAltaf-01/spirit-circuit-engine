import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function SellButton({ onClick }) {
  const TagIcon = Icons.Tag;

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      aria-label="Open sell item modal"
      className="relative inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-inter font-bold text-base text-white bg-gradient-to-r from-indigo-500 to-indigo-600 shadow-xl shadow-indigo-500/30 backdrop-blur-md ring-2 ring-indigo-400/20 hover:ring-4 hover:ring-indigo-400/50 hover:shadow-indigo-500/50 transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/60"
    >
      <span className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <TagIcon size={18} strokeWidth={2.5} className="shrink-0" />
      <span className="tracking-wide">Sell an Item</span>
    </motion.button>
  );
}

export default SellButton;
