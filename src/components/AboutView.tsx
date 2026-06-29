import { motion } from 'motion/react';
import { Leaf, Sparkles, HeartHandshake, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import { LIFESTYLE_IMAGES } from '../data';

export default function AboutView() {
  const steps = [
    {
      year: '1992',
      title: 'Our Humble Roots',
      desc: 'Formed as a collaborative of organic farming families in Haryana, India, dedicated to cataloging and reviving traditional wild herbs.',
    },
    {
      year: '2004',
      title: 'Vedic Authentication',
      desc: 'Collaborated with leading Ayurvedic doctors and researchers to test raw botanical extracts under classical Samhita frameworks.',
    },
    {
      year: '2015',
      title: 'Warp and Weft Weavers',
      desc: 'Expanded our operations to support local Indian Handloom Cooperatives, establishing premium, fair-trade, organic cotton Khadi clothing.',
    },
    {
      year: '2026',
      title: 'Global Sustainable Luxury',
      desc: 'Blending premium visual designs with transparent, zero-paraben slow beauty formulas. Loved by organic enthusiasts worldwide.',
    },
  ];

  const brandValues = [
    {
      icon: Leaf,
      title: 'Purity & Soil Integrity',
      desc: 'Our soils are strictly nurtured without chemical fertilizers or synthetic pesticides. We monitor water minerals and sun metrics to ensure active molecules are highly potent upon morning harvest.',
    },
    {
      icon: ShieldCheck,
      title: 'Siddha copper distillation',
      desc: 'Our botanical floral waters are steam-distilled in traditional Kannauj copper stills. The copper charges the vapor ions, producing organic toners with rare antibacterial skin plumping results.',
    },
    {
      icon: HeartHandshake,
      title: 'Artisan Co-ops & Fair Pay',
      desc: 'Slow fashion cannot exist without human dignity. We form long-term fair contracts directly with artisan families and local women weaver networks, sustaining ancient generational skills.',
    },
  ];

  return (
    <div id="about-view" className="space-y-24">
      {/* Narrative Editorial Header Banner */}
      <section className="relative h-[450px] flex items-center bg-brand-text">
        <div className="absolute inset-0">
          <img
            src={LIFESTYLE_IMAGES.aboutIngredients}
            alt="Natural raw botanical leaves"
            className="w-full h-full object-cover opacity-25"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-text via-brand-text/80 to-brand-text" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white px-4 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-secondary font-bold block">The Chronicle</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Our Story: Pioneers of <br />
            <span className="text-brand-secondary italic font-normal">Sustainably Crafted Ayurveda</span>
          </h1>
          <div className="w-12 h-0.5 bg-brand-accent mx-auto" />
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-xl mx-auto font-light">
            We believe wellness is a slow, sacred dance. At Khadi Natural, we curate pristine botanicals and hand-woven garments that respect generational artisan heritage and contemporary skin biology.
          </p>
        </div>
      </section>

      {/* Narrative Section (Our Story) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold block">The Genesis</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-text leading-tight">
            Rooted in Generational Healing
          </h2>
          <div className="w-12 h-0.5 bg-brand-accent" />
          <p className="text-xs sm:text-sm text-brand-text/70 leading-relaxed font-light">
            For thousands of years, rural families across India used wild-harvested Neem leaves, steam-distilled Kannauj rose petals, and hand-ground Sandalwood powder as natural, everyday beauty rituals.
          </p>
          <p className="text-xs sm:text-sm text-brand-text/70 leading-relaxed font-light">
            Founded with the philosophy of taking these sacred everyday potions directly to wellness seekers worldwide, <strong>Khadi Natural</strong> maintains complete, certified transparency. We do not modify packaging designs, change authentic natural formulas, or use synthetic surfactants to boost chemical lathers.
          </p>
          <div className="border-l-4 border-brand-primary pl-4 py-1 italic text-brand-primary text-xs font-semibold bg-brand-primary/5">
            "We preserve the absolute authenticity of herbs and handlooms, supporting fair-wage livelihoods across rural weavers and organic farming collectives."
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-video shadow-lg bg-brand-bg">
          <img
            src={LIFESTYLE_IMAGES.aboutStory}
            alt="Ayurvedic mortar pestle and herbs"
            className="absolute inset-0 w-full h-full object-cover transform scale-100 hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-primary/10" />
        </div>
      </section>

      {/* Mission & Vision Bento */}
      <section className="bg-brand-primary/5 py-20 border-y border-brand-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="bg-white border border-brand-primary/5 p-8 rounded-2xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <Leaf className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-brand-text">Our Sacred Mission</h3>
            <p className="text-xs sm:text-sm text-brand-text/65 leading-relaxed font-light">
              To preserve and transmit the botanical healing science of ancient Indian Ayurveda by offering premium, chemical-free skin and hair care solutions, alongside organic clothing that celebrates slow, eco-conscious living.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white border border-brand-primary/5 p-8 rounded-2xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-brand-text">Our Luxury Vision</h3>
            <p className="text-xs sm:text-sm text-brand-text/65 leading-relaxed font-light">
              To establish Khadi Natural as the absolute global benchmark of clean, Ayurvedic luxury, demonstrating that ethical, zero-waste manufacturing can produce products that are physically superior, aesthetically stunning, and socially beneficial.
            </p>
          </div>
        </div>
      </section>

      {/* Sustainable Manufacturing Process Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-primary font-bold block">Our Footprint</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-text">
            The Historical Timeline
          </h2>
          <div className="w-12 h-0.5 bg-brand-accent mx-auto mt-2" />
        </div>

        <div className="relative border-l border-brand-primary/20 max-w-3xl mx-auto pl-6 sm:pl-8 space-y-12">
          {steps.map((st, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Dot indicator */}
              <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-brand-primary border-4 border-brand-bg shadow-sm" />
              
              <div className="space-y-1.5">
                <span className="font-serif text-sm font-bold text-brand-accent block">{st.year}</span>
                <h3 className="font-serif text-base font-bold text-brand-text">{st.title}</h3>
                <p className="text-xs text-brand-text/60 leading-relaxed font-light max-w-xl">{st.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sourcing and Sowing Philosophy */}
      <section className="bg-brand-text text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 translate-y-1/3 -translate-x-1/3 opacity-5 pointer-events-none">
          <Leaf className="w-96 h-96 text-brand-secondary" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] text-brand-secondary font-bold block">Our Pledge</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-secondary">
              Sacred Botanical Sourcing
            </h2>
            <div className="w-12 h-0.5 bg-brand-accent mx-auto mt-2.5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brandValues.map((v, i) => {
              const IconComp = v.icon;
              return (
                <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-primary/20 text-brand-secondary flex items-center justify-center">
                    <IconComp className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-white">{v.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed font-light">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
