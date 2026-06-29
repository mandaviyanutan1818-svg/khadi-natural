import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShoppingCart, Minus, Plus, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onViewFullDetails: (product: Product) => void;
}

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onViewFullDetails,
}: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);

  // Reset quantity when modal opens or product changes
  useMemo(() => {
    setQuantity(1);
  }, [product]);

  if (!product) return null;

  const currentPrice = product.discountPrice || product.price;
  const isDiscounted = !!product.discountPrice;

  const handleQtyChange = (type: 'inc' | 'dec') => {
    if (type === 'inc') {
      setQuantity((q) => Math.min(q + 1, 10));
    } else {
      setQuantity((q) => Math.max(q - 1, 1));
    }
  };

  const handleAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-text"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-brand-bg border border-brand-primary/10 rounded-2xl shadow-2xl p-6 max-w-2xl w-full z-10 relative overflow-hidden max-h-[90vh] flex flex-col justify-between"
            id="quickview-modal-container"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-brand-primary/10 text-brand-text/75 focus:outline-none transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 overflow-y-auto flex-grow pr-1 pt-4">
              {/* Product Image left */}
              <div className="md:col-span-5 relative bg-brand-bg/60 border border-brand-primary/5 rounded-xl aspect-square overflow-hidden shadow-inner flex items-center justify-center">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Product Details right */}
              <div className="md:col-span-7 space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-brand-primary font-bold">
                    Quick View
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-text line-clamp-2 leading-tight">
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center text-brand-accent">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-brand-text/50 font-medium">({product.ratingCount})</span>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="font-serif text-lg font-bold text-brand-primary">
                      ${currentPrice.toFixed(2)}
                    </span>
                    {isDiscounted && (
                      <span className="text-xs text-brand-text/40 line-through">
                        ${product.price.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-brand-text/70 leading-relaxed font-light line-clamp-4">
                    {product.description}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-brand-primary/10">
                  <div className="flex items-center gap-3">
                    {/* Qty controls */}
                    <div className="flex items-center border border-brand-primary/20 rounded-full overflow-hidden bg-white h-10 shadow-sm">
                      <button
                        onClick={() => handleQtyChange('dec')}
                        className="px-3 py-1.5 hover:bg-brand-primary/5 text-brand-text/80 transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 font-bold text-xs text-brand-text w-6 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => handleQtyChange('inc')}
                        className="px-3 py-1.5 hover:bg-brand-primary/5 text-brand-text/80 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={handleAdd}
                      className="flex-grow bg-brand-primary hover:bg-brand-primary/95 text-white h-10 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>

                  <button
                    onClick={() => onViewFullDetails(product)}
                    className="w-full py-2.5 rounded-full border border-brand-primary text-brand-primary hover:bg-brand-primary/5 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    View Full Details & Potions
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
