import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } },
};

const panelVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.38, ease: 'easeOut' } },
  exit: { x: '100%', opacity: 0, transition: { duration: 0.28, ease: 'easeIn' } },
};

const INITIAL_FORM = { name: '', price: '', imageFile: null, imagePreview: '' };

const INITIAL_ERRORS = { name: '', price: '', image: '' };

export default function SellYourItemModal({ isOpen, onClose, onSubmit }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef(null);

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

  useEffect(() => {
    if (!isOpen) {
      setForm(INITIAL_FORM);
      setErrors(INITIAL_ERRORS);
      setIsSubmitting(false);
      setIsSuccess(false);
      setIsDragging(false);
    }
  }, [isOpen]);

  const validate = useCallback(() => {
    const next = { name: '', price: '', image: '' };
    let valid = true;
    if (!form.name.trim()) {
      next.name = 'Item name is required.';
      valid = false;
    } else if (form.name.trim().length < 3) {
      next.name = 'Name must be at least 3 characters.';
      valid = false;
    }
    const priceNum = parseFloat(form.price);
    if (!form.price) {
      next.price = 'Price is required.';
      valid = false;
    } else if (isNaN(priceNum) || priceNum <= 0) {
      next.price = 'Enter a valid price greater than 0.';
      valid = false;
    }
    if (!form.imageFile) {
      next.image = 'Please upload a product image.';
      valid = false;
    }
    setErrors(next);
    return valid;
  }, [form]);

  const handleField = useCallback((field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  }, []);

  const processFile = useCallback((file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors(prev => ({ ...prev, image: 'Only image files are accepted.' }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, image: 'Image must be under 5 MB.' }));
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm(prev => ({ ...prev, imageFile: file, imagePreview: ev.target?.result ?? '' }));
      setErrors(prev => ({ ...prev, image: '' }));
    };
    reader.readAsDataURL(file);
  }, []);

  const handleFileChange = useCallback((e) => {
    const file = e.currentTarget.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const removeImage = useCallback(() => {
    setForm(prev => ({ ...prev, imageFile: null, imagePreview: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise(res => setTimeout(res, 1400));
    setIsSubmitting(false);
    setIsSuccess(true);
    if (onSubmit) {
      onSubmit({ name: form.name.trim(), price: parseFloat(form.price), imagePreview: form.imagePreview });
    }
    await new Promise(res => setTimeout(res, 1200));
    onClose();
  }, [validate, form, onSubmit, onClose]);

  const UploadIcon = Icons?.Upload ?? Icons.HelpCircle;
  const XIcon = Icons?.X ?? Icons.HelpCircle;
  const ImageIcon = Icons?.Image ?? Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle ?? Icons.HelpCircle;
  const Trash2Icon = Icons?.Trash2 ?? Icons.HelpCircle;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            key="panel"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Sell Your Item"
            className="fixed top-0 right-0 z-40 h-full w-full max-w-sm flex flex-col bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border-l border-indigo-200/30 dark:border-indigo-500/20 shadow-2xl overflow-y-auto"
          >
            <div className="px-8 py-10 flex flex-col flex-1 gap-8">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-inter">
                    Sell Your Item
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-inter">
                    List your product in seconds.
                  </p>
                </div>
                <motion.button
                  onClick={onClose}
                  aria-label="Close modal"
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="mt-0.5 p-2 rounded-xl text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <XIcon size={20} strokeWidth={2} />
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex flex-col items-center justify-center flex-1 gap-4 py-16"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center">
                      <CheckCircleIcon size={34} className="text-emerald-500" strokeWidth={1.75} />
                    </div>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white font-inter text-center">
                      Item listed successfully!
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-inter text-center">
                      Your product is now live on the marketplace.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-6 flex-1"
                  >
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="item-name"
                        className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 font-inter"
                      >
                        Item Name
                      </label>
                      <input
                        id="item-name"
                        type="text"
                        placeholder="e.g. Vintage Leather Jacket"
                        value={form.name}
                        onChange={e => handleField('name', e.currentTarget.value)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className="w-full rounded-lg bg-slate-50/80 dark:bg-slate-800/60 border border-indigo-400/20 dark:border-indigo-500/20 px-4 py-3.5 text-sm font-inter text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 focus:border-transparent backdrop-blur-sm transition-all duration-200"
                      />
                      {errors.name && (
                        <p id="name-error" className="text-xs text-rose-500 font-inter mt-0.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="item-price"
                        className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 font-inter"
                      >
                        Price
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-sm font-semibold font-inter pointer-events-none select-none">
                          $
                        </span>
                        <input
                          id="item-price"
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          value={form.price}
                          onChange={e => handleField('price', e.currentTarget.value)}
                          aria-describedby={errors.price ? 'price-error' : undefined}
                          className="w-full rounded-lg bg-slate-50/80 dark:bg-slate-800/60 border border-indigo-400/20 dark:border-indigo-500/20 pl-8 pr-4 py-3.5 text-sm font-inter text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 focus:border-transparent backdrop-blur-sm transition-all duration-200"
                        />
                      </div>
                      {errors.price && (
                        <p id="price-error" className="text-xs text-rose-500 font-inter mt-0.5">
                          {errors.price}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 font-inter">
                        Product Image
                      </label>
                      {form.imagePreview ? (
                        <div className="relative rounded-2xl overflow-hidden border border-indigo-400/20 dark:border-indigo-500/20 bg-slate-50/80 dark:bg-slate-800/60">
                          <img
                            src={form.imagePreview}
                            alt="Product preview"
                            onError={e => { e.currentTarget.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Preview'; }}
                            className="w-full h-48 object-cover"
                          />
                          <button
                            type="button"
                            onClick={removeImage}
                            aria-label="Remove image"
                            className="absolute top-3 right-3 p-2 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors duration-200 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                          >
                            <Trash2Icon size={15} strokeWidth={2} />
                          </button>
                        </div>
                      ) : (
                        <motion.div
                          onClick={() => fileInputRef.current?.click()}
                          onDrop={handleDrop}
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          animate={isDragging ? { scale: 1.02 } : { scale: 1 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          role="button"
                          tabIndex={0}
                          aria-label="Upload product image"
                          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
                          className={`cursor-pointer rounded-2xl border-2 border-dashed px-6 py-10 flex flex-col items-center justify-center gap-3 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                            isDragging
                              ? 'border-indigo-400 bg-indigo-50/80 dark:bg-indigo-500/10'
                              : 'border-indigo-300/40 dark:border-indigo-500/20 bg-slate-50/60 dark:bg-slate-800/40 hover:border-indigo-400/60 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/5'
                          }`}
                        >
                          <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center">
                            {isDragging ? (
                              <ImageIcon size={22} className="text-indigo-500" strokeWidth={1.75} />
                            ) : (
                              <UploadIcon size={22} className="text-indigo-400" strokeWidth={1.75} />
                            )}
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 font-inter">
                              {isDragging ? 'Drop it here' : 'Drag & drop or click to upload'}
                            </p>
                            <p className="text-xs text-slate-400 dark:text-slate-500 font-inter mt-1">
                              PNG, JPG, WEBP — max 5 MB
                            </p>
                          </div>
                        </motion.div>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        aria-hidden="true"
                        tabIndex={-1}
                      />
                      {errors.image && (
                        <p className="text-xs text-rose-500 font-inter mt-0.5">
                          {errors.image}
                        </p>
                      )}
                    </div>

                    <div className="mt-auto pt-2">
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={isSubmitting ? {} : { scale: 1.025, boxShadow: '0 0 32px 0 rgba(99,102,241,0.35)' }}
                        whileTap={isSubmitting ? {} : { scale: 0.975 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="w-full py-4 px-8 rounded-xl font-semibold text-sm text-white font-inter bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-500 hover:to-violet-600 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 transition-all duration-200 flex items-center justify-center gap-2.5"
                      >
                        {isSubmitting ? (
                          <>
                            <svg
                              className="animate-spin h-4 w-4 text-white"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                            </svg>
                            Listing Item…
                          </>
                        ) : (
                          'Submit Listing'
                        )}
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
