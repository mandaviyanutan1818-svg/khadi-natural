import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, ChevronDown, CheckCircle2, Leaf, Star, ExternalLink } from 'lucide-react';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('general');
  const [msg, setMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Are your formulations suitable for highly sensitive skin?',
      a: 'Yes, absolutely. Since we boil and cook our potions strictly with 100% active botanicals, certified cold-pressed oils, and zero synthetic fragrances or paraben fillers, our skincare range is naturally hypoallergenic. However, we always recommend conducting a small patch test on your elbow or inner forearm before fully incorporating any active Ayurvedic oil into your daily skincare routine.',
    },
    {
      q: 'What is the active shelf-life of these Ayurvedic oils and rose waters?',
      a: 'Because we refuse to load our formulations with toxic synthetic chemical preservatives, our products carry an active shelf-life of 18 to 24 months from their morning distillation date. To maximize botanical potency and prevent molecular oxidation, please store your glass bottles in a cool, dry place away from direct high-intensity sunlight.',
    },
    {
      q: 'How does your sustainable Khadi handloom clothing program work?',
      a: 'Every shirt, dress, and mandarin collar kurta is woven with organic long-staple cotton threads that are completely hand-spun on a traditional wooden spinning wheel (Charkha). We source these fibers directly from artisan weaver cooperatives in rural Indian villages. This slow loom approach yields unmatched breathability, gets progressively softer with every washing cycle, and guarantees fair trade living wages to traditional human weavers.',
    },
    {
      q: 'Do you offer free shipping, and how are returns processed?',
      a: 'We offer free carbon-neutral shipping on all orders over $50. For smaller orders, a standard $5.00 eco-packaging and postage fee is calculated. If a formulation does not suit your skin type or fit perfectly, we gladly support free returns or exchanges within 30 days of delivery. The returned skincare glass bottle must remain sealed.',
    },
    {
      q: 'Are your products certified cruelty-free and handmade in India?',
      a: 'Yes, we are proudly certified Cruelty-Free and we strictly stand against animal testing at any phase of formula validation. Our entire production line — from steam-distilling wild roses in copper vessels to hand-pouring facial oils and labeling glass bottles — is carried out by hand in our clean, Ayurvedic, climate-positive workshops located in India.',
    },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !msg.trim()) return;

    setIsSubmitting(true);
    // Simulate classical network transmission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setName('');
      setEmail('');
      setMsg('');
    }, 800);
  };

  const handleToggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div id="contact-view" className="space-y-24">
      {/* Editorial Contact Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4 px-4 pt-6">
        <span className="text-xs uppercase tracking-[0.3em] text-brand-primary font-bold">Contact Center</span>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-brand-text">Connect with Khadi</h1>
        <div className="w-12 h-0.5 bg-brand-accent mx-auto" />
        <p className="text-xs sm:text-sm text-brand-text/60 leading-relaxed max-w-lg mx-auto font-light">
          Have an inquiry about skin compatibility, custom sizing for cotton linens, or bulk corporate gifting? Our customer wellness team is ready to assist.
        </p>
      </section>

      {/* Main Form and Corporate Info Columns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Form Card */}
        <div className="lg:col-span-7 bg-white border border-brand-primary/5 rounded-2xl p-6 sm:p-8 shadow-sm">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="contact-form"
                onSubmit={handleContactSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <h3 className="font-serif text-xl font-bold text-brand-text mb-4">Send a Botanical Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Shreya"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-brand-bg/40 border border-brand-primary/10 rounded-lg px-3.5 py-2.5 text-xs text-brand-text focus:outline-none focus:border-brand-primary focus:bg-white transition-all shadow-inner"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g., shreya@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-brand-bg/40 border border-brand-primary/10 rounded-lg px-3.5 py-2.5 text-xs text-brand-text focus:outline-none focus:border-brand-primary focus:bg-white transition-all shadow-inner"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Subject Inquiry</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-brand-bg/40 border border-brand-primary/10 rounded-lg px-3.5 py-2.5 text-xs text-brand-text focus:outline-none focus:border-brand-primary focus:bg-white transition-all shadow-inner"
                  >
                    <option value="general">General Skincare Consultation</option>
                    <option value="order">Order Tracking & Returns</option>
                    <option value="clothing">Custom Khadi Garment Sizing</option>
                    <option value="collab">Retail Partnership & Gifting</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-brand-text/50 block">Your Inquiry Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Write detailed questions here..."
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className="w-full bg-brand-bg/40 border border-brand-primary/10 rounded-lg px-3.5 py-2.5 text-xs text-brand-text focus:outline-none focus:border-brand-primary focus:bg-white transition-all shadow-inner resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
                  id="contact-submit-btn"
                >
                  {isSubmitting ? (
                    <span>Sending Inquiry...</span>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="contact-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-brand-primary/15 text-brand-primary flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-brand-primary animate-bounce" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-brand-primary">Sent Successfully</span>
                  <h3 className="font-serif text-xl font-bold text-brand-text">We have received your botanical inquiry</h3>
                  <p className="text-xs text-brand-text/60 max-w-md mx-auto leading-relaxed font-light">
                    Our Ayurvedic specialists are reviewing your message and will compile a personalized herbal skin regime or order update. Expect a response in your inbox within <b>12-24 business hours</b>.
                  </p>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2 rounded-full border border-brand-primary text-brand-primary hover:bg-brand-primary/5 text-xs font-semibold cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Corporate Coordinates */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white border border-brand-primary/5 rounded-2xl p-6 shadow-sm space-y-6">
            <h3 className="font-serif text-lg font-bold text-brand-text pb-3 border-b border-brand-primary/10">
              The Headquarters
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-text mb-0.5">Corporate Office Address</h4>
                  <p className="text-brand-text/65 font-light leading-relaxed">
                    Khadi Natural Ayurveda House, Plot No. 12, Swadeshi Lane, Sector 15, Connaught Place, New Delhi, 110001, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-text mb-0.5">Helpline Support</h4>
                  <p className="text-brand-text/65 font-light leading-relaxed">
                    +91 11 4987 6543 (India Toll Free)<br />
                    +1 (800) 456-KHADI (International Concierge)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-text mb-0.5">Direct Correspondence</h4>
                  <p className="text-brand-text/65 font-light leading-relaxed">
                    care@khadinatural.com<br />
                    partnerships@khadinatural.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-text mb-0.5">Sowing and Sifting Hours</h4>
                  <p className="text-brand-text/65 font-light leading-relaxed">
                    Monday – Saturday: 09:00 AM – 06:00 PM (IST)<br />
                    Sundays: Closed for farm soil resting
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Styled Interactive Custom Vector Google Map Mock */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-brand-primary/5 rounded-2xl overflow-hidden shadow-sm p-4 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-2">
            <div>
              <h3 className="font-serif text-base font-bold text-brand-text flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-primary" />
                Interactive Headquarter Coordinates
              </h3>
              <p className="text-xs text-brand-text/50">Plot No. 12, Swadeshi Lane, Connaught Place, New Delhi</p>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-brand-primary hover:text-brand-accent transition-colors flex items-center gap-1.5 focus:outline-none"
            >
              <span>View on Live Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Gorgeous map drawing stage */}
          <div className="relative aspect-[21/9] min-h-[250px] bg-brand-bg rounded-xl overflow-hidden border border-brand-primary/10 flex items-center justify-center shadow-inner">
            {/* Map Roads & Rivers Drawing mock */}
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#F1EFEA" />
                {/* Rivers */}
                <path d="M-100,100 C200,120 400,-50 800,100 C1000,150 1200,20 1500,100" stroke="#A5C9EB" strokeWidth="24" fill="none" />
                {/* Major Roads Grid */}
                <line x1="10%" y1="0" x2="10%" y2="100%" stroke="#fff" strokeWidth="8" />
                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#fff" strokeWidth="12" />
                <line x1="85%" y1="0" x2="85%" y2="100%" stroke="#fff" strokeWidth="8" />
                <line x1="0" y1="35%" x2="100%" y2="35%" stroke="#fff" strokeWidth="12" />
                <line x1="0" y1="75%" x2="100%" y2="75%" stroke="#fff" strokeWidth="8" />
                {/* Diagonal secondary roads */}
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="#e4e2dd" strokeWidth="4" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="#e4e2dd" strokeWidth="4" />
              </svg>
            </div>

            {/* Central Pin */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative z-10 flex flex-col items-center cursor-pointer"
            >
              <div className="absolute -top-1 w-10 h-10 rounded-full bg-brand-primary/15 animate-ping" />
              <div className="w-12 h-12 rounded-full bg-brand-primary border-4 border-white flex items-center justify-center text-white shadow-xl relative">
                <Leaf className="w-5.5 h-5.5 stroke-[2.5px] text-brand-secondary" />
              </div>
              <div className="bg-brand-text text-white text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-lg mt-2 tracking-wider uppercase border border-white/10 text-center">
                <span>Khadi Natural HQ</span>
              </div>
            </motion.div>

            {/* Stylized map details HUD overlay */}
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm border border-brand-primary/15 p-2.5 rounded-lg shadow text-[10px] text-brand-text space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-brand-primary">
                <Clock className="w-3 h-3" />
                <span>Farm Concierge Live</span>
              </div>
              <p className="text-brand-text/60">Ready to accept sustainable appointments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ayurvedic FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-brand-primary/10 pt-16">
        <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold">Inquiries Help</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-text">Common Sacred Queries</h2>
          <div className="w-10 h-0.5 bg-brand-accent mx-auto mt-2" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-brand-primary/5 rounded-2xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => handleToggleFaq(idx)}
                  className="w-full text-left px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 font-serif text-sm sm:text-base font-bold text-brand-text hover:text-brand-primary transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-brand-primary transition-transform duration-300 flex-shrink-0 ${
                    isOpen ? 'rotate-180' : 'rotate-0'
                  }`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-brand-text/65 leading-relaxed font-light border-t border-brand-primary/5 bg-brand-bg/25">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
