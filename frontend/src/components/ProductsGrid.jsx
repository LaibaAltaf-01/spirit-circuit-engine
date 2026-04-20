import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';

const generateProducts = () =>
  Array.from({ length: 9 }, (_, __i) => ({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    category: faker.commerce.department(),
    originalPrice: parseFloat(faker.commerce.price({ min: 80, max: 400 })),
    image: `img{{premium ${faker.commerce.department()} product minimal white background}}`,
    rating: parseFloat((faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 })).toFixed(1)),
    reviewCount: faker.number.int({ min: 12, max: 340 }),
  }));

const DISCOUNT = 0.10;

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.07,
      duration: 0.45,
      ease: 'easeOut',
    },
  }),
};

function StarRating({ rating }) {
  const StarIcon = Icons?.['Star'] || Icons.HelpCircle;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          key={i}
          size={12}
          className={
            i < Math.round(rating)
              ? 'text-amber-400 fill-amber-400'
              : 'text-slate-300 fill-slate-200'
          }
        />
      ))}
      <span className="text-xs text-slate-400 ml-1 font-inter">{rating}</span>
    </div>
  );
}

function ProductCard({ product, index }) {
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const discountedPrice = (product.originalPrice * (1 - DISCOUNT)).toFixed(2);

  const ShoppingCartIcon = Icons?.['ShoppingCart'] || Icons.HelpCircle;
  const CheckIcon = Icons?.['Check'] || Icons.HelpCircle;
  const TagIcon = Icons?.['Tag'] || Icons.HelpCircle;

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative rounded-2xl bg-white/80 backdrop-blur-sm border border-indigo-100/80 shadow-xl shadow-indigo-100/30 overflow-hidden flex flex-col cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-50 to-indigo-50/60 aspect-[2/1]">
        <img
          src={imgError ? 'https://placehold.co/600x300/e0e7ff/6366f1?text=Product' : product.image}
          alt={product.name}
          onError={(_e) => { setImgError(true); }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 bg-emerald-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-md shadow-emerald-200/60 font-inter">
            <TagIcon size={10} />
            10% OFF
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-indigo-400 uppercase tracking-wider font-inter truncate">
              {product.category}
            </p>
            <h3 className="mt-0.5 text-sm font-semibold text-slate-800 leading-snug line-clamp-2 font-inter">
              {product.name}
            </h3>
          </div>
          <span className="shrink-0 inline-flex items-center bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm shadow-indigo-300/40 font-inter whitespace-nowrap">
            Subscriber Deal
          </span>
        </div>

        <StarRating rating={product.rating} />

        <div className="flex items-center gap-2 mt-auto">
          <span className="text-base font-bold text-emerald-500 font-inter drop-shadow-sm">
            ${discountedPrice}
          </span>
          <span className="text-sm text-rose-400 line-through font-inter">
            ${product.originalPrice.toFixed(2)}
          </span>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleAdd}
          aria-label={added ? 'Added to cart' : 'Add to cart'}
          className={
            `w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold font-inter transition-all duration-300 shadow-sm ${
              added
                ? 'bg-emerald-500 text-white shadow-emerald-200/60'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200/60 group-hover:shadow-indigo-300/80'
            }`
          }
        >
          {added ? (
            <>
              <CheckIcon size={15} />
              Added!
            </>
          ) : (
            <>
              <ShoppingCartIcon size={15} />
              Add to Cart
            </>
          )}
        </motion.button>
      </div>

      <div className="absolute inset-0 rounded-2xl ring-2 ring-indigo-400/0 group-hover:ring-indigo-400/40 transition-all duration-300 pointer-events-none" />
    </motion.div>
  );
}

function ProductsGrid({ products: propProducts }) {
  const [products] = useState(() => propProducts && propProducts.length > 0 ? propProducts : generateProducts());

  const GridIcon = Icons?.['LayoutGrid'] || Icons.HelpCircle;

  return (
    <section
      id="products"
      className="relative w-full py-20 px-4 md:px-8 lg:px-12 bg-gradient-to-br from-slate-50 via-indigo-50/40 to-cyan-50/30"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={undefined}
        aria-hidden="true"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-100/80 backdrop-blur-sm text-indigo-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-3 font-inter">
              <GridIcon size={12} />
              Featured Products
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight font-inter">
              Subscriber
              <span className="text-indigo-600"> Exclusive</span> Deals
            </h2>
            <p className="mt-2 text-sm text-slate-500 font-inter max-w-md">
              Premium members enjoy 10% off every item. Upgrade your membership to unlock all savings.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-indigo-100 rounded-2xl px-4 py-3 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-slate-600 font-inter">{products.length} Products Live</span>
          </div>
        </motion.div>

        <div className="relative rounded-2xl bg-white/30 backdrop-blur-sm border border-indigo-100/60 shadow-2xl shadow-indigo-100/20 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductsGrid;