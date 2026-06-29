export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'skincare' | 'haircare' | 'clothing';
  price: number;
  discountPrice?: number; // Price after discount, if any
  rating: number;
  ratingCount: number;
  images: string[];
  description: string;
  ingredients?: string[];
  benefits?: string[];
  directions?: string[];
  features?: string[]; // Natural, Cruelty-Free, etc.
  reviews: Review[];
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ActivePage = 'home' | 'collections' | 'product-details' | 'about' | 'cart' | 'contact';

export interface FilterState {
  category: 'all' | 'skincare' | 'haircare' | 'clothing';
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating';
  searchQuery: string;
  priceRange: [number, number];
}
