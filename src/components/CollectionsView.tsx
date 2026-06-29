import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw, Star, ArrowLeftRight } from 'lucide-react';
import { Product } from '../types';
import { LIFESTYLE_IMAGES } from '../data';
import ProductCard from './ProductCard';

interface CollectionsViewProps {
  products: Product[];
  wishlist: string[];
  onWishlistToggle: (id: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  activeCategory: 'all' | 'skincare' | 'haircare' | 'clothing';
  setActiveCategory: (cat: 'all' | 'skincare' | 'haircare' | 'clothing') => void;
  headerSearchQuery: string;
  setHeaderSearchQuery: (query: string) => void;
}

export default function CollectionsView({
  products,
  wishlist,
  onWishlistToggle,
  onAddToCart,
  onQuickView,
  onSelectProduct,
  activeCategory,
  setActiveCategory,
  headerSearchQuery,
  setHeaderSearchQuery,
}: CollectionsViewProps) {
  const [searchQuery, setSearchQuery] = useState(headerSearchQuery || '');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(80);
  const [minRating, setMinRating] = useState<number>(0);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Synchronize header search query if changed from outside
  useMemo(() => {
    if (headerSearchQuery !== searchQuery) {
      setSearchQuery(headerSearchQuery);
    }
  }, [headerSearchQuery]);

  // Handle Search Input Change
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setHeaderSearchQuery(val); // Sync back to global
  };

  // Reset Filters
  const resetFilters = () => {
    setSearchQuery('');
    setHeaderSearchQuery('');
    setActiveCategory('all');
    setSortBy('featured');
    setMaxPrice(80);
    setMinRating(0);
  };

  // Category Metadata for Banners
  const categoryMeta = {
    all: {
      title: 'The Organic Sanctuary',
      subtitle: 'Complete Herbal Collection',
      desc: 'Browse through our full holistic range of small-batch Ayurvedic skin remedies, hair-revitalizing nectars, and handwoven organic apparel.',
      banner: LIFESTYLE_IMAGES.heroSecondary,
    },
    skincare: {
      title: 'Skin Care Rituals',
      subtitle: 'Ayurvedic Illuminators',
      desc: 'Infuse your cells with steam-distilled Kannauj roses, Kashmiri saffron oils, and cooling wild aloe. Pure, therapeutic, and active.',
      banner: LIFESTYLE_IMAGES.skincareBanner,
    },
    haircare: {
      title: 'Hair Care Elixirs',
      subtitle: 'Root-to-Tip Nourishment',
      desc: 'Classical formulations simmered in heavy copper vessels. Cleanse and oil with organic Bhringraj, Shikakai, and cold-pressed lipids.',
      banner: LIFESTYLE_IMAGES.haircareBanner,
    },
    clothing: {
      title: 'Artisanal Clothing Wear',
      subtitle: 'Timeless Slow Fashion',
      desc: 'Handspun and handwoven Khadi linen and raw cotton robes dyed with organic plant matter. Breathable, hypoallergenic luxury.',
      banner: LIFESTYLE_IMAGES.clothingBanner,
    },
  }[activeCategory];

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category Filter
        if (activeCategory !== 'all' && p.category !== activeCategory) return false;
        // Search Filter
        if (
          searchQuery &&
          !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !p.description.toLowerCase().includes(searchQuery.toLowerCase())
        ) {
          return false;
        }
        // Price Filter
        const price = p.discountPrice || p.price;
        if (price > maxPrice) return false;
        // Rating Filter
        if (p.rating < minRating) return false;

