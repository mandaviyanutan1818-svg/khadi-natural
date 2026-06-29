import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Leaf, HeartHandshake, Award, Quote, Star } from 'lucide-react';
import { Product, ActivePage } from '../types';
import { LIFESTYLE_IMAGES } from '../data';
import ProductCard from './ProductCard';
import HomeHeroSlider from './HomeHeroSlider';

interface HomeViewProps {
  products: Product[];
  wishlist: string[];
  onWishlistToggle: (id: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  setActivePage: (page: ActivePage) => void;
  setCollectionsFilter: (category: 'all' | 'skincare' | 'haircare' | 'clothing') => void;
}

export default function HomeView({
  products,
  wishlist,
  onWishlistToggle,
  onAddToCart,
  onQuickView,
  onSelectProduct,
  setActivePage,
  setCollectionsFilter,
}: HomeViewProps) {
  const [activeBestsellerTab, setActiveBestsellerTab] = useState<'all' | 'skincare' | 'haircare' | 'clothing'>('all');

  // Filter products for Best Sellers
  const bestSellers = products.filter((p) => p.isBestSeller);
  const filteredBestSellers =
    activeBestsellerTab === 'all'
      ? bestSellers
      : bestSellers.filter((p) => p.category === activeBestsellerTab);

  const categories = [
    {
      id: 'skincare',
      title: 'Skin Care',
      tagline: 'Illuminating Alchemy',
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=600&auto=format&fit=crop',
      desc: 'Formulations with Saffron, Rose Water, and Kumkumadi extracts designed to rejuvenate and nurture organic skin vitality.',
    },
    {
      id: 'haircare',
      title: 'Hair Care',
      tagline: 'Nourishing Infusions',
      image: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop',
      desc: 'Intense Vedic treatments blended with Bhringraj, Shikakai, and cold-pressed elixirs to rebuild strong root shafts.',
    },
    {
      id: 'clothing',
      title: 'Clothing Wear',
      tagline: 'Handspun Comfort',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=600&auto=format&fit=crop',
      desc: 'Ethical slow-fashion linen and cotton kurtas woven by local handloom communities supporting clean heritages.',
    },
  ] as const;

  const whyChooseUs = [
    {
      icon: Leaf,
      title: '100% Active Botanicals',
      desc: 'Zero parabens, synthetic fragrances, or liquid paraffins. We extract raw botanical juices immediately after morning harvests.',
    },
    {
      icon: Award,
      title: 'Traditional Vedic Methods',
      desc: 'Our skin and hair oils are slow-simmered for 72 hours in copper vessels according to classical Taila Pak Vidhi guidelines.',
    },
    {
      icon: ShieldCheck,
      title: 'Certified Cruelty-Free',
      desc: 'We strictly stand against chemical testing on animals. Every single formula is safe, organic, and ethically validated.',
    },
    {
      icon: HeartHandshake,
      title: 'Artisan Co-ops & Fair Trade',
      desc: 'Our handspun Khadi garments and raw ingredients are sourced from small family-owned farmlands, supporting fair local wages.',
    },
  ];

  const testimonials = [
    {
      name: 'Aditi Deshmukh',
      role: 'Ayurveda Columnist',
      text: 'The Saffron Kumkumadi oil is pure magic. It is rare to find commercial serums cooked strictly according to Ayurvedic treatise. It transformed my hyperpigmentation completely.',
      rating: 5,
    },
    {
      name: 'Michael Sterling',
      role: 'Sustainable Fashion Director',
      text: 'The Indigo dyed Khadi shirt is exceptional. The weave breathes perfectly on warm afternoons, and you can instantly feel the beautiful organic irregularities of true handloom weaves.',
      rating: 5,
    },
    {
      name: 'Priyanka Sharma',
      role: 'Organic Lifestyle Advocate',
      text: 'Rosewater from Kannauj is legendary, and Khadi Natural’s steam-distilled batch exceeds expectations. It smells incredibly clean, crisp, and fresh. An essential in my cooling mist fridge.',
      rating: 5,
    },
  ];

  const instagramGallery = [
    { url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400&auto=format&fit=crop', tag: '#AyurvedicSpa' },
    { url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop', tag: '#BotanicalGlow' },
    { url: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=400&auto=format&fit=crop', tag: '#EthicalLiving' },
    { url: 'https://images.unsplash.com/photo-1590156546746-c58a7101775f?q=80&w=400&auto=format&fit=crop', tag: '#HandcraftedWood' },
    { url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=400&auto=format&fit=crop', tag: '#SlowCotton' },
    { url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=400&auto=format&fit=crop', tag: '#HeritageRoots' },
  ];

  const navigateToCategory = (catId: 'all' | 'skincare' | 'haircare' | 'clothing') => {
    setCollectionsFilter(catId);
    setActivePage('collections');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-view" className="space-y-24">
      {/* Immersive Luxury Hero Carousel Slider */}
      <HomeHeroSlider onNavigateToCategory={navigateToCategory} />

      {/* Featured Collections / Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="featured-categories-section">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold block">Categories</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-text">
            The Three Pillars of Organic Health
          </h2>
          <div className="w-12 h-0.5 bg-brand-accent mx-auto mt-2" />
          <p className="text-xs text-brand-text/60 leading-relaxed">
            From active skin-rejuvenating compounds and hair-nourishing roots to eco-positive cotton fibers, explore our botanical heritages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              onClick={() => navigateToCategory(cat.id)}
              className="group cursor-pointer relative bg-white border border-brand-primary/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              id={`cat-card-${cat.id}`}
            >
              <div className="relative pt-[70%] overflow-hidden bg-brand-bg">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="absolute inset-0 w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-text/5 group-hover:bg-brand-text/10 transition-colors" />
                <span className="absolute bottom-4 left-4 px-2.5 py-1 text-[9px] uppercase tracking-wider font-semibold bg-white/95 backdrop-blur-sm text-brand-primary rounded-md shadow-sm">
                  {cat.tagline}
                </span>
              </div>
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-text group-hover:text-brand-primary transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-brand-text/60 leading-relaxed mt-2 line-clamp-3">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-5 flex items-center text-xs font-semibold uppercase tracking-wider text-brand-primary group-hover:text-brand-accent transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Selling Products Panel */}
      <section className="bg-brand-primary/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold block mb-1">Our Favorites</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-text">
                Khadi Best Sellers
              </h2>
              <div className="w-12 h-0.5 bg-brand-accent mt-2.5" />
            </div>

            {/* Bestseller Category selection tabs */}
            <div className="flex flex-wrap gap-2">
              {(['all', 'skincare', 'haircare', 'clothing'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveBestsellerTab(tab)}
                  className={`px-4.5 py-2 rounded-full text-xs font-medium tracking-wide border transition-all focus:outline-none cursor-pointer ${
                    activeBestsellerTab === tab
                      ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                      : 'bg-white text-brand-text/70 border-brand-primary/10 hover:border-brand-primary/30'
                  }`}
                  id={`bestseller-tab-${tab}`}
                >
                  {tab === 'all'
                    ? 'All Favorites'
                    : tab === 'skincare'
                    ? 'Skin Care'
                    : tab === 'haircare'
                    ? 'Hair Care'
                    : 'Clothing Wear'}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Area */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredBestSellers.slice(0, 4).map((product) => (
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
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigateToCategory(activeBestsellerTab)}
              className="px-8 py-3 rounded-full border border-brand-primary text-brand-primary font-semibold text-xs uppercase tracking-wider hover:bg-brand-primary hover:text-white transition-all cursor-pointer inline-flex items-center gap-2"
              id="view-all-bestsellers-btn"
            >
              <span>View All Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Khadi Natural Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold block">The Craft Philosophy</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-text leading-tight">
            Honest Ayurveda, Crafted with Care
          </h2>
          <div className="w-12 h-0.5 bg-brand-accent mt-2.5" />
          <p className="text-xs text-brand-text/65 leading-relaxed">
            At Khadi Natural, we recognize that true skincare and body health are inextricably linked with seasonal changes, lunar cycles, and pure soil health. We keep our ingredient labels honest, our operations ethical, and our presentation luxury.
          </p>
          <div className="relative rounded-2xl overflow-hidden aspect-video shadow-md bg-brand-bg">
            <img
              src={LIFESTYLE_IMAGES.aboutStory}
              alt="Raw herbs and mortar pestle"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-brand-primary/10" />
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {whyChooseUs.map((val, idx) => {
            const IconComponent = val.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-brand-primary/5 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-4.5">
                  <IconComponent className="w-5.5 h-5.5" />
                </div>
                <h3 className="font-serif text-base font-bold text-brand-text mb-2">{val.title}</h3>
                <p className="text-xs text-brand-text/60 leading-relaxed">{val.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Premium Reviews & Testimonials Carousel */}
      <section className="bg-[#FAF8F2] border-y border-brand-primary/10 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold block">The Chronicle</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-text">
              Words from our Patrons
            </h2>
            <div className="w-12 h-0.5 bg-brand-accent mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-brand-primary/5 flex flex-col justify-between relative h-full"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-primary/5 pointer-events-none" />
                <div className="space-y-4">
                  {/* Testimonial Stars */}
                  <div className="flex items-center gap-0.5 text-brand-accent">
                    {[...Array(test.rating)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-4.5 h-4.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-brand-text/75 italic leading-relaxed">
                    "{test.text}"
                  </p>
                </div>
                <div className="border-t border-brand-primary/5 pt-4 mt-6 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-primary/10 font-bold text-xs text-brand-primary flex items-center justify-center">
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-brand-text">{test.name}</h4>
                    <span className="text-[10px] text-brand-text/50">{test.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold block">Social Canopy</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-text">
            #KhadiNaturalAyurveda
          </h2>
          <p className="text-xs text-brand-text/55">
            Share your organic journey with our community. Witness slow-living design and botanical skincare practices.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramGallery.map((img, idx) => (
            <div key={idx} className="group relative aspect-square overflow-hidden rounded-xl shadow-sm bg-brand-bg">
              <img
                src={img.url}
                alt={`Instagram lifestyle grid ${idx}`}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brand-text/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-semibold tracking-wide">
                  {img.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
