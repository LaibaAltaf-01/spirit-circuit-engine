import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const benefits = [
  { icon: 'Zap', text: 'Unlimited access to premium products' },
  { icon: 'Shield', text: 'Priority buyer & seller protection' },
  { icon: 'Star', text: 'Exclusive member-only discounts' },
  { icon: 'Truck', text: 'Free expedited shipping, always' },
  { icon: 'Headphones', text: 'Dedicated 24/7 concierge support' },
];

function SubscriptionCard({ onSubscribeClick }) {
  const cardVariants = {
    initial: { opacity: 0, y: 32, scale: 0.97 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: 'easeOut' },
    },
  };

  const listVariants = {
    animate: {
      transition: { staggerChildren: 0.08, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, x: -16 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover={{
        rotate: 1.2,
        scale: 1.025,
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
      className="relative mx-auto w-full max-w-md rounded-2xl border border-indigo-300/20 bg-white/10 p-10 shadow-xl backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-400/10" />

      <div className="relative flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-inter text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
            Premium Membership
          </h2>
          <p className="font-inter text-sm font-normal text-slate-500 dark:text-slate-400">
            Elevate your shopping experience
          </p>
        </div>

        <div className="flex items-end gap-2">
          <span className="font-inter text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            $10
          </span>
          <span className="mb-2 font-inter text-base font-medium text-slate-400 dark:text-slate-500">
            / month
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-1 font-inter text-xs font-semibold uppercase tracking-widest text-white shadow-md">
            <Icons.Sparkles size={12} strokeWidth={2.5} />
            Most Popular
          </span>
          <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-50/60 px-3 py-1 font-inter text-xs font-medium text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400">
            Cancel anytime
          </span>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-200/50 to-transparent dark:via-indigo-700/40" />

        <motion.ul
          variants={listVariants}
          initial="initial"
          animate="animate"
          className="flex flex-col gap-3"
        >
          {benefits.map(({ icon, text }) => {
            const IconComponent = Icons?.[icon] || Icons.HelpCircle;
            return (
              <motion.li
                key={text}
                variants={itemVariants}
                className="flex items-center gap-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-900/40">
                  <IconComponent
                    size={14}
                    strokeWidth={2.5}
                    className="text-indigo-600 dark:text-indigo-400"
                  />
                </span>
                <span className="font-inter text-sm font-medium text-slate-700 dark:text-slate-300">
                  {text}
                </span>
              </motion.li>
            );
          })}
        </motion.ul>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-200/50 to-transparent dark:via-indigo-700/40" />

        <motion.button
          onClick={onSubscribeClick}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 py-4 font-inter text-base font-bold tracking-wide text-white shadow-lg shadow-indigo-500/30 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          aria-label="Subscribe to Premium Membership"
        >
          <span className="relative flex items-center justify-center gap-2">
            <Icons.Crown size={18} strokeWidth={2} />
            Subscribe Now
          </span>
          <span className="pointer-events-none absolute inset-0 rounded-2xl bg-white opacity-0 transition-opacity duration-300 hover:opacity-5" />
        </motion.button>

        <p className="text-center font-inter text-xs text-slate-400 dark:text-slate-500">
          Secure billing · No hidden fees · Instant activation
        </p>
      </div>
    </motion.div>
  );
}

export default SubscriptionCard;
