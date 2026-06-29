import { motion } from 'motion/react';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  isWishlisted: boolean;
  onWishlistToggle: (productId: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onQuickView: (product: Product) => void;
  onSelect: (product: Product) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onWishlistToggle,
  onAddToCart,
  onQuickView,
  onSelect,
}: ProductCardProps) {
  const displayPrice = product.price;
  const isDiscounted = !!product.discountPrice;
  const currentPrice = product.discountPrice || product.price;

  // Calculate rating stars
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, idx) => (
          <Star
            key={idx}
            className={`w-3.5 h-3.5 ${
              idx < Math.floor(rating)
                ? 'text-brand-accent fill-brand-accent'
                : 'text-gray-200'
            }`}
          />
        ))}
        <span className="text-[10px] text-brand-text/50 font-medium ml-1">
          ({product.ratingCount})
        </span>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      className="group relative bg-white border border-brand-primary/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
      id={`product-card-${product.id}`}
    >
      {/* Badges and Wishlist Trigger overlay */}
      <div className="absolute top-3.5 right-3.5 z-10 flex flex-col gap-1.5">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onWishlistToggle(product.id);
          }}
          className="w-8.5 h-8.5 rounded-full bg-white/95 backdrop-blur-sm border border-brand-primary/5 shadow-sm flex items-center justify-center text-brand-text hover:text-red-500 transition-colors focus:outline-none cursor-pointer"
          id={`wishlist-btn-${product.id}`}
        >
          <Heart
            className={`w-4 h-4 transition-transform group-hover:scale-110 ${
              isWishlisted ? 'fill-red-500 text-red-500' : 'text-brand-text/75'
            }`}
          />
        </button>
      </div>

      {product.isBestSeller && (
        <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 text-[9px] uppercase tracking-widest font-semibold bg-brand-primary text-white rounded-full">
          Bestseller
        </span>
      )}

      {isDiscounted && (
        <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 text-[9px] uppercase tracking-widest font-semibold bg-brand-accent text-brand-text rounded-full">
          Sale
        </span>
      )}

      {/* Product Image Stage */}
      <div
        onClick={() => onSelect(product)}
        className="relative bg-brand-bg/50 pt-[115%] overflow-hidden cursor-pointer"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Hover quick action overlay */}
        <div className="absolute inset-0 bg-brand-text/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3 rounded-full bg-white text-brand-text hover:bg-brand-primary hover:text-white transition-all shadow-md focus:outline-none cursor-pointer transform translate-y-2 group-hover:translate-y-0 duration-300"
            title="Quick View"
          >
            <Eye className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, 1);
            }}
            className="p-3 rounded-full bg-white text-brand-text hover:bg-brand-primary hover:text-white transition-all shadow-md focus:outline-none cursor-pointer transform translate-y-2 group-hover:translate-y-0 duration-300 delay-75"
            title="Add to Cart"
          >
            <ShoppingCart className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-4.5 flex flex-col flex-grow justify-between">
        <div className="cursor-pointer" onClick={() => onSelect(product)}>
          <span className="text-[10px] uppercase tracking-wider text-brand-primary/85 font-semibold">
            {product.category === 'skincare'
              ? 'Skin Care Care'
              : product.category === 'haircare'
              ? 'Hair Care Care'
              : 'Clothing Wear'}
          </span>
          <h3 className="font-serif text-sm sm:text-base font-bold text-brand-text hover:text-brand-primary transition-colors line-clamp-2 mt-1">
            {product.name}
          </h3>
          <div className="mt-1.5">{renderStars(product.rating)}</div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-primary/5 pt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-sm sm:text-base font-bold text-brand-primary">
              ${currentPrice.toFixed(2)}
            </span>
            {isDiscounted && (
              <span className="text-[11px] text-brand-text/40 line-through">
                ${displayPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={() => onAddToCart(product, 1)}
            className="text-xs font-semibold uppercase tracking-wider text-brand-primary hover:text-brand-accent transition-colors flex items-center gap-1 focus:outline-none cursor-pointer"
            id={`add-to-cart-text-btn-${product.id}`}
          >
            <span>Add</span>
            <ShoppingCart className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
