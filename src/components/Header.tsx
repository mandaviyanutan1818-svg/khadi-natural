import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Heart, Search, User, Menu, X, Leaf } from 'lucide-react';
import { ActivePage } from '../types';

interface HeaderProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  cartCount: number;
  wishlistCount: number;
  setCollectionsFilter: (category: 'all' | 'skincare' | 'haircare' | 'clothing') => void;
  onSearchHeader: (query: string) => void;
}

export default function Header({
  activePage,
  setActivePage,
  cartCount,
  wishlistCount,
  setCollectionsFilter,
  onSearchHeader,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      onSearchHeader(searchVal);
      setCollectionsFilter('all');
      setActivePage('collections');
      setIsSearchOpen(false);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'collections', label: 'Collections', category: 'all' },
    { id: 'about', label: 'Our Story' },
    { id: 'contact', label: 'Contact Us' },
  ] as const;

  const navigateTo = (pageId: ActivePage, category?: 'all' | 'skincare' | 'haircare' | 'clothing') => {
    if (category) {
      setCollectionsFilter(category);
    }
    setActivePage(pageId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-brand-bg/90 backdrop-blur-md border-b border-brand-primary/10 transition-all duration-300">
        {/* Upper Promotional bar */}
        <div className="bg-brand-primary text-white text-xs py-2 px-4 text-center tracking-wider font-medium flex items-center justify-center gap-2">
          <Leaf className="w-3.5 h-3.5 animate-pulse" />
          <span>CELEBRATING HERITAGE: FREE ECO-SHIPPING ON ORDERS OVER $50 • USE CODE: <span className="underline font-bold">WELCOME10</span></span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Area */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
            id="header-logo-btn"
          >
            <div className="w-9 h-9 rounded-full bg-brand-primary flex items-center justify-center text-white transition-transform group-hover:rotate-12 duration-300">
              <span className="font-serif text-lg font-bold">K</span>
            </div>
            <div className="text-left">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-primary block leading-none">
                Khadi Natural
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mt-0.5">
                Ayurvedic & Pure
              </span>
            </div>
          </button>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <div key={item.id} className="relative group">
                  <button
                    onClick={() => navigateTo(item.id, 'category' in item ? item.category : undefined)}
                    className={`font-medium text-sm tracking-wide transition-colors py-2 focus:outline-none cursor-pointer ${
                      isActive
                        ? 'text-brand-primary font-semibold'
                        : 'text-brand-text/80 hover:text-brand-primary'
                    }`}
                    id={`nav-link-${item.id}`}
                  >
                    {item.label}
                  </button>
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  {/* Category dropdown preview for Collections */}
                  {item.id === 'collections' && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-48 bg-white border border-gray-100 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-2 p-2">
                      <button
                        onClick={() => navigateTo('collections', 'skincare')}
                        className="w-full text-left px-4 py-2 text-xs rounded hover:bg-brand-bg hover:text-brand-primary transition-colors focus:outline-none font-medium"
                      >
                        Skin Care
                      </button>
                      <button
                        onClick={() => navigateTo('collections', 'haircare')}
                        className="w-full text-left px-4 py-2 text-xs rounded hover:bg-brand-bg hover:text-brand-primary transition-colors focus:outline-none font-medium"
                      >
                        Hair Care
                      </button>
                      <button
                        onClick={() => navigateTo('collections', 'clothing')}
                        className="w-full text-left px-4 py-2 text-xs rounded hover:bg-brand-bg hover:text-brand-primary transition-colors focus:outline-none font-medium"
                      >
                        Clothing Wear
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Action icons */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search Icon */}
            <div className="relative">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 220, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    onSubmit={handleSearchSubmit}
                    className="absolute right-full top-1/2 -translate-y-1/2 mr-2 flex items-center bg-white border border-brand-primary/20 rounded-full overflow-hidden shadow-sm h-10"
                  >
                    <input
                      type="text"
                      placeholder="Search herbal beauty..."
                      value={searchVal}
                      onChange={(e) => setSearchVal(e.target.value)}
                      className="px-4 py-1.5 w-full text-xs text-brand-text focus:outline-none"
                      autoFocus
                    />
                    <button type="submit" className="px-3 text-brand-primary hover:text-brand-accent">
                      <Search className="w-4 h-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-full hover:bg-brand-primary/5 text-brand-text/80 hover:text-brand-primary transition-all relative focus:outline-none cursor-pointer"
                title="Search"
                id="header-search-btn"
              >
                {isSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>
            </div>

            {/* Wishlist Icon */}
            <button
              onClick={() => {
                setCollectionsFilter('all');
                setActivePage('collections');
                // Could highlight wishlist in the future, for now trigger collections view
              }}
              className="p-2 rounded-full hover:bg-brand-primary/5 text-brand-text/80 hover:text-brand-primary transition-all relative focus:outline-none cursor-pointer"
              title="Wishlist"
              id="header-wishlist-btn"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-brand-accent text-white text-[9px] font-bold flex items-center justify-center animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Icon */}
            <button
              onClick={() => navigateTo('cart')}
              className={`p-2 rounded-full transition-all relative focus:outline-none cursor-pointer ${
                activePage === 'cart'
                  ? 'bg-brand-primary/10 text-brand-primary'
                  : 'hover:bg-brand-primary/5 text-brand-text/80 hover:text-brand-primary'
              }`}
              title="Shopping Cart"
              id="header-cart-btn"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4.5 h-4.5 rounded-full bg-brand-primary text-white text-[9px] font-bold flex items-center justify-center border border-brand-bg">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account Icon */}
            <button
              onClick={() => {
                alert('Khadi Account Portal is pre-configured. To persist personal accounts, Cloud-Hosted Firestore Authentication has been set up.');
              }}
              className="p-2 rounded-full hover:bg-brand-primary/5 text-brand-text/80 hover:text-brand-primary transition-all relative hidden sm:inline-flex focus:outline-none cursor-pointer"
              title="Account"
              id="header-account-btn"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 md:hidden rounded-full hover:bg-brand-primary/5 text-brand-text/80 hover:text-brand-primary focus:outline-none cursor-pointer"
              id="header-mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-40 w-full max-w-xs bg-brand-bg shadow-2xl border-l border-brand-primary/10 p-6 flex flex-col justify-between md:hidden"
          >
            <div className="pt-16">
              <div className="flex items-center gap-2 mb-8 border-b border-brand-primary/10 pb-4">
                <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white">
                  <span className="font-serif text-sm font-bold">K</span>
                </div>
                <span className="font-serif text-lg font-bold text-brand-primary">Khadi Natural</span>
              </div>

              <nav className="flex flex-col space-y-5">
                <button
                  onClick={() => navigateTo('home')}
                  className={`text-left text-base font-medium py-1.5 border-l-2 pl-3 focus:outline-none ${
                    activePage === 'home'
                      ? 'border-brand-primary text-brand-primary font-semibold'
                      : 'border-transparent text-brand-text/70'
                  }`}
                >
                  Home
                </button>
                <div className="flex flex-col space-y-1.5 pl-3">
                  <span className="text-xs font-semibold text-brand-text/40 uppercase tracking-wider block mb-1">
                    Collections
                  </span>
                  <button
                    onClick={() => navigateTo('collections', 'all')}
                    className="text-left text-sm py-1 text-brand-text/70 hover:text-brand-primary"
                  >
                    All Collections
                  </button>
                  <button
                    onClick={() => navigateTo('collections', 'skincare')}
                    className="text-left text-sm py-1 text-brand-text/70 hover:text-brand-primary pl-2"
                  >
                    • Skin Care
                  </button>
                  <button
                    onClick={() => navigateTo('collections', 'haircare')}
                    className="text-left text-sm py-1 text-brand-text/70 hover:text-brand-primary pl-2"
                  >
                    • Hair Care
                  </button>
                  <button
                    onClick={() => navigateTo('collections', 'clothing')}
                    className="text-left text-sm py-1 text-brand-text/70 hover:text-brand-primary pl-2"
                  >
                    • Clothing Wear
                  </button>
                </div>
                <button
                  onClick={() => navigateTo('about')}
                  className={`text-left text-base font-medium py-1.5 border-l-2 pl-3 focus:outline-none ${
                    activePage === 'about'
                      ? 'border-brand-primary text-brand-primary font-semibold'
                      : 'border-transparent text-brand-text/70'
                  }`}
                >
                  Our Story
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className={`text-left text-base font-medium py-1.5 border-l-2 pl-3 focus:outline-none ${
                    activePage === 'contact'
                      ? 'border-brand-primary text-brand-primary font-semibold'
                      : 'border-transparent text-brand-text/70'
                  }`}
                >
                  Contact Us
                </button>
              </nav>
            </div>

            <div className="border-t border-brand-primary/10 pt-6">
              <button
                onClick={() => {
                  alert('Khadi Account Portal is pre-configured.');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-full border border-brand-primary text-brand-primary text-sm font-medium flex items-center justify-center gap-2 hover:bg-brand-primary hover:text-white transition-colors"
              >
                <User className="w-4 h-4" />
                <span>My Account</span>
              </button>
              <p className="text-[10px] text-center text-brand-text/40 mt-4 tracking-wider">
                © 2026 Khadi Natural Ayurveda
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
