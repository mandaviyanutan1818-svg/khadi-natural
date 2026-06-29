import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ArrowLeft, Ticket, ShieldCheck, ShoppingBag, Plus, Minus, CreditCard, Check, Sparkles } from 'lucide-react';
import { CartItem, Product, ActivePage } from '../types';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  setActivePage: (page: ActivePage) => void;
}

export default function CartView({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  setActivePage,
}: CartViewProps) {
  const [couponCode, setCouponCode] = useState('');
  const [activeDiscountPercentage, setActiveDiscountPercentage] = useState<number>(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string>('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Checkout Multi-step state
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1); // 1: Shipping, 2: Payment, 3: Success
  const [shipName, setShipName] = useState('');
  const [shipAddress, setShipAddress] = useState('');
  const [shipPhone, setShipPhone] = useState('');
  const [shipCity, setShipCity] = useState('');
  const [paymentOption, setPaymentOption] = useState<'card' | 'cod'>('card');
  const [cardNum, setCardNum] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');

  // Calculations
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      return acc + price * item.quantity;
    }, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    return (subtotal * activeDiscountPercentage) / 100;
  }, [subtotal, activeDiscountPercentage]);

  const shippingCost = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal > 50 ? 0 : 5.00; // Free above $50
  }, [subtotal]);

  const estimatedTax = useMemo(() => {
    return (subtotal - discountAmount) * 0.05; // 5% flat estimated tax
  }, [subtotal, discountAmount]);

  const grandTotal = useMemo(() => {
    return subtotal - discountAmount + shippingCost + estimatedTax;
  }, [subtotal, discountAmount, shippingCost, estimatedTax]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = couponCode.trim().toUpperCase();
    if (normalized === 'WELCOME10') {
      setActiveDiscountPercentage(10);
      setAppliedCoupon('WELCOME10 (10% Off)');
      setCouponCode('');
      alert('Coupon WELCOME10 applied successfully! Enjoy 10% off your Ayurvedic treasures.');
    } else if (normalized === 'NATURAL20') {
      setActiveDiscountPercentage(20);
      setAppliedCoupon('NATURAL20 (20% Off)');
      setCouponCode('');
      alert('Coupon NATURAL20 applied successfully! Enjoy 20% off your organic order.');
    } else {
      alert('Invalid coupon code. Try WELCOME10 or NATURAL20.');
    }
  };

  const handleQtyChange = (itemId: string, currentQty: number, change: 'inc' | 'dec') => {
    if (change === 'inc') {
      onUpdateQuantity(itemId, Math.min(currentQty + 1, 10));
    } else {
      onUpdateQuantity(itemId, Math.max(currentQty - 1, 1));
    }
  };

  const handleStartCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckoutOpen(true);
    setCheckoutStep(1);
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shipName.trim() || !shipAddress.trim() || !shipPhone.trim() || !shipCity.trim()) {
      alert('Please fill out all required shipping fields.');
      return;
    }
    setCheckoutStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentOption === 'card') {
      if (!cardNum.trim() || !cardExpiry.trim()) {
        alert('Please complete credit card details.');
        return;
      }
    }
    setCheckoutStep(3);
  };

  const handleCompleteOrder = () => {
    setIsCheckoutOpen(false);
    onClearCart();
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="cart-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-8">
        <div className="border-b border-brand-primary/10 pb-6 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold block mb-1">Your Bag</span>
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-text">Shopping Bag</h1>
          </div>
          <button
            onClick={() => setActivePage('collections')}
            className="text-xs font-semibold text-brand-primary hover:text-brand-accent transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white border border-brand-primary/5 rounded-2xl p-16 text-center space-y-6 shadow-sm">
            <div className="w-20 h-20 rounded-full bg-brand-primary/5 flex items-center justify-center text-brand-primary mx-auto animate-pulse">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="font-serif text-xl font-bold text-brand-text">Your luxury bag is empty</h2>
            <p className="text-xs text-brand-text/50 max-w-md mx-auto leading-relaxed">
              Explore our pristine Ayurvedic Saffron Face Oils, Bhringraj hair elixirs, and bespoke handwoven linen apparels to begin your wellness ritual.
            </p>
            <button
              onClick={() => setActivePage('collections')}
              className="px-8 py-3 rounded-full bg-brand-primary hover:bg-brand-primary/90 text-white font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
              id="empty-cart-btn"
            >
              <span>Explore Collections</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left side: Cart items list */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => {
                const isDiscounted = !!item.product.discountPrice;
                const unitPrice = item.product.discountPrice || item.product.price;
                const lineTotal = unitPrice * item.quantity;

                return (
                  <motion.div
                    key={item.product.id}
                    layout
                    className="bg-white border border-brand-primary/5 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-center justify-between gap-4"
                    id={`cart-item-${item.product.id}`}
                  >
                    <div className="flex items-center gap-4.5 w-full sm:w-auto">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-brand-bg/50 border border-brand-primary/5 flex-shrink-0">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-brand-primary/85">
                          {item.product.category === 'skincare' ? 'Skin Care' : item.product.category === 'haircare' ? 'Hair Care' : 'Clothing'}
                        </span>
                        <h3 className="font-serif text-sm sm:text-base font-bold text-brand-text line-clamp-2">
                          {item.product.name}
                        </h3>
                        <p className="text-xs font-serif font-bold text-brand-primary mt-1">
                          ${unitPrice.toFixed(2)}
                          {isDiscounted && (
                            <span className="text-[10px] text-brand-text/45 line-through font-sans font-normal ml-1.5">
                              ${item.product.price.toFixed(2)}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-10 w-full sm:w-auto border-t sm:border-0 border-brand-primary/5 pt-3.5 sm:pt-0">
                      {/* Interactive Amount counter */}
                      <div className="flex items-center border border-brand-primary/20 rounded-full bg-brand-bg/40 overflow-hidden h-9 shadow-sm">
                        <button
                          onClick={() => handleQtyChange(item.product.id, item.quantity, 'dec')}
                          className="px-3 hover:bg-brand-primary/5 text-brand-text/80 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-bold text-xs text-brand-text w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQtyChange(item.product.id, item.quantity, 'inc')}
                          className="px-3 hover:bg-brand-primary/5 text-brand-text/80 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-serif text-sm sm:text-base font-bold text-brand-text leading-none">
                          ${lineTotal.toFixed(2)}
                        </p>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-[11px] text-red-500 hover:underline flex items-center gap-1 mt-1.5 font-medium ml-auto focus:outline-none cursor-pointer"
                          id={`remove-item-btn-${item.product.id}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              <div className="flex justify-between items-center text-xs text-brand-text/60 pl-2">
                <span>Free shipping starts at orders over $50</span>
                <button
                  onClick={onClearCart}
                  className="hover:text-red-500 hover:underline flex items-center gap-1 font-semibold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Right side: invoice card summaries */}
            <div className="lg:col-span-4 bg-white border border-brand-primary/5 rounded-2xl p-6 shadow-sm space-y-6">
              <h2 className="font-serif text-lg font-bold text-brand-text pb-4 border-b border-brand-primary/10">
                Cart Totals
              </h2>

              <div className="space-y-3 border-b border-brand-primary/5 pb-5 text-xs text-brand-text/80">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>

                {activeDiscountPercentage > 0 && (
                  <div className="flex justify-between text-brand-primary font-medium">
                    <span className="flex items-center gap-1">
                      <Ticket className="w-3.5 h-3.5" />
                      Promo Applied ({appliedCoupon})
                    </span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping Estimation</span>
                  <span className="font-semibold">
                    {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Tax (5%)</span>
                  <span className="font-semibold">${estimatedTax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-1">
                <span className="font-serif text-base font-bold text-brand-text">Grand Total</span>
                <span className="font-serif text-xl sm:text-2xl font-extrabold text-brand-primary">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>

              {/* Coupon Redemption system */}
              <form onSubmit={handleApplyCoupon} className="space-y-2 pt-2">
                <label className="text-[10px] uppercase font-bold text-brand-text/55 block">Discount Coupon Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g., WELCOME10"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-brand-bg/50 border border-brand-primary/10 rounded-lg px-3.5 py-2 text-xs text-brand-text focus:outline-none focus:border-brand-primary focus:bg-white transition-all shadow-inner"
                  />
                  <button
                    type="submit"
                    className="bg-brand-primary hover:bg-brand-primary/90 text-white text-xs font-semibold px-4.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </form>

              <button
                onClick={handleStartCheckout}
                className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
                id="cart-checkout-btn"
              >
                <span>Proceed to Checkout</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-brand-text/50 font-medium">
                <ShieldCheck className="w-4 h-4 text-brand-primary" />
                <span>100% Secure Encrypted Checkouts</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Multi-step modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute inset-0 bg-brand-text"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-brand-bg border border-brand-primary/10 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-lg w-full z-10 relative overflow-hidden max-h-[90vh] flex flex-col justify-between"
              id="checkout-wizard-modal"
            >
              {/* Stepper Headers */}
              <div className="flex justify-between items-center border-b border-brand-primary/10 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className={`w-5.5 h-5.5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                    checkoutStep >= 1 ? 'bg-brand-primary text-white' : 'bg-gray-200 text-gray-400'
                  }`}>1</span>
                  <span className="text-[10px] uppercase font-bold text-brand-text/50">Shipping</span>
                </div>
                <div className="w-8 h-px bg-brand-primary/20" />
                <div className="flex items-center gap-2">
                  <span className={`w-5.5 h-5.5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                    checkoutStep >= 2 ? 'bg-brand-primary text-white' : 'bg-gray-200 text-gray-400'
                  }`}>2</span>
                  <span className="text-[10px] uppercase font-bold text-brand-text/50">Payment</span>
                </div>
                <div className="w-8 h-px bg-brand-primary/20" />
                <div className="flex items-center gap-2">
                  <span className={`w-5.5 h-5.5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                    checkoutStep === 3 ? 'bg-brand-primary text-white' : 'bg-gray-200 text-gray-400'
                  }`}>3</span>
                  <span className="text-[10px] uppercase font-bold text-brand-text/50">Success</span>
                </div>
              </div>

              {/* Step Forms */}
              <div className="overflow-y-auto flex-grow pr-1 mb-6">
                {checkoutStep === 1 && (
                  <form onSubmit={handleAddressSubmit} className="space-y-4">
                    <h3 className="font-serif text-lg font-bold text-brand-text mb-2">Delivery Coordinates</h3>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Aishwarya Sharma"
                        value={shipName}
                        onChange={(e) => setShipName(e.target.value)}
                        className="w-full bg-white border border-brand-primary/10 rounded-lg px-3.5 py-2 text-xs text-brand-text focus:outline-none focus:border-brand-primary"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Postal Address</label>
                      <input
                        type="text"
                        required
                        placeholder="74, Saffron Lane, Near Golden Temple"
                        value={shipAddress}
                        onChange={(e) => setShipAddress(e.target.value)}
                        className="w-full bg-white border border-brand-primary/10 rounded-lg px-3.5 py-2 text-xs text-brand-text focus:outline-none focus:border-brand-primary"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-brand-text/50 block">City / State</label>
                        <input
                          type="text"
                          required
                          placeholder="Amritsar, Punjab"
                          value={shipCity}
                          onChange={(e) => setShipCity(e.target.value)}
                          className="w-full bg-white border border-brand-primary/10 rounded-lg px-3.5 py-2 text-xs text-brand-text focus:outline-none focus:border-brand-primary"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Telephone</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={shipPhone}
                          onChange={(e) => setShipPhone(e.target.value)}
                          className="w-full bg-white border border-brand-primary/10 rounded-lg px-3.5 py-2 text-xs text-brand-text focus:outline-none focus:border-brand-primary"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-2.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Continue to Payment
                    </button>
                  </form>
                )}

                {checkoutStep === 2 && (
                  <form onSubmit={handlePaymentSubmit} className="space-y-5">
                    <h3 className="font-serif text-lg font-bold text-brand-text mb-2">Select Settlement Channel</h3>

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setPaymentOption('card')}
                        className={`w-full p-4 border rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all ${
                          paymentOption === 'card'
                            ? 'border-brand-primary bg-brand-primary/5 font-bold text-brand-primary'
                            : 'border-brand-primary/10 bg-white'
                        }`}
                      >
                        <CreditCard className="w-5 h-5" />
                        <span className="text-xs">Credit/Debit Card</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentOption('cod')}
                        className={`w-full p-4 border rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all ${
                          paymentOption === 'cod'
                            ? 'border-brand-primary bg-brand-primary/5 font-bold text-brand-primary'
                            : 'border-brand-primary/10 bg-white'
                        }`}
                      >
                        <Check className="w-5 h-5" />
                        <span className="text-xs">Cash on Delivery</span>
                      </button>
                    </div>

                    {paymentOption === 'card' && (
                      <div className="space-y-3.5 bg-white border border-brand-primary/5 p-4 rounded-xl">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Card Number</label>
                          <input
                            type="text"
                            required
                            placeholder="4111 •••• •••• 1111"
                            value={cardNum}
                            onChange={(e) => setCardNum(e.target.value)}
                            className="w-full bg-brand-bg/50 border border-brand-primary/10 rounded-lg px-3.5 py-1.5 text-xs text-brand-text focus:outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Expiry Date</label>
                            <input
                              type="text"
                              required
                              placeholder="08/29"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full bg-brand-bg/50 border border-brand-primary/10 rounded-lg px-3.5 py-1.5 text-xs text-brand-text focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Secure CVV</label>
                            <input
                              type="password"
                              maxLength={3}
                              required
                              placeholder="•••"
                              className="w-full bg-brand-bg/50 border border-brand-primary/10 rounded-lg px-3.5 py-1.5 text-xs text-brand-text focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep(1)}
                        className="w-full py-2.5 rounded-full border border-brand-primary/10 text-brand-text text-xs font-semibold cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-2.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Complete Order (${grandTotal.toFixed(2)})
                      </button>
                    </div>
                  </form>
                )}

                {checkoutStep === 3 && (
                  <div className="text-center py-6 space-y-6">
                    <div className="w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto">
                      <Sparkles className="w-8 h-8 animate-bounce text-brand-accent" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-brand-primary">Order Placed</span>
                      <h3 className="font-serif text-2xl font-bold text-brand-text">Thank you, {shipName}!</h3>
                      <p className="text-xs text-brand-text/60 leading-relaxed max-w-sm mx-auto">
                        Your classical wellness shipment (Order: <b>#KN-{(Math.random() * 10000).toFixed(0)}</b>) has been logged. Our botanists are currently packing your Saffron formulations.
                      </p>
                    </div>

                    <div className="bg-white border border-brand-primary/5 rounded-xl p-4.5 text-xs text-brand-text/75 space-y-2 max-w-sm mx-auto shadow-inner text-left">
                      <div className="flex justify-between">
                        <span>Customer</span>
                        <span className="font-semibold">{shipName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Address</span>
                        <span className="font-semibold truncate max-w-[200px]">{shipAddress}, {shipCity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Amount Charged</span>
                        <span className="font-semibold text-brand-primary">${grandTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-brand-success font-medium">
                        <span>Delivery estimate</span>
                        <span>3-5 Organic business days</span>
                      </div>
                    </div>

                    <button
                      onClick={handleCompleteOrder}
                      className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Return to Store Sanctuary
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
