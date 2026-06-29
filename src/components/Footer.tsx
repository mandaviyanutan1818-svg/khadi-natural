import React from 'react';
import { Mail, ArrowRight, Instagram, Facebook, Twitter, ShieldCheck, Leaf, HeartHandshake } from 'lucide-react';
import { ActivePage } from '../types';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
  setCollectionsFilter: (category: 'all' | 'skincare' | 'haircare' | 'clothing') => void;
}

export default function Footer({ setActivePage, setCollectionsFilter }: FooterProps) {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to Khadi Natural’s Organic Chronicles. A 10% discount code has been sent to your email.');
  };

  const navigateTo = (page: ActivePage, category?: 'all' | 'skincare' | 'haircare' | 'clothing') => {
    if (category) {
      setCollectionsFilter(category);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-text text-white relative mt-20 overflow-hidden" id="luxury-brand-footer">
      {/* Absolute ambient leaf or graphic background placeholder */}
      <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 opacity-5 pointer-events-none">
        <Leaf className="w-96 h-96 text-brand-secondary" />
      </div>

      {/* Attributes Bar */}
      <div className="bg-[#222222] border-b border-white/5 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="p-3 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-secondary">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-secondary">100% Pure & Organic</h4>
              <p className="text-xs text-white/60 mt-0.5">Crafted with certified wild-harvested herbs & zero synthetic fillers.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="p-3 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-secondary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-secondary">Ayurvedic Authenticity</h4>
              <p className="text-xs text-white/60 mt-0.5">Formulas developed strictly following classical Vedic treatises.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="p-3 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-secondary">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-secondary">Empowering Artisans</h4>
              <p className="text-xs text-white/60 mt-0.5">Handcrafted in local Indian communities supporting fair wages.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* Brand Slogan */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white">
              <span className="font-serif text-base font-bold">K</span>
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-brand-secondary">
              Khadi Natural
            </span>
          </div>
          <p className="text-xs text-white/70 leading-relaxed mb-6">
            Pioneers of luxury green wellness. Khadi Natural fuses the 5,000-year-old healing legacy of Indian Ayurveda with contemporary clean-beauty values. Discover our authentic skin potions, hair elixirs, and bespoke organic looms.
          </p>
          <div className="flex items-center space-x-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-brand-primary transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-brand-primary transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-brand-primary transition-all">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-8">
          <div>
            <h3 className="text-xs uppercase tracking-wider text-brand-secondary font-bold mb-4">The Collections</h3>
            <ul className="space-y-2.5 text-xs text-white/65">
              <li>
                <button onClick={() => navigateTo('collections', 'all')} className="hover:text-white transition-colors cursor-pointer">
                  All Products
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('collections', 'skincare')} className="hover:text-white transition-colors cursor-pointer">
                  Skin Care Care
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('collections', 'haircare')} className="hover:text-white transition-colors cursor-pointer">
                  Hair Care Care
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('collections', 'clothing')} className="hover:text-white transition-colors cursor-pointer">
                  Clothing Wear
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-brand-secondary font-bold mb-4">Our Brand</h3>
            <ul className="space-y-2.5 text-xs text-white/65">
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-white transition-colors cursor-pointer">
                  The Story
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-white transition-colors cursor-pointer">
                  Sustainability
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-white transition-colors cursor-pointer">
                  Our Process
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Customer Care
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xs uppercase tracking-wider text-brand-secondary font-bold mb-4">Herbal Chronicle</h3>
            <p className="text-xs text-white/65 leading-relaxed mb-4">
              Join our exclusive inner circle to receive Ayurvedic lifestyle essays, botanical tips, and product pre-releases.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex">
              <div className="relative flex-grow">
                <input
                  type="email"
                  required
                  placeholder="Your luxury email"
                  className="w-full bg-white/5 border border-white/10 rounded-l-md px-3 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-primary focus:bg-white/10 transition-all"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
              </div>
              <button
                type="submit"
                className="bg-brand-primary hover:bg-brand-primary/85 text-white text-xs px-4 rounded-r-md transition-colors flex items-center justify-center cursor-pointer"
                id="newsletter-submit-btn"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Fine Print Footer */}
      <div className="border-t border-white/5 py-8 text-center text-xs text-white/40 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© 2026 Khadi Natural Ayurveda Private Ltd. All Rights Reserved.</p>
        <div className="flex space-x-6">
          <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
