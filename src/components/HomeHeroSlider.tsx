import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { LIFESTYLE_IMAGES } from '../data';

interface HomeHeroSliderProps {
  onNavigateToCategory: (catId: 'all' | 'skincare' | 'haircare' | 'clothing') => void;
}

const SLIDES = [
  {
    id: 'skincare',
    title: "Nature’s Purity, Crafted for You",
    subtitle: "Experience the timeless glow of steam-distilled Kashmiri Saffron & pure cold-pressed botanical oils.",
    image: LIFESTYLE_IMAGES.heroBg,
    tagline: "Sustainably Handcrafted in India",
    primaryCTA: "Shop Skincare",
    category: "skincare" as const,
  },
  {
    id: 'haircare',
    title: "Timeless Hair Rituals",
    subtitle: "Awaken scalp follicles and restore natural dark sheen with certified organic Bhringraj and cold-pressed Sesame seeds.",
    image: LIFESTYLE_IMAGES.haircareBanner,
    tagline: "Deep Ayurvedic Root Nourishment",
    primaryCTA: "Shop Haircare",
    category: "haircare" as const,
  },
  {
    id: 'clothing',
    title: "Authentic Slow Handlooms",
    subtitle: "Breathe effortlessly in hand-spun long-staple cottons and flax linens hand-woven with love in rural villages.",
    image: LIFESTYLE_IMAGES.clothingBanner,
    tagline: "Eco-Positive Comfort Wear",
    primaryCTA: "Shop Clothing",
    category: "clothing" as const,
  }
];

export default function HomeHeroSlider({ onNavigateToCategory }: HomeHeroSliderProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const slideNext = () => {
    setDirection(1);
    setCurrentIdx((prev) => (prev + 1) % SLIDES.length);
  };

  const slidePrev = () => {
    setDirection(-1);
    setCurrentIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const selectSlide = (idx: number) => {
    setDirection(idx > currentIdx ? 1 : -1);
    setCurrentIdx(idx);
  };

  // Autoplay functionality
  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        slideNext();
      }, 6000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isHovered, currentIdx]);

  // Motion variants for smooth sliding
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.05,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.6 },
        scale: { duration: 0.8 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
      },
    }),
  };

  const activeSlide = SLIDES[currentIdx];

  return (
    <section 
      className="relative h-[85vh] min-h-[550px] flex items-center overflow-hidden bg-brand-text select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id="home-hero-carousel"
    >
      {/* Background Slides with AnimatePresence */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIdx}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              className="w-full h-full object-cover opacity-40 scale-100"
              referrerPolicy="no-referrer"
            />
            {/* Elegant double-gradient overlay for text legibility and rich branding */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-text via-brand-text/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-text/50 via-transparent to-brand-text/20" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-white">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Tagline Badge */}
              <div className="flex items-center gap-2">
                <span className="w-10 h-0.5 bg-brand-accent inline-block animate-pulse" />
                <span className="text-xs uppercase tracking-[0.3em] text-brand-secondary font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
                  {activeSlide.tagline}
                </span>
              </div>

              {/* Title with Custom Serif Typography */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6.5xl font-extrabold leading-[1.1] tracking-tight">
                {activeSlide.title.split(', ').map((part, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && <br />}
                    {index === 1 ? (
                      <span className="text-brand-secondary italic font-normal">{part}</span>
                    ) : (
                      part
                    )}
                  </React.Fragment>
                ))}
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light">
                {activeSlide.subtitle}
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => onNavigateToCategory(activeSlide.category)}
                  className="px-8 py-4 rounded-sm bg-brand-primary hover:bg-[#3d633e] text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-primary/20 cursor-pointer"
                  id={`hero-cta-btn-${activeSlide.id}`}
                >
                  <span>{activeSlide.primaryCTA}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigateToCategory('all')}
                  className="px-8 py-4 rounded-sm bg-transparent hover:bg-white/10 text-white border border-white/20 font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="hero-explore-all-btn"
                >
                  <span>Explore All Products</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={slidePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-brand-text/30 hover:bg-brand-primary/80 text-white flex items-center justify-center backdrop-blur-sm border border-white/10 hover:border-brand-primary/20 transition-all cursor-pointer shadow-md focus:outline-none hidden sm:flex"
        aria-label="Previous Slide"
        id="hero-slider-prev-btn"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={slideNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-brand-text/30 hover:bg-brand-primary/80 text-white flex items-center justify-center backdrop-blur-sm border border-white/10 hover:border-brand-primary/20 transition-all cursor-pointer shadow-md focus:outline-none hidden sm:flex"
        aria-label="Next Slide"
        id="hero-slider-next-btn"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators / Dots */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex items-center justify-center gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => selectSlide(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
              currentIdx === idx ? 'w-8 bg-brand-accent' : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
            id={`hero-slider-dot-${idx}`}
          />
        ))}
      </div>
    </section>
  );
}
