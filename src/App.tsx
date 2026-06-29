import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Star, Check, AlertCircle } from 'lucide-react';
import { MOCK_PRODUCTS } from './data';
import { CartItem, Product, ActivePage } from './types';

// Subcomponents
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CollectionsView from './components/CollectionsView';
import ProductDetailsView from './components/ProductDetailsView';
import AboutView from './components/AboutView';
import CartView from './components/CartView';
import ContactView from './components/ContactView';
import QuickViewModal from './components/QuickViewModal';

export default function App() {
  // Navigation State
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [collectionsFilter, setCollectionsFilter] = useState<'all' | 'skincare' | 'haircare' | 'clothing'>('all');
  const [headerSearchQuery, setHeaderSearchQuery] = useState('');

  // Cart & Wishlist Stateful Storage (with LocalStorage hydration)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const cached = localStorage.getItem('khadi_cart');
    return cached ? JSON.parse(cached) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const cached = localStorage.getItem('khadi_wishlist');
    return cached ? JSON.parse(cached) : [];
  });

  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Floating Toast Notifications state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'info'>('success');

  // Sync state changes with localStorage
  useEffect(() => {
    localStorage.setItem('khadi_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('khadi_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Handle Scroll to Top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage, selectedProduct]);

  // Notification Helper
  const showNotification = (msg: string, type: 'success' | 'info' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity = Math.min(updated[existingIdx].quantity + quantity, 10);
        return updated;
      }
      return [...prevCart, { product, quantity }];
    });
    showNotification(`Added ${quantity} x ${product.name} to your bag!`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    showNotification('Item removed from shopping bag.', 'info');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist Handlers
  const handleWishlistToggle = (productId: string) => {
    const product = MOCK_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    setWishlist((prev) => {
      const isPresent = prev.includes(productId);
      if (isPresent) {
        showNotification(`Removed ${product.name} from your wishlist.`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showNotification(`Added ${product.name} to your wishlist!`, 'success');
        return [...prev, productId];
      }
    });
  };

  // Trigger Full Details view from any child
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setActivePage('product-details');
  };

  const handleQuickViewTrigger = (product: Product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleViewDetailsFromQuickView = (product: Product) => {
    setIsQuickViewOpen(false);
    handleSelectProduct(product);
  };

  // Cart Count computation
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col justify-between selection:bg-brand-primary/20 selection:text-brand-primary relative overflow-hidden">
      {/* Decorative Abstract Leaf Shapes / Blurs for Warm Organic Theme */}
      <div className="absolute -right-20 top-20 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute -left-20 bottom-20 w-[400px] h-[400px] bg-brand-secondary/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute right-1/4 bottom-1/3 w-[350px] h-[350px] bg-brand-accent/5 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Dynamic Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-55 max-w-sm w-full bg-brand-text text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 border border-white/10"
          >
            {toastType === 'success' ? (
              <div className="w-5.5 h-5.5 rounded-full bg-brand-primary text-white flex items-center justify-center flex-shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[3px]" />
              </div>
            ) : (
              <div className="w-5.5 h-5.5 rounded-full bg-brand-accent text-brand-text flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-3.5 h-3.5 stroke-[2.5px]" />
              </div>
            )}
            <span className="text-xs font-semibold leading-relaxed tracking-wide flex-grow">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Sticky Header */}
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        setCollectionsFilter={setCollectionsFilter}
        onSearchHeader={setHeaderSearchQuery}
      />

      {/* Dynamic Page Router Area with fade/slide animations */}
      <main className="flex-grow pt-4 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (activePage === 'product-details' ? selectedProduct?.id : '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {activePage === 'home' && (
              <HomeView
                products={MOCK_PRODUCTS}
                wishlist={wishlist}
                onWishlistToggle={handleWishlistToggle}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickViewTrigger}
                onSelectProduct={handleSelectProduct}
                setActivePage={setActivePage}
                setCollectionsFilter={setCollectionsFilter}
              />
            )}

            {activePage === 'collections' && (
              <CollectionsView
                products={MOCK_PRODUCTS}
                wishlist={wishlist}
                onWishlistToggle={handleWishlistToggle}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickViewTrigger}
                onSelectProduct={handleSelectProduct}
                activeCategory={collectionsFilter}
                setActiveCategory={setCollectionsFilter}
                headerSearchQuery={headerSearchQuery}
                setHeaderSearchQuery={setHeaderSearchQuery}
              />
            )}

            {activePage === 'product-details' && selectedProduct && (
              <ProductDetailsView
                product={selectedProduct}
                allProducts={MOCK_PRODUCTS}
                wishlist={wishlist}
                onWishlistToggle={handleWishlistToggle}
                onAddToCart={handleAddToCart}
                setActivePage={setActivePage}
                onSelectProduct={handleSelectProduct}
              />
            )}

            {activePage === 'about' && <AboutView />}

            {activePage === 'cart' && (
              <CartView
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                setActivePage={setActivePage}
              />
            )}

            {activePage === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Luxury Brand Footer */}
      <Footer setActivePage={setActivePage} setCollectionsFilter={setCollectionsFilter} />

      {/* Stateful Quick View Modal Portal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={handleAddToCart}
        onViewFullDetails={handleViewDetailsFromQuickView}
      />
    </div>
  );
}