        return true;
      })
      .sort((a, b) => {
        const pA = a.discountPrice || a.price;
        const pB = b.discountPrice || b.price;

        if (sortBy === 'price-low') return pA - pB;
        if (sortBy === 'price-high') return pB - pA;
        if (sortBy === 'rating') return b.rating - a.rating;
        // Default 'featured' sorting (bestseller status and then rating)
        const isBestA = a.isBestSeller ? 1 : 0;
        const isBestB = b.isBestSeller ? 1 : 0;
        if (isBestA !== isBestB) return isBestB - isBestA;
        return b.ratingCount - a.ratingCount;
      });
  }, [products, activeCategory, searchQuery, sortBy, maxPrice, minRating]);

  // Simple Pagination state (we have maximum 12 items, let's paginate by 6 to show pagination)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Reset page to 1 when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery, sortBy, maxPrice, minRating]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  return (
    <div id="collections-view" className="space-y-12">
      {/* Editorial Category Banner */}
      <section className="relative h-60 sm:h-80 flex items-center bg-brand-text rounded-3xl overflow-hidden shadow-sm mx-4 sm:mx-0">
        <div className="absolute inset-0">
          <img
            src={categoryMeta.banner}
            alt={categoryMeta.title}
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-text via-brand-text/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-2xl pl-6 sm:pl-12 pr-6 text-white space-y-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-brand-secondary font-bold">
            {categoryMeta.subtitle}
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight">
            {categoryMeta.title}
          </h1>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
            {categoryMeta.desc}
          </p>
        </div>
      </section>

      {/* Grid Filter and Controls Dashboard */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 space-y-8 bg-white p-6 rounded-2xl border border-brand-primary/5 shadow-sm sticky top-32">
            <div className="flex items-center justify-between pb-4 border-b border-brand-primary/10">
              <h3 className="font-serif text-sm font-bold tracking-wide text-brand-text uppercase flex items-center gap-1.5">
                <SlidersHorizontal className="w-4.5 h-4.5 text-brand-primary" />
                Filter Catalog
              </h3>
              <button
                onClick={resetFilters}
                className="text-[10px] text-brand-primary hover:text-brand-accent transition-colors font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Categories Menu */}
            <div className="space-y-3">
              <h4 className="text-[11px] uppercase tracking-wider font-bold text-brand-text/50">Category</h4>
              <div className="flex flex-col space-y-2">
                {([
                  { id: 'all', label: 'All Collections' },
                  { id: 'skincare', label: 'Skin Care' },
                  { id: 'haircare', label: 'Hair Care' },
                  { id: 'clothing', label: 'Clothing Wear' },
                ] as const).map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`text-left text-xs py-1.5 pl-2 rounded-md transition-colors ${
                      activeCategory === cat.id
                        ? 'bg-brand-primary/10 text-brand-primary font-bold'
                        : 'text-brand-text/75 hover:bg-brand-bg hover:text-brand-primary'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <h4 className="text-[11px] uppercase tracking-wider font-bold text-brand-text/50">Max Price</h4>
                <span className="text-xs font-serif font-bold text-brand-primary">${maxPrice}</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-brand-primary h-1 bg-gray-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-brand-text/40 font-medium">
                <span>$10</span>
                <span>$100</span>
              </div>
            </div>

            {/* Star Rating Filter */}
            <div className="space-y-3">
              <h4 className="text-[11px] uppercase tracking-wider font-bold text-brand-text/50">Minimum Rating</h4>
              <div className="flex flex-col space-y-1.5">
                {[0, 4.5, 4.7, 4.9].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setMinRating(rating)}
                    className={`flex items-center gap-2 text-xs text-left p-1 rounded-md transition-colors ${
                      minRating === rating ? 'bg-brand-accent/15 font-semibold' : 'hover:bg-brand-bg'
                    }`}
                  >
                    <div className="flex items-center gap-0.5 text-brand-accent">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-medium text-brand-text ml-1">
                        {rating === 0 ? 'Any Rating' : `${rating} & Up`}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Grid Area */}
          <div className="lg:col-span-9 space-y-8">
            {/* Search and Sort toolbar */}
            <div className="bg-white border border-brand-primary/5 shadow-sm rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Search input field */}
              <div className="relative w-full sm:max-w-md">
                <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text/40" />
                <input
                  type="text"
                  placeholder="Search pure rosewater, saffron face oil, linen kurtas..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full bg-brand-bg/60 border border-brand-primary/5 rounded-full pl-11 pr-4 py-2.5 text-xs text-brand-text placeholder-brand-text/40 focus:outline-none focus:border-brand-primary focus:bg-white transition-all shadow-inner"
                />
              </div>

              {/* Sort selector dropdown */}
              <div className="flex items-center justify-end gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setShowFiltersMobile(true)}
                  className="lg:hidden flex items-center gap-1.5 px-4.5 py-2.5 rounded-full border border-brand-primary/10 text-xs font-medium text-brand-text hover:bg-brand-primary/5"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>

                <div className="flex items-center gap-2 border border-brand-primary/10 rounded-full px-4 py-2.5 bg-white shadow-sm w-full sm:w-auto justify-between sm:justify-start">
                  <ArrowUpDown className="w-4 h-4 text-brand-primary" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-transparent text-xs font-medium text-brand-text focus:outline-none cursor-pointer pr-4"
                  >
                    <option value="featured">Featured Favorites</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Results Counters */}
            <div className="flex items-center justify-between text-xs text-brand-text/55 px-1">
              <span>
                Showing <b>{paginatedProducts.length}</b> of <b>{filteredProducts.length}</b> natural products
              </span>
              {filteredProducts.length !== products.length && (
                <button
                  onClick={resetFilters}
                  className="text-brand-primary font-bold hover:underline"
                >
                  Clear all active filters
                </button>
              )}
            </div>

            {/* Product Cards Grid */}
            <AnimatePresence mode="popLayout">
              {paginatedProducts.length > 0 ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onWishlistToggle={onWishlistToggle}
                      onAddToCart={onAddToCart}
                      onQuickView={onQuickView}
                      onSelect={onSelectProduct}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white border border-brand-primary/5 rounded-2xl p-16 text-center space-y-4 shadow-sm"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-primary/5 flex items-center justify-center text-brand-primary mx-auto">
                    <SlidersHorizontal className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brand-text">No botanical treasures matched</h3>
                  <p className="text-xs text-brand-text/50 max-w-md mx-auto">
                    We couldn't find any products in our Khadi reserves matching your current search parameters. Try adjusting your filters, sorting, or searching for broader terms.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-6 py-2.5 rounded-full bg-brand-primary hover:bg-brand-primary/90 text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Show All Collections
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2.5 border-t border-brand-primary/5 pt-10">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((c) => Math.max(c - 1, 1))}
                  className="w-10 h-10 rounded-full border border-brand-primary/10 flex items-center justify-center text-sm font-semibold hover:border-brand-primary hover:text-brand-primary transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  ←
                </button>
                {[...Array(totalPages)].map((_, index) => {
                  const pageNum = index + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        currentPage === pageNum
                          ? 'bg-brand-primary text-white'
                          : 'border border-brand-primary/10 hover:border-brand-primary text-brand-text/75'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((c) => Math.min(c + 1, totalPages))}
                  className="w-10 h-10 rounded-full border border-brand-primary/10 flex items-center justify-center text-sm font-semibold hover:border-brand-primary hover:text-brand-primary transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {showFiltersMobile && (
          <div className="fixed inset-0 z-50 lg:hidden" id="mobile-filter-drawer">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFiltersMobile(false)}
              className="absolute inset-0 bg-brand-text"
            />
            {/* Drawer Body */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute inset-y-0 left-0 w-full max-w-xs bg-brand-bg shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between pb-4 border-b border-brand-primary/10">
                  <h3 className="font-serif text-sm font-bold tracking-wide text-brand-text uppercase flex items-center gap-1.5">
                    <SlidersHorizontal className="w-4.5 h-4.5 text-brand-primary" />
                    Filters
                  </h3>
                  <button
                    onClick={() => setShowFiltersMobile(false)}
                    className="p-1.5 rounded-full hover:bg-brand-primary/10 text-brand-text"
                  >
                    ✕
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-3">
                  <h4 className="text-[11px] uppercase tracking-wider font-bold text-brand-text/50">Category</h4>
                  <div className="flex flex-col space-y-2">
                    {([
                      { id: 'all', label: 'All Collections' },
                      { id: 'skincare', label: 'Skin Care' },
                      { id: 'haircare', label: 'Hair Care' },
                      { id: 'clothing', label: 'Clothing Wear' },
                    ] as const).map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setShowFiltersMobile(false);
                        }}
                        className={`text-left text-xs py-2 px-3 rounded-md transition-colors ${
                          activeCategory === cat.id
                            ? 'bg-brand-primary/10 text-brand-primary font-bold'
                            : 'text-brand-text/75 hover:bg-brand-bg'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="space-y-3">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-[11px] uppercase tracking-wider font-bold text-brand-text/50">Max Price</h4>
                    <span className="text-xs font-serif font-bold text-brand-primary">${maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-brand-primary h-1 bg-gray-100 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Star rating */}
                <div className="space-y-3">
                  <h4 className="text-[11px] uppercase tracking-wider font-bold text-brand-text/50">Minimum Rating</h4>
                  <div className="flex flex-col space-y-2">
                    {[0, 4.5, 4.7, 4.9].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => {
                          setMinRating(rating);
                          setShowFiltersMobile(false);
                        }}
                        className={`flex items-center gap-2 text-xs text-left p-2 rounded-md transition-colors ${
                          minRating === rating ? 'bg-brand-accent/15 font-semibold' : 'hover:bg-brand-bg'
                        }`}
                      >
                        <div className="flex items-center gap-0.5 text-brand-accent">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="font-medium text-brand-text ml-1">
                            {rating === 0 ? 'Any Rating' : `${rating} & Up`}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-brand-primary/10 pt-4 flex gap-3">
                <button
                  onClick={() => {
                    resetFilters();
                    setShowFiltersMobile(false);
                  }}
                  className="w-full py-2.5 rounded-full border border-brand-primary/10 text-brand-text text-xs font-semibold"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="w-full py-2.5 rounded-full bg-brand-primary text-white text-xs font-semibold"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
