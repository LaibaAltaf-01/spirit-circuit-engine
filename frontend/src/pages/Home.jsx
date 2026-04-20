import { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import ThemeToggle from '../components/ThemeToggle';
import SubscriptionCard from '../components/SubscriptionCard';
import SellButton from '../components/SellButton';
import SellYourItemModal from '../components/SellYourItemModal';
import Footer from '../components/Footer';

const ProductsGrid = lazy(() => import('../components/ProductsGrid'));

const generateProducts = () =>
  Array.from({ length: 9 }, (_, _i) => ({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    category: faker.commerce.department(),
    originalPrice: parseFloat(faker.commerce.price({ min: 80, max: 400 })),
    image: `img{{premium ${faker.commerce.department()} product minimal white background}}`,
    rating: parseFloat((faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 })).toFixed(1)),
    reviewCount: faker.number.int({ min: 12, max: 340 }),
  }));

const fake = {
  heroTagline: faker?.lorem?.words?.(3) ?? 'Premium Shopping Experience',
  memberCount: faker?.number?.int?.({ min: 12000, max: 48000 }) ?? 24000,
  activeDeals: faker?.number?.int?.({ min: 200, max: 900 }) ?? 500,
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18, delayChildren: 0.1 },
  },
};

const lineReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const statVariant = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.12 + 0.4, duration: 0.5, ease: 'easeOut' },
  }),
};

function StatPill({ label, value, icon, index }) {
  const LIcon = Icons?.[icon] || Icons.HelpCircle;
  return (
    <motion.div
      custom={index}
      variants={statVariant}
      initial="hidden"
      animate="visible"
      className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-indigo-300/20 rounded-2xl px-5 py-3 shadow-lg shadow-indigo-500/10"
    >
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-500/20">
        <LIcon size={15} className="text-cyan-300" strokeWidth={2} />
      </span>
      <div className="flex flex-col">
        <span className="font-inter text-base font-bold text-white leading-tight">{value}</span>
        <span className="font-inter text-xs text-indigo-200/70 leading-tight">{label}</span>
      </div>
    </motion.div>
  );
}

function HeroSection({ onSubscribeClick }) {
  const SparklesIcon = Icons?.Sparkles || Icons.HelpCircle;
  const ArrowDownIcon = Icons?.ArrowDown || Icons.HelpCircle;

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16"
      aria-label="Hero section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" aria-hidden="true" />
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-1/3 left-0 w-72 h-72 rounded-full bg-violet-600/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={undefined}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col items-center gap-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center gap-8 max-w-3xl"
        >
          <motion.div variants={lineReveal}>
            <span className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold px-4 py-2 rounded-full font-inter tracking-widest uppercase backdrop-blur-sm">
              <SparklesIcon size={12} strokeWidth={2.5} />
              Premium Marketplace · Est. 2024
            </span>
          </motion.div>

          <motion.h1
            variants={lineReveal}
            className="font-inter text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-white"
          >
            Shop Smarter.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              Save Better.
            </span>
          </motion.h1>

          <motion.p
            variants={lineReveal}
            className="font-inter text-base md:text-lg text-indigo-200/70 leading-relaxed max-w-xl"
          >
            Join thousands of premium members unlocking exclusive discounts, priority shipping, and curated products — all in one modern marketplace.
          </motion.p>

          <motion.div
            variants={lineReveal}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <motion.button
              onClick={onSubscribeClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-inter font-bold text-base text-white bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-2xl shadow-indigo-500/40 hover:shadow-indigo-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 transition-all duration-300"
              aria-label="Start premium membership"
            >
              <Icons.Crown size={18} strokeWidth={2} />
              Start Premium — $10/mo
            </motion.button>
            <motion.a
              href="/#products"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-inter font-semibold text-sm text-indigo-200 border border-indigo-400/30 hover:border-indigo-400/60 hover:bg-indigo-500/10 backdrop-blur-sm transition-all duration-300"
            >
              Browse Products
              <ArrowDownIcon size={15} strokeWidth={2} />
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <StatPill icon="Users" label="Active Members" value={`${(fake.memberCount / 1000).toFixed(0)}k+`} index={0} />
          <StatPill icon="Tag" label="Live Deals" value={`${fake.activeDeals}+`} index={1} />
          <StatPill icon="Shield" label="Buyer Protection" value="100%" index={2} />
          <StatPill icon="Truck" label="Free Shipping" value="Always" index={3} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.65, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          <SubscriptionCard onSubscribeClick={onSubscribeClick} />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-indigo-400/40 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-indigo-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function SubscribeModal({ isOpen, onClose }) {
  const [step, setStep] = useState('form');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setStep('form');
      setEmail('');
      setEmailError('');
      setIsLoading(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed) {
      setEmailError('Email is required.');
      return;
    }
    if (!emailRx.test(trimmed)) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmailError('');
    setIsLoading(true);
    await new Promise(res => setTimeout(res, 1600));
    setIsLoading(false);
    setStep('success');
  }, [email]);

  const CrownIcon = Icons?.Crown || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const SparklesIcon = Icons?.Sparkles || Icons.HelpCircle;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="sub-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-900/70 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.div
            key="sub-modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Subscribe to Premium Membership"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-md rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border border-indigo-200/30 dark:border-indigo-500/20 shadow-2xl shadow-indigo-500/20 overflow-hidden">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5 pointer-events-none" />
              <div className="relative p-8 flex flex-col gap-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/30">
                      <CrownIcon size={18} className="text-white" strokeWidth={2} />
                    </span>
                    <div>
                      <h2 className="font-inter text-lg font-bold text-slate-900 dark:text-white leading-tight">Premium Membership</h2>
                      <p className="font-inter text-xs text-slate-500 dark:text-slate-400">$10 / month · Cancel anytime</p>
                    </div>
                  </div>
                  <motion.button
                    onClick={onClose}
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    aria-label="Close subscription modal"
                    className="p-2 rounded-xl text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <XIcon size={18} strokeWidth={2} />
                  </motion.button>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-200/50 dark:via-indigo-700/40 to-transparent" />

                <AnimatePresence mode="wait">
                  {step === 'success' ? (
                    <motion.div
                      key="sub-success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="flex flex-col items-center justify-center gap-4 py-8"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center">
                        <CheckCircleIcon size={34} className="text-emerald-500" strokeWidth={1.75} />
                      </div>
                      <div className="text-center">
                        <p className="font-inter text-lg font-bold text-slate-900 dark:text-white">Welcome to Premium!</p>
                        <p className="font-inter text-sm text-slate-500 dark:text-slate-400 mt-1">Your membership is now active. Enjoy exclusive deals.</p>
                      </div>
                      <motion.button
                        onClick={onClose}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-2 px-6 py-3 rounded-2xl font-inter font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 transition-all duration-200"
                      >
                        Start Exploring
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="sub-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="flex flex-col gap-5"
                    >
                      <div className="flex flex-col gap-2">
                        <label htmlFor="sub-email" className="font-inter text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                          Email Address
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <MailIcon size={15} className="text-slate-400" strokeWidth={2} />
                          </span>
                          <input
                            id="sub-email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={e => { setEmail(e.currentTarget.value); setEmailError(''); }}
                            aria-describedby={emailError ? 'sub-email-error' : undefined}
                            className="w-full rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-indigo-400/20 dark:border-indigo-500/20 pl-11 pr-4 py-3.5 text-sm font-inter text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                        {emailError && (
                          <p id="sub-email-error" className="font-inter text-xs text-rose-500">{emailError}</p>
                        )}
                      </div>

                      <div className="flex items-start gap-2.5 bg-indigo-50/60 dark:bg-indigo-500/10 rounded-xl p-4 border border-indigo-100/60 dark:border-indigo-500/10">
                        <SparklesIcon size={14} className="text-indigo-500 mt-0.5 shrink-0" strokeWidth={2} />
                        <p className="font-inter text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          You&apos;ll be charged <strong className="text-indigo-600 dark:text-indigo-400">$10/month</strong>. Unlock all subscriber discounts, free shipping, and priority support instantly.
                        </p>
                      </div>

                      <motion.button
                        type="submit"
                        disabled={isLoading}
                        whileHover={isLoading ? {} : { scale: 1.03 }}
                        whileTap={isLoading ? {} : { scale: 0.97 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-inter font-bold text-base text-white bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-xl shadow-indigo-500/30 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 transition-all duration-200"
                        aria-label="Confirm subscription"
                      >
                        {isLoading ? (
                          <>
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                            </svg>
                            Activating…
                          </>
                        ) : (
                          <>
                            <CrownIcon size={17} strokeWidth={2} />
                            Activate for $10/mo
                          </>
                        )}
                      </motion.button>

                      <p className="text-center font-inter text-xs text-slate-400 dark:text-slate-500">
                        Secure billing · No hidden fees · Cancel anytime
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function SellButtonSection({ onClick }) {
  return (
    <div id="sell" className="relative w-full bg-gradient-to-br from-slate-50 via-indigo-50/40 to-cyan-50/30">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex flex-col gap-1.5"
        >
          <h3 className="font-inter text-xl font-bold text-slate-900 leading-tight">
            Have something to sell?
          </h3>
          <p className="font-inter text-sm text-slate-500 max-w-xs">
            List your items in seconds. Reach thousands of premium buyers instantly.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
        >
          <SellButton onClick={onClick} />
        </motion.div>
      </div>
    </div>
  );
}

function Home() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [products, setProducts] = useState(() => generateProducts());

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  const handleSubscribeClick = useCallback(() => {
    setSubscribeOpen(true);
  }, []);

  const handleSellSubmit = useCallback(({ name, price, imagePreview }) => {
    const newProduct = {
      id: faker.string.uuid(),
      name,
      category: faker.commerce.department(),
      originalPrice: price,
      image: imagePreview || `https://images.pexels.com/photos/30608591/pexels-photo-30608591.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`,
      rating: parseFloat((faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 })).toFixed(1)),
      reviewCount: faker.number.int({ min: 1, max: 50 }),
    };
    setProducts(prev => [newProduct, ...prev]);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col font-inter bg-white dark:bg-slate-950 transition-colors duration-300">
      <Header onSubscribeClick={handleSubscribeClick} />

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5, ease: 'easeOut' }}
        className="fixed top-20 right-4 md:right-8 z-30"
      >
        <ThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
      </motion.div>

      <main className="flex-1 flex flex-col">
        <HeroSection onSubscribeClick={handleSubscribeClick} />

        <div className="relative">
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-900 to-transparent pointer-events-none z-10" aria-hidden="true" />
        </div>

        <SellButtonSection onClick={() => setSellOpen(true)} />

        <Suspense
          fallback={
            <div className="flex items-center justify-center w-full py-32">
              <div className="flex flex-col items-center gap-4">
                <svg className="animate-spin h-8 w-8 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                <span className="font-inter text-sm text-slate-500">Loading products…</span>
              </div>
            </div>
          }
        >
          <ProductsGrid products={products} />
        </Suspense>
      </main>

      <Footer />

      <SubscribeModal isOpen={subscribeOpen} onClose={() => setSubscribeOpen(false)} />

      <SellYourItemModal
        isOpen={sellOpen}
        onClose={() => setSellOpen(false)}
        onSubmit={handleSellSubmit}
      />
    </div>
  );
}

export default Home;
