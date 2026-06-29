import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Shield, RefreshCw, ShoppingCart, Heart, Minus, Plus, ChevronDown, Check, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product, Review, ActivePage } from '../types';
import ProductCard from './ProductCard';

interface ProductDetailsViewProps {
  product: Product;
  allProducts: Product[];
  wishlist: string[];
  onWishlistToggle: (id: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  setActivePage: (page: ActivePage) => void;
  onSelectProduct: (product: Product) => void;
}

export default function ProductDetailsView({
  product,
  allProducts,
  wishlist,
  onWishlistToggle,
  onAddToCart,
  setActivePage,
  onSelectProduct,
}: ProductDetailsViewProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [slideDirection, setSlideDirection] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'benefits' | 'directions'>('description');

  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleNextImage = () => {
    setSlideDirection(1);
    setActiveImageIdx((prev) => (prev + 1) % product.images.length);
    setIsZoomed(false);
  };

  const handlePrevImage = () => {
    setSlideDirection(-1);
    setActiveImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
    setIsZoomed(false);
  };

  const handleThumbnailClick = (idx: number) => {
    setSlideDirection(idx > activeImageIdx ? 1 : -1);
    setActiveImageIdx(idx);
    setIsZoomed(false);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 }
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 }
      }
    })
  };
  
  // Custom reviews list that can be updated client-side for immediate feedback
  const [localReviews, setLocalReviews] = useState<Review[]>(product.reviews);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  // Sync reviews when product changes
  useMemo(() => {
    setLocalReviews(product.reviews);
    setActiveImageIdx(0);
    setQuantity(1);
    setActiveTab('description');
  }, [product]);

  const isDiscounted = !!product.discountPrice;
  const currentPrice = product.discountPrice || product.price;
  const isWishlisted = wishlist.includes(product.id);

  // Calculate Average Rating dynamically
  const averageRating = useMemo(() => {
    if (localReviews.length === 0) return 0;
    const total = localReviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((total / localReviews.length).toFixed(1));
  }, [localReviews]);

  // Related Products logic (same category, exclude current)
  const relatedProducts = useMemo(() => {
    return allProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [allProducts, product]);

  const handleQuantityChange = (type: 'inc' | 'dec') => {
    if (type === 'inc') {
      setQuantity((q) => Math.min(q + 1, 10));
    } else {
      setQuantity((q) => Math.max(q - 1, 1));
    }
  };

  const handleBuyNow = () => {
    onAddToCart(product, quantity);
    setActivePage('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;

    setIsSubmittingReview(true);
    
    // Simulate slight API network delay for luxury feel
    setTimeout(() => {
      const newReview: Review = {
        id: `rev-custom-${Date.now()}`,
        userName: newReviewName,
        rating: newReviewRating,
        comment: newReviewComment,
        date: new Date().toISOString().split('T')[0],
      };

      setLocalReviews((prev) => [newReview, ...prev]);
      setNewReviewName('');
      setNewReviewRating(5);
      setNewReviewComment('');
      setIsSubmittingReview(false);
      alert('Your classical beauty review has been successfully submitted and vetted by our botanists!');
    }, 600);
  };

  return (
    <div id="product-details-view" className="space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb Navigation */}
      <nav className="text-xs text-brand-text/50 font-medium flex items-center gap-2">
        <button onClick={() => setActivePage('home')} className="hover:text-brand-primary">Home</button>
        <span>/</span>
        <button
          onClick={() => {
            setActivePage('collections');
          }}
          className="hover:text-brand-primary capitalize"
        >
          {product.category === 'skincare' ? 'Skin Care' : product.category === 'haircare' ? 'Hair Care' : 'Clothing Wear'}
        </button>
        <span>/</span>
        <span className="text-brand-text truncate font-semibold">{product.name}</span>
      </nav>

      {/* Main Column Grid (Images on left, Specs on right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Image Gallery Stage */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
          {/* Thumbnails (Vertical on desktop/tablet, horizontal on mobile) */}
          <div className="sm:col-span-2 order-2 sm:order-1 flex sm:flex-col gap-3 overflow-x-auto sm:overflow-x-visible">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => handleThumbnailClick(idx)}
                className={`relative aspect-square rounded-xl overflow-hidden bg-brand-bg/50 border flex-shrink-0 w-16 sm:w-auto cursor-pointer focus:outline-none transition-all ${
                  activeImageIdx === idx
                    ? 'border-brand-primary shadow-sm scale-95 ring-1 ring-brand-primary'
                    : 'border-transparent hover:border-brand-primary/20'
                }`}
              >
                <img
                  src={img}
                  alt={`Product detail thumbnail ${idx}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

          {/* Large Primary Stage with Smooth Image Slider Carousel */}
          <div className="sm:col-span-10 order-1 sm:order-2 relative bg-brand-bg/40 border border-brand-primary/5 rounded-2xl overflow-hidden aspect-square shadow-inner group">
            <div 
              className={`absolute inset-0 z-0 ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => {
                setIsZoomed(false);
                setZoomPos({ x: 50, y: 50 });
              }}
            >
              <AnimatePresence initial={false} custom={slideDirection}>
                <motion.img
                  key={activeImageIdx}
                  custom={slideDirection}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  src={product.images[activeImageIdx]}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                  style={{
                    transformOrigin: isZoomed ? `${zoomPos.x}% ${zoomPos.y}%` : 'center',
                    transform: isZoomed ? 'scale(2.2)' : 'scale(1)',
                    transition: isZoomed ? 'transform 0.05s ease-out' : 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                  }}
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
            </div>

            {/* Hover to Zoom texture indicator */}
            <div className={`absolute bottom-4 right-4 z-10 px-2.5 py-1 text-[10px] font-medium tracking-wider text-brand-text/80 bg-white/70 backdrop-blur-sm rounded-md border border-brand-primary/5 pointer-events-none transition-all duration-300 ${isZoomed ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
              🔍 Hover to zoom texture
            </div>

            {/* Bestseller Badge */}
            {product.isBestSeller && (
              <span className="absolute top-4 left-4 z-10 px-3 py-1 text-[9px] uppercase tracking-widest font-semibold bg-brand-primary text-white rounded-full shadow-md">
                Bestseller
              </span>
            )}

            {/* Slider Controls (Chevron buttons) */}
            {product.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-brand-primary flex items-center justify-center shadow-md border border-brand-primary/5 hover:scale-105 transition-all opacity-0 group-hover:opacity-100 cursor-pointer focus:outline-none"
                  aria-label="Previous Product Image"
                  id="product-slider-prev-btn"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-brand-primary flex items-center justify-center shadow-md border border-brand-primary/5 hover:scale-105 transition-all opacity-0 group-hover:opacity-100 cursor-pointer focus:outline-none"
                  aria-label="Next Product Image"
                  id="product-slider-next-btn"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Dots Indicator Overlay */}
                <div className="absolute bottom-4 left-0 right-0 z-10 flex items-center justify-center gap-1.5">
                  {product.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleThumbnailClick(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                        activeImageIdx === idx ? 'w-5 bg-brand-primary' : 'w-1.5 bg-brand-primary/30 hover:bg-brand-primary/50'
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                      id={`product-slider-dot-${idx}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Column: core purchase details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-primary font-bold">
              {product.category === 'skincare' ? 'Skin Care Care' : product.category === 'haircare' ? 'Hair Care Care' : 'Clothing Wear'}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-text leading-snug">
              {product.name}
            </h1>
            
            {/* Rating Summary */}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center text-brand-accent">
                {[...Array(5)].map((_, sIdx) => (
                  <Star
                    key={sIdx}
                    className={`w-4 h-4 ${
                      sIdx < Math.floor(averageRating) ? 'fill-current' : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-brand-text/80">{averageRating} out of 5</span>
              <span className="text-xs text-brand-text/40">•</span>
              <a href="#reviews-anchor" className="text-xs text-brand-primary hover:underline font-semibold">
                {localReviews.length} Verified Reviews
              </a>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="bg-brand-primary/5 border border-brand-primary/10 rounded-2xl p-4.5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-brand-text/50 uppercase tracking-wider block">Price Details</span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-primary">
                  ${currentPrice.toFixed(2)}
                </span>
                {isDiscounted && (
                  <span className="text-xs sm:text-sm text-brand-text/40 line-through">
                    ${product.price.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
            {isDiscounted && (
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-accent/20 text-brand-text">
                Save ${(product.price - product.discountPrice!).toFixed(2)}
              </span>
            )}
          </div>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-brand-text/70 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Bullet Attributes list */}
          <div className="grid grid-cols-2 gap-3.5 bg-white border border-brand-primary/5 p-4 rounded-xl">
            {(product.features || ['Natural Ingredients', 'Eco-Friendly', 'Cruelty-Free', 'Made in India']).map((f, index) => (
              <div key={index} className="flex items-center gap-2 text-xs text-brand-text/75">
                <div className="w-5 h-5 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Check className="w-3 h-3 stroke-[3px]" />
                </div>
                <span className="font-medium">{f}</span>
              </div>
            ))}
          </div>

          {/* Purchase Actions panel */}
          <div className="space-y-4 border-t border-brand-primary/10 pt-6">
            <div className="flex items-center gap-4">
              {/* Quantity Selector */}
              <div className="flex items-center border border-brand-primary/25 rounded-full overflow-hidden bg-white h-12 shadow-sm">
                <button
                  onClick={() => handleQuantityChange('dec')}
                  className="px-4 py-2 hover:bg-brand-primary/5 text-brand-text/80 transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 font-semibold text-sm text-brand-text w-10 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange('inc')}
                  className="px-4 py-2 hover:bg-brand-primary/5 text-brand-text/80 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={() => onAddToCart(product, quantity)}
                className="flex-grow bg-white hover:bg-brand-bg text-brand-primary border-2 border-brand-primary hover:border-brand-accent transition-all h-12 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                id="add-to-cart-detail-btn"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Buy Now button */}
              <button
                onClick={handleBuyNow}
                className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white h-12 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
                id="buy-now-detail-btn"
              >
                <span>Instant Buy Now</span>
              </button>

              {/* Wishlist toggle */}
              <button
                onClick={() => onWishlistToggle(product.id)}
                className={`w-12 h-12 rounded-full border border-brand-primary/20 flex items-center justify-center transition-all cursor-pointer ${
                  isWishlisted ? 'bg-red-50 text-red-500 border-red-200' : 'bg-white hover:bg-brand-primary/5 text-brand-text'
                }`}
                title="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Secure Assurances */}
          <div className="flex items-center justify-around text-[10px] text-brand-text/45 font-medium border-t border-brand-primary/5 pt-5">
            <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-brand-primary" /> Classical Authenticity</span>
            <span className="flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5 text-brand-primary" /> Clean Sourced Ingredients</span>
          </div>
        </div>
      </section>

      {/* Ayurvedic Accordion / Tab Sheets */}
      <section className="bg-white border border-brand-primary/5 rounded-2xl shadow-sm p-6 sm:p-8">
        <div className="flex border-b border-brand-primary/10 pb-1.5 overflow-x-auto gap-4 sm:gap-8">
          {([
            { id: 'description', label: 'Therapeutic Description' },
            { id: 'ingredients', label: 'Sacred Ingredients' },
            { id: 'benefits', label: 'Botanical Benefits' },
            { id: 'directions', label: 'Directions for Use' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3.5 text-xs sm:text-sm font-bold tracking-wide relative focus:outline-none cursor-pointer flex-shrink-0 transition-colors ${
                activeTab === tab.id ? 'text-brand-primary' : 'text-brand-text/40 hover:text-brand-text/70'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="detailTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        <div className="pt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="text-xs sm:text-sm text-brand-text/75 leading-relaxed font-light"
            >
              {activeTab === 'description' && (
                <div className="space-y-4">
                  <p>{product.description}</p>
                  <p className="italic text-brand-primary text-xs font-semibold">
                    * Authenticated classical Ayurvedic recipe crafted specifically to balance skin and hair cellular health naturally.
                  </p>
                </div>
              )}

              {activeTab === 'ingredients' && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(product.ingredients || ['Fresh Aloe Vera extract', 'Wild Tulsi Leaf', 'Vegetable Glycerin', 'Sandalwood scent']).map((ing, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0" />
                      <span className="font-medium text-brand-text/90">{ing}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'benefits' && (
                <ul className="space-y-3.5">
                  {(product.benefits || ['Stimulates organic cell vitality', 'Reduces oxidative stress on skin layers', 'Calms inflammatory redness']).map((ben, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <div className="p-0.5 rounded-full bg-brand-primary/10 text-brand-primary mt-0.5">
                        <Check className="w-3 h-3 stroke-[3px]" />
                      </div>
                      <span className="font-light text-brand-text/85">{ben}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'directions' && (
                <ol className="space-y-4">
                  {(product.directions || ['Apply small amount onto clean surface.', 'Massage in upward circles.', 'Rinse or leave as directed.']).map((dir, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="w-6 h-6 rounded-full bg-brand-primary/15 text-brand-primary font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="font-light text-brand-text/80">{dir}</span>
                    </li>
                  ))}
                </ol>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Customer Reviews Board */}
      <section className="scroll-mt-32 border-t border-brand-primary/10 pt-16" id="reviews-anchor">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Reviews aggregate and input */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-text">Patron Feedback</h3>
              <p className="text-xs text-brand-text/55">
                Read classical testimonies, ratings, and genuine reactions posted by verified organic users.
              </p>
            </div>

            {/* Custom Interactive Review form */}
            <form onSubmit={handleAddReview} className="bg-[#FAF8F2] border border-brand-primary/10 rounded-2xl p-6 space-y-4 shadow-inner">
              <h4 className="text-xs uppercase tracking-wider font-bold text-brand-primary mb-1">Write your testimony</h4>
              
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-brand-text/50">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Shreya Iyer"
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  className="w-full bg-white border border-brand-primary/10 rounded-lg px-3.5 py-2 text-xs text-brand-text focus:outline-none focus:border-brand-primary shadow-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Your Rating</label>
                <div className="flex gap-1 text-brand-accent">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      type="button"
                      key={val}
                      onClick={() => setNewReviewRating(val)}
                      className="p-1 cursor-pointer focus:outline-none hover:scale-110 transition-transform"
                    >
                      <Star className={`w-5.5 h-5.5 ${val <= newReviewRating ? 'fill-current' : 'text-gray-200'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-brand-text/50">Your Commentary</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your tactile skincare experience, scent impressions, or textile comments..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="w-full bg-white border border-brand-primary/10 rounded-lg px-3.5 py-2.5 text-xs text-brand-text focus:outline-none focus:border-brand-primary shadow-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingReview}
                className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                {isSubmittingReview ? (
                  <span>Vetting Submission...</span>
                ) : (
                  <>
                    <span>Submit Testimony</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Reviews List */}
          <div className="lg:col-span-7 space-y-6 max-h-[600px] overflow-y-auto pr-2">
            <AnimatePresence initial={false}>
              {localReviews.length > 0 ? (
                localReviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-brand-primary/5 p-5 rounded-xl shadow-sm space-y-3"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-brand-primary/10 font-bold text-xs text-brand-primary flex items-center justify-center">
                          {rev.userName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-brand-text">{rev.userName}</h4>
                          <span className="text-[9px] text-brand-text/40">{rev.date}</span>
                        </div>
                      </div>
                      <div className="flex gap-0.5 text-brand-accent">
                        {[...Array(5)].map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className={`w-3.5 h-3.5 ${
                              sIdx < rev.rating ? 'fill-current' : 'text-gray-100'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-brand-text/75 leading-relaxed italic font-light pl-1">
                      "{rev.comment}"
                    </p>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 text-brand-text/40">
                  Be the first to share your beautiful testimony for this Ayurvedic formulation!
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-brand-primary/10 pt-16">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold">Related Potions</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-text">Complementary Solutions</h2>
            <div className="w-10 h-0.5 bg-brand-accent mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isWishlisted={wishlist.includes(p.id)}
                onWishlistToggle={onWishlistToggle}
                onAddToCart={onAddToCart}
                onQuickView={() => {}} // Simple details select
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
