import { Product } from './types';

export const LIFESTYLE_IMAGES = {
  heroBg: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1800&auto=format&fit=crop', // Organic spa & leaf luxury background
  heroSecondary: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1800&auto=format&fit=crop', // Healing sunlight forest
  skincareBanner: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1200&auto=format&fit=crop', // Clean luxury cosmetics
  haircareBanner: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=1200&auto=format&fit=crop', // Flowing herbal hair feel
  clothingBanner: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop', // Elegant linen cotton apparel
  aboutStory: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=1200&auto=format&fit=crop', // Traditional herbs & mortar pestle
  aboutIngredients: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop', // Fresh botanical foliage
  contactBanner: 'https://images.unsplash.com/photo-1615485291410-b98fc75e9851?q=80&w=1200&auto=format&fit=crop' // Serene plant shadows
};

export const MOCK_PRODUCTS: Product[] = [
  // --- SKIN CARE ---
  {
    id: 'skincare-1',
    name: 'Pure Saffron Kumkumadi Face Oil',
    category: 'skincare',
    price: 32.00,
    discountPrice: 28.00,
    rating: 4.9,
    ratingCount: 142,
    images: [
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A legendary Ayurvedic night serum formulated with Kashmiri Saffron and 26 active herbal extracts to illuminate dark spots, smooth fine lines, and restore a youthful, natural glow to your skin.',
    ingredients: [
      'Kashmiri Kesar (Saffron)',
      'Manjistha (Indian Madder)',
      'Yashthimadhu (Licorice)',
      'Sandalwood Oil',
      'Goat Milk',
      'Pure Sesame Oil base'
    ],
    benefits: [
      'Reduces hyperpigmentation and dark circles',
      'Improves skin texture and clarifies complexion',
      'Deeply hydrates and combats early signs of aging',
      '100% natural, free from synthetic fragrance or parabens'
    ],
    directions: [
      'Cleanse your face thoroughly with a mild cleanser and pat dry.',
      'Dispense 3-4 drops of Saffron Kumkumadi Face Oil onto your palm.',
      'Gently dab onto your face and neck, then massage in upward circular motions for 2-3 minutes.',
      'Leave it overnight for best results. Use daily.'
    ],
    features: ['Natural Ingredients', 'Eco-Friendly', 'Cruelty-Free', 'Handmade', 'Made in India'],
    isBestSeller: true,
    reviews: [
      { id: 'rev-1-1', userName: 'Aishwarya R.', rating: 5, comment: 'Absolutely mesmerizing. My pigmentation faded in just three weeks. This is sheer luxury in a bottle.', date: '2026-05-14' },
      { id: 'rev-1-2', userName: 'Vikram S.', rating: 4.8, comment: 'My wife and I both use this. The aroma of authentic sandalwood and saffron is incredibly soothing before bed.', date: '2026-06-01' }
    ]
  },
  {
    id: 'skincare-2',
    name: 'Steam Distilled Pure Rose Water',
    category: 'skincare',
    price: 18.00,
    rating: 4.8,
    ratingCount: 215,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'Produced using the ancient steam-distillation process with handpicked wild white and pink roses from Kannauj, India. It acts as a natural toner, hydrator, and pH balancer.',
    ingredients: [
      '100% Pure Steam Distilled Rose Water (Rosa Damascena)'
    ],
    benefits: [
      'Restores skin’s natural pH levels',
      'Tightens pores and removes impurities without stripping moisture',
      'Instantly refreshes and cools tired, dull skin',
      'Free from alcohol, preservatives, and artificial enhancers'
    ],
    directions: [
      'Spray directly onto your face and neck to refresh your skin anytime.',
      'Use with cotton pads to wipe off makeup, oil, and daily grime.',
      'Mix with face packs or powdered masks to enhance their healing properties.'
    ],
    features: ['100% Pure', 'Eco-Friendly', 'Cruelty-Free', 'Handmade', 'Made in India'],
    isBestSeller: true,
    reviews: [
      { id: 'rev-2-1', userName: 'Meera K.', rating: 5, comment: 'The smell is exactly like fresh country roses! No chemicals, just pure bliss. I keep it in the fridge for a cold midday mist.', date: '2026-04-20' },
      { id: 'rev-2-2', userName: 'Ananya D.', rating: 4, comment: 'A wonderfully clean toner. It makes my dry skin feel comfortable and plump before applying serums.', date: '2026-05-30' }
    ]
  },
  {
    id: 'skincare-3',
    name: 'Hydrating Aloe Vera & Neem Gel',
    category: 'skincare',
    price: 15.00,
    discountPrice: 12.00,
    rating: 4.7,
    ratingCount: 189,
    images: [
      'https://images.unsplash.com/photo-1563170351-be82bc888bb4?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A light, fast-absorbing gel combining the soothing power of Aloe Vera with the anti-bacterial properties of fresh Neem. Ideal for calming redness, sunburns, acne-prone skin, and daily hydration.',
    ingredients: [
      'Organic Aloe Vera Inner Leaf Juice',
      'Fresh Neem Leaf Extract',
      'Tea Tree Essential Oil',
      'Vegetable Glycerin'
    ],
    benefits: [
      'Soothes inflamed, irritated, or sun-exposed skin',
      'Combats acne-causing bacteria and prevents breakout occurrences',
      'Provides grease-free, ultra-light cooling moisture',
      'Excellent as an aftershave gel or makeup primer'
    ],
    directions: [
      'Apply a generous layer onto cleansed skin.',
      'Massage gently until fully absorbed.',
      'Can be applied multiple times a day as a cooling mask or localized treatment.'
    ],
    features: ['Natural Ingredients', 'Eco-Friendly', 'Cruelty-Free', 'Handmade', 'Made in India'],
    reviews: [
      { id: 'rev-3-1', userName: 'Rohan M.', rating: 5, comment: 'I use it as an aftershave. It instantly calms razor burns. Non-sticky and smells so herbal and fresh.', date: '2026-06-10' }
    ]
  },
  {
    id: 'skincare-4',
    name: 'Turmeric & Sandalwood Cleansing Clay',
    category: 'skincare',
    price: 24.00,
    rating: 4.6,
    ratingCount: 96,
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'An exfoliating facial mask packed with Ayurvedic Multani Mitti (Fullers Earth), Wild Turmeric, and pure Sandalwood. It purges deep toxins, controls excess sebum, and restores natural radiance.',
    ingredients: [
      'Multani Mitti (Fuller’s Earth Clay)',
      'Kasturi Manjal (Wild Turmeric)',
      'Sandalwood Powder (Santalum Album)',
      'Oatmeal Powder',
      'Almond Oil'
    ],
    benefits: [
      'Draws out blackheads, pollutants, and deep-seated debris',
      'Reduces dark spots and blemishes while evening out skin tone',
      'Tightens skin pores and improves cellular vitality',
      'Completely free of chemical lathering agents or artificial clays'
    ],
    directions: [
      'Mix 1 tablespoon of clay powder with Rose Water or yogurt to form a smooth paste.',
      'Apply evenly over face and neck, avoiding the eye area.',
      'Allow to dry for 10-15 minutes.',
      'Rinse off with lukewarm water while massaging gently in circular motions.'
    ],
    features: ['Natural Ingredients', 'Eco-Friendly', 'Handmade', 'Made in India'],
    reviews: [
      { id: 'rev-4-1', userName: 'Priya N.', rating: 4.5, comment: 'Perfect weekly treatment for oily skin. It leaves my face extremely soft and clean without being dry.', date: '2026-05-22' }
    ]
  },

  // --- HAIR CARE ---
  {
    id: 'haircare-1',
    name: 'Bhringraj & Rosemary Nourishing Hair Oil',
    category: 'haircare',
    price: 26.00,
    discountPrice: 22.00,
    rating: 4.9,
    ratingCount: 310,
    images: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'An intensive hair and scalp treatment cooked using ancient Ayurvedic "Taila Pak Vidhi" procedures. Infused with "King of Hair" Bhringraj, Rosemary, and Amla, it stops hair loss, fights dandruff, and delays premature graying.',
    ingredients: [
      'Bhringraj Herb (Eclipta Alba)',
      'Rosemary Essential Oil',
      'Amla (Indian Gooseberry)',
      'Centella Asiatica (Gotu Kola)',
      'Cold-Pressed Extra Virgin Coconut Oil',
      'Black Sesame Oil'
    ],
    benefits: [
      'Strengthens hair roots and boosts microcirculation in the scalp',
      'Significantly reduces hair fall and triggers healthy new follicles',
      'Deeply conditions coarse strands, reducing split ends and frizz',
      'Naturally aromatic and free of mineral oils or liquid paraffins'
    ],
    directions: [
      'Part your hair and apply the oil directly onto your scalp.',
      'Massage gently with fingertips in slow circular motions for 10 minutes.',
      'Apply along the hair length to the tips.',
      'Leave in for at least 2 hours, or overnight, then wash with our Shikakai & Amla Shampoo.'
    ],
    features: ['Natural Ingredients', 'Eco-Friendly', 'Cruelty-Free', 'Handmade', 'Made in India'],
    isBestSeller: true,
    reviews: [
      { id: 'rev-5-1', userName: 'Devendra K.', rating: 5, comment: 'I was skeptical, but my hair shedding stopped within two weeks. The smell of herbs and rosemary is authentic and rich.', date: '2026-05-18' },
      { id: 'rev-5-2', userName: 'Kriti G.', rating: 4.9, comment: 'Luxurious oil. It feels very pure, not sticky or synthetic like standard commercial oils.', date: '2026-06-15' }
    ]
  },
  {
    id: 'haircare-2',
    name: 'Shikakai & Amla Mild Cleansing Shampoo',
    category: 'haircare',
    price: 20.00,
    rating: 4.7,
    ratingCount: 165,
    images: [
      'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A gentle, sulfate-free shampoo formulated with wild-harvested Shikakai, Reetha, and Amla. It cleanses excess scalp oil and debris while preserving natural conditioning oils, leaving hair bouncy and shiny.',
    ingredients: [
      'Shikakai (Acacia Concinna)',
      'Reetha (Soapnut Liquid Extract)',
      'Amla (Indian Gooseberry)',
      'Aloe Vera Juice',
      'Pro-Vitamin B5'
    ],
    benefits: [
      'Thoroughly cleanses the scalp without depleting its natural lipids',
      'Restores moisture balance, imparting silkiness and bounce',
      'Strengthens hair shafts to reduce breakage during washes',
      'Sulfate-free, paraben-free, and safe for color-treated hair'
    ],
    directions: [
      'Wet hair thoroughly with lukewarm water.',
      'Take a coin-sized amount of shampoo and lather it between your palms.',
      'Massage into the scalp and roots. The lather is naturally mild due to zero synthetic surfactants.',
      'Rinse thoroughly. Repeat if oiled.'
    ],
    features: ['Sulfate-Free', 'Natural Ingredients', 'Cruelty-Free', 'Handmade', 'Made in India'],
    reviews: [
      { id: 'rev-6-1', userName: 'Sneha P.', rating: 5, comment: 'Such a mild and lovely cleanser. My scalp feels healthy and doesn’t itch anymore. Hair looks shiny.', date: '2026-04-29' }
    ]
  },
  {
    id: 'haircare-3',
    name: 'Neem & Tea Tree Anti-Dandruff Conditioner',
    category: 'haircare',
    price: 21.00,
    rating: 4.6,
    ratingCount: 112,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A creamy, lightweight conditioner containing therapeutic Tea Tree oil and antiseptic Neem leaf extract. It detangles hair, eliminates flaking, and calms scalp irritation.',
    ingredients: [
      'Neem Extract (Azadirachta Indica)',
      'Tea Tree Essential Oil',
      'Sweet Almond Oil',
      'Shea Butter',
      'Wheat Germ Protein'
    ],
    benefits: [
      'Targets fungal dandruff-causing microbes',
      'Deeply conditions rough hair cuticles without weighing hair down',
      'Soothes itchy scalp scales and prevents dry flaking',
      'Creates a clean, revitalizing sensory experience with fresh herbal scents'
    ],
    directions: [
      'After washing, apply conditioner onto wet hair strands, focusing on mid-lengths to ends.',
      'Avoid applying directly onto the scalp unless the scalp is very dry.',
      'Leave on for 3 minutes.',
      'Rinse off with cool water.'
    ],
    features: ['Natural Ingredients', 'Eco-Friendly', 'Cruelty-Free', 'Handmade', 'Made in India'],
    reviews: [
      { id: 'rev-7-1', userName: 'Arjun V.', rating: 4.6, comment: 'The tea tree sting feels amazing. It keeps my hair very soft and dandruff under absolute control.', date: '2026-05-02' }
    ]
  },
  {
    id: 'haircare-4',
    name: 'Handcrafted Neem Wood Wide Tooth Comb',
    category: 'haircare',
    price: 12.00,
    rating: 4.9,
    ratingCount: 178,
    images: [
      'https://images.unsplash.com/photo-1590156546746-c58a7101775f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'Hand-carved from the seasoned wood of young Neem trees. This static-free comb stimulates scalp oil production, untangles stubborn knots gently, and transfers neem’s antimicrobial benefits with every stroke.',
    ingredients: [
      '100% Pure Herbal Neem Wood (Azadirachta Indica)'
    ],
    benefits: [
      'Zero static electricity compared to plastic combs, reducing frizz and breakages',
      'Smoothly rounded wood teeth massage the scalp, boosting blood circulation',
      'Helps distribute natural sebum evenly along the hair shaft',
      'Sustainably sourced, fully compostable and eco-friendly'
    ],
    directions: [
      'Gently comb your hair from the tips first, moving gradually to the roots.',
      'Ideal for detangling wet or oiled hair.',
      'Clean periodically with a toothbrush and a few drops of hair oil. Do not soak in water.'
    ],
    features: ['Sustainably Sourced', 'Eco-Friendly', 'Handmade', 'Made in India'],
    reviews: [
      { id: 'rev-8-1', userName: 'Sunita M.', rating: 5, comment: 'This was a revelation. It feels like a beautiful massage on my scalp. Highly recommend!', date: '2026-06-11' }
    ]
  },

  // --- CLOTHING WEAR ---
  {
    id: 'clothing-1',
    name: 'Handloom Cotton Mandarin Kurta',
    category: 'clothing',
    price: 55.00,
    discountPrice: 48.00,
    rating: 4.8,
    ratingCount: 88,
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'An elegantly tailored premium Mandarin collar kurta woven with handspun, long-staple organic cotton threads. Its structural breathability and soft olive-green dye offer superior comfort and effortless modern style.',
    ingredients: [
      '100% Organic Handspun Cotton (Khadi Handloom)'
    ],
    benefits: [
      'Extremely breathable and moisture-wicking, perfect for warm climates',
      'Gets progressively softer with every washing cycle',
      'Dyed with natural, non-toxic plant extracts',
      'Ethically crafted by local artisan collectives in rural India'
    ],
    directions: [
      'Gentle hand wash separately in cold water.',
      'Use mild, eco-safe detergent.',
      'Hang to dry in shade to preserve natural dye saturation. Medium iron if needed.'
    ],
    features: ['100% Organic', 'Eco-Friendly', 'Sustainably Dyed', 'Handmade', 'Made in India'],
    isBestSeller: true,
    reviews: [
      { id: 'rev-9-1', userName: 'Kabir B.', rating: 5, comment: 'The weave density is gorgeous. It feels luxurious, raw, and incredibly cool to wear. True slow fashion.', date: '2026-05-10' }
    ]
  },
  {
    id: 'clothing-2',
    name: 'Indigo Dyed Classic Khadi Shirt',
    category: 'clothing',
    price: 60.00,
    rating: 4.7,
    ratingCount: 64,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A contemporary classic shirt crafted in authentic hand-woven Khadi fabric, dyed with pure natural Indigo extract. Features high-quality coconut shell buttons and a streamlined, tailored silhouette.',
    ingredients: [
      '100% Hand-woven Cotton Khadi',
      'Natural Indigo Plant Extract (Indigofera Tinctoria)',
      'Natural Coconut Shell Buttons'
    ],
    benefits: [
      'Unique, organic color variation makes every shirt completely one-of-a-kind',
      'Keeps you cool in summer and cozy during cooler breeze seasons',
      'Biodegradable buttons and chemical-free coloring',
      'Promotes sustainable handloom weaving heritage'
    ],
    directions: [
      'Wash separately in cold water as natural Indigo may bleed slightly in initial washes.',
      'Do not use bleach or optical brighteners.',
      'Drip dry in shade.'
    ],
    features: ['100% Organic', 'Sustainably Dyed', 'Eco-Friendly', 'Handmade', 'Made in India'],
    reviews: [
      { id: 'rev-10-1', userName: 'Rajesh K.', rating: 4.8, comment: 'The indigo blue hue is deep and earthy. Fantastic fit, feels premium and authentic.', date: '2026-06-03' }
    ]
  },
  {
    id: 'clothing-3',
    name: 'Artisanal Handspun Linen Dress',
    category: 'clothing',
    price: 75.00,
    discountPrice: 65.00,
    rating: 4.9,
    ratingCount: 72,
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'An elegant, fluid maxi dress tailored with premium organic linen, hand-spun to produce a subtle slub texture. Features comfortable side seam pockets, a classic scoop neckline, and a relaxed luxury fit.',
    ingredients: [
      '100% Pure Organic Flax Linen'
    ],
    benefits: [
      'Lightweight and hypoallergenic, perfect for highly sensitive skin',
      'Beautiful natural cream shade obtained with zero chemical bleach',
      'Equipped with functional, hidden deep side pockets',
      'Woven by women weaver cooperatives supporting fair-trade wages'
    ],
    directions: [
      'Dry clean recommended, or gentle wash in cold water.',
      'Do not wring. Smooth out wrinkles and dry flat in the shade.',
      'Warm iron with steam if desired, though natural linen wrinkles look beautifully organic.'
    ],
    features: ['100% Organic', 'Eco-Friendly', 'Fair Trade', 'Handmade', 'Made in India'],
    reviews: [
      { id: 'rev-11-1', userName: 'Shalini S.', rating: 5, comment: 'Absolutely divine. The linen is thick enough that it is not see-through, but so lightweight and airy. Pockets are a huge plus!', date: '2026-05-25' }
    ]
  },
  {
    id: 'clothing-4',
    name: 'Rustic Handwoven Cotton Scarf',
    category: 'clothing',
    price: 25.00,
    rating: 4.6,
    ratingCount: 52,
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A multi-season, unisex cotton stole woven with slub-spun raw organic threads. It adds an understated bohemian layer to any look, displaying the beautiful irregularities of human handloom craftsmanship.',
    ingredients: [
      '100% Pure Raw Handspun Cotton'
    ],
    benefits: [
      'Super lightweight, packs easily, and serves as a sun shield or breeze cover',
      'Finished with beautiful hand-twisted tassels along the edges',
      'Provides a perfect tactile touch of premium rustic heritage',
      'Fully biodegradable and climate-positive product'
    ],
    directions: [
      'Gentle cold wash with similar colors.',
      'Tumble dry low or air dry naturally.',
      'Ironing is optional; wrinkled textures enhance the rustic handloom vibe.'
    ],
    features: ['100% Organic', 'Eco-Friendly', 'Handmade', 'Made in India'],
    reviews: [
      { id: 'rev-12-1', userName: 'Isabella T.', rating: 4.7, comment: 'So versatile and soft. It breathes beautifully. I bought the beige, and it goes with everything.', date: '2026-04-18' }
    ]
  },

  // --- ADDITIONAL SKIN CARE ---
  {
    id: 'skincare-5',
    name: 'Purifying Neem & Tea Tree Face Wash',
    category: 'skincare',
    price: 16.00,
    discountPrice: 14.00,
    rating: 4.8,
    ratingCount: 245,
    images: [
      'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A deeply clarifying and non-drying daily gel face wash loaded with medicinal Neem, Tea Tree oil, and holy Basil. It effectively purges acne-causing bacteria, balances sebum secretion, and calms surface irritation.',
    ingredients: [
      'Fresh Neem Extract (Azadirachta Indica)',
      'Pure Tea Tree Essential Oil',
      'Holy Basil (Tulsi) Leaf Infusion',
      'Organic Aloe Vera Juice Base'
    ],
    benefits: [
      'Cleanses pores thoroughly without stripping natural essential oils',
      'Prevents pimples, breakouts, and stubborn blackheads',
      'Leaves the face feeling thoroughly refreshed, cool, and balanced',
      'Free from drying sulfates, artificial colors, and chemical foaming agents'
    ],
    directions: [
      'Splash water on your face and neck.',
      'Apply a small coin-sized amount and work into a gentle, soft lather.',
      'Massage carefully in circular motions for 1 minute.',
      'Rinse with cool water and pat dry.'
    ],
    features: ['Sulfate-Free', 'Acne-Safe', 'Natural Ingredients', 'Made in India'],
    reviews: [
      { id: 'rev-s5-1', userName: 'Divya P.', rating: 5, comment: 'This face wash saved my sensitive skin. It feels extremely therapeutic and pure.', date: '2026-06-02' }
    ]
  },
  {
    id: 'skincare-6',
    name: 'Activated Charcoal & Walnut Exfoliating Scrub',
    category: 'skincare',
    price: 19.00,
    rating: 4.7,
    ratingCount: 132,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601049676099-e7ed07d825b0?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'An advanced polishing face scrub formulated with Activated Bamboo Charcoal and finely ground Walnut shells to lift stubborn impurities, blackheads, and dead epidermal cells, leaving skin unbelievably smooth.',
    ingredients: [
      'Activated Bamboo Charcoal',
      'Fine Walnut Shell Granules (Juglans Regia)',
      'Cold-Pressed Apricot Kernel Oil',
      'Vitamin E (Tocopherol)'
    ],
    benefits: [
      'Draws out atmospheric pollutants, micro-dirt, and deep-seated blackheads',
      'Polishes and refines dry, flaky skin for an instantly radiant complexion',
      'Apricot oil ensures skin remains soft and nourished after exfoliation',
      '100% natural scrubbing particles; zero microplastic beads used'
    ],
    directions: [
      'Moisten skin thoroughly with warm water.',
      'Gently massage the scrub in circular motions over your face, avoiding the eye contour.',
      'Focus on the nose, T-zone, and chin areas.',
      'Rinse off well and pat dry. Use twice a week.'
    ],
    features: ['Natural Exfoliants', 'Deep Purifying', 'Eco-Friendly', 'Made in India'],
    reviews: [
      { id: 'rev-s6-1', userName: 'Karan J.', rating: 4.8, comment: 'Hands down the best scrub! The walnut shells are fine and don’t scratch my skin, and the charcoal really cleanses.', date: '2026-05-28' }
    ]
  },
  {
    id: 'skincare-7',
    name: 'Saffron & Shea Butter Radiance Moisturizer',
    category: 'skincare',
    price: 28.00,
    discountPrice: 24.00,
    rating: 4.9,
    ratingCount: 198,
    images: [
      'https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611080531707-f61b4faec6cc?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A luxurious, whipped Ayurvedic face cream blending hand-harvested Kashmiri Saffron filaments with raw Shea Butter. This rich moisturizer delivers 24-hour intense nourishment while brightening and evening out the skin tone.',
    ingredients: [
      'Pure Kashmiri Saffron (Kumkumadi Extract)',
      'Raw Organic Shea Butter',
      'Almond Oil',
      'Wheatgerm Oil (Rich in Vitamin E)',
      'Sandalwood Hydrosol'
    ],
    benefits: [
      'Deeply conditions skin, restoring elasticity and natural bounce',
      'Illuminates dull complexion and reduces the look of dry lines',
      'Whipped texture melts quickly into skin without feeling greasy',
      'Extremely soothing for dry, sensitive, or mature skin types'
    ],
    directions: [
      'Apply a small dab onto clean, toned face and neck.',
      'Smooth over with light, sweeping upward strokes.',
      'Use morning and evening as the final step in your hydration ritual.'
    ],
    features: ['Ultra-Hydrating', 'Cruelty-Free', 'Shea Butter enriched', 'Handmade'],
    reviews: [
      { id: 'rev-s7-1', userName: 'Nutan M.', rating: 5, comment: 'So incredibly velvety! My dry patches disappeared within two days and my skin looks absolutely glowing.', date: '2026-06-25' }
    ]
  },
  {
    id: 'skincare-8',
    name: 'Sandalwood & Zinc Matte Shield Sunscreen SPF 50',
    category: 'skincare',
    price: 25.00,
    rating: 4.8,
    ratingCount: 167,
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A broad-spectrum, mineral-based physical sunscreen offering superior UVA/UVB defense. Crafted with therapeutic Sandalwood extract, cooling Aloe Vera, and non-nano Zinc Oxide, it provides a flawless matte finish without any white cast.',
    ingredients: [
      'Non-nano Zinc Oxide (Natural Mineral UV Filter)',
      'White Sandalwood (Chandana) Extract',
      'Aloe Vera Leaf Juice',
      'Green Tea Extract'
    ],
    benefits: [
      'Guards against sunburns, premature cellular aging, and sun spots',
      'Sandalwood soothes solar inflammation and keeps skin beautifully calm',
      'Lightweight, sweat-resistant, and oil-controlling matte formula',
      '100% reef-safe, biodegradable, and chemical filter-free'
    ],
    directions: [
      'Apply generously over your face, neck, and exposed skin 15 minutes before stepping outdoors.',
      'Reapply every 2 hours if swimming, sweating, or spending prolonged periods under direct sunlight.'
    ],
    features: ['Broad Spectrum SPF 50', 'Reef-Safe', 'Mineral Sunscreen', 'No White Cast'],
    reviews: [
      { id: 'rev-s8-1', userName: 'Vikash G.', rating: 4.7, comment: 'Finally a natural mineral sunscreen that doesn’t turn me into a ghost! The sandalwood aroma is gorgeous.', date: '2026-06-18' }
    ]
  },

  // --- ADDITIONAL HAIR CARE ---
  {
    id: 'haircare-5',
    name: 'Extra Virgin Cold-Pressed Coconut Hair Oil',
    category: 'haircare',
    price: 18.00,
    rating: 4.9,
    ratingCount: 220,
    images: [
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop'
    ],
    description: '100% pure and unrefined extra virgin coconut oil extracted from fresh coconut milk using a cold-pressed centrifuge method. It penetrates deep into hair follicles to prevent protein loss and promote luxurious thick growth.',
    ingredients: [
      '100% Pure Extra Virgin Centrifuged Coconut Oil (Cocos Nucifera)'
    ],
    benefits: [
      'Improves hair protein retention, curbing splits, dryness, and structural breakage',
      'Deeply conditions the scalp, fighting flakiness and keeping roots sturdy',
      'Acts as a perfect multi-purpose elixir for hair, body skin, and cuticles',
      'Zero heat treatment, zero chemical refinement, pure raw coconut nutrients'
    ],
    directions: [
      'Warm a few tablespoons between your hands.',
      'Gently apply onto your scalp and hair length, massaging lovingly.',
      'Leave on for 1-2 hours or overnight before a mild herbal shampoo wash.'
    ],
    features: ['Cold-Pressed', '100% Organic', 'Multipurpose', 'Chemical-Free'],
    reviews: [
      { id: 'rev-h5-1', userName: 'Anjali S.', rating: 5, comment: 'The quality is unmatched. It smells of real, sweet, freshly cut coconuts. Highly recommended for hot-oil scalp massages.', date: '2026-05-12' }
    ]
  },
  {
    id: 'haircare-6',
    name: 'Hibiscus & Henna Revitalizing Shampoo',
    category: 'haircare',
    price: 22.00,
    discountPrice: 19.00,
    rating: 4.8,
    ratingCount: 154,
    images: [
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A botanical hair wash rich in fresh Hibiscus petals and organic Henna leaves. Specially formulated to revitalize color vibrancy, seal structural hair cuticles, and inject luminous bounce and body.',
    ingredients: [
      'Hibiscus Rosa-Sinensis Flower Infusion',
      'Organic Lawsonia Inermis (Henna) Extract',
      'Reetha (Natural Soapnut) Extract',
      'Jojoba Seed Oil'
    ],
    benefits: [
      'Restores moisture and luster to dry, damaged, or chemically processed hair',
      'Prevents premature hair thinning and volumizes hair strands naturally',
      'Locks in natural hair color, keeping highlights and henna tones glowing',
      'Sulfate-free formulation that cleanses without harsh detergent stripping'
    ],
    directions: [
      'Apply to thoroughly wet hair.',
      'Massage into the scalp and throughout the strands to work up a gentle natural lather.',
      'Rinse with warm water and follow with conditioner.'
    ],
    features: ['Sulfate-Free', 'Color Safe', 'Rich Botanicals', 'Made in India'],
    reviews: [
      { id: 'rev-h6-1', userName: 'Pooja T.', rating: 4.8, comment: 'Leaves my hair feeling so bouncy! The natural hibiscus extracts give such a luxury salon finish.', date: '2026-06-11' }
    ]
  },
  {
    id: 'haircare-7',
    name: 'Amla & Fenugreek Volumizing Conditioner',
    category: 'haircare',
    price: 23.00,
    rating: 4.7,
    ratingCount: 129,
    images: [
      'https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A nutritious, hair-fortifying conditioner fusing mineral-rich Amla (Gooseberry) with mucilage-rich Fenugreek (Methi) seeds. It detangles thick hair instantly, fills micro-gaps in shafts, and builds weightless, beautiful volume.',
    ingredients: [
      'Fresh Amla Fruit Liquid Extract',
      'Methi (Fenugreek) Seed Mucilage',
      'Organic Sesame Oil',
      'Hydrolyzed Soy Protein'
    ],
    benefits: [
      'Provides intense slip for effortless, damage-free detangling',
      'Fenugreek mucilage forms a protective coat, volumizing and thickening flat hair',
      'Amla feeds vitamin C straight into strands, boosting gorgeous shine',
      'Free from chemical heavy silicones that cause follicle buildup'
    ],
    directions: [
      'Squeeze out excess water after washing.',
      'Apply conditioner evenly starting from mid-shaft down to your tips.',
      'Comb through with fingers or a wide-tooth comb. Leave for 3 minutes.',
      'Rinse out completely with cool water.'
    ],
    features: ['Silicone-Free', 'Volumizing', 'Amla enriched', 'Bio-degradable'],
    reviews: [
      { id: 'rev-h7-1', userName: 'Gaurav P.', rating: 4.7, comment: 'This conditioner is amazing. It makes my dry curly hair super manageable without weighing down the curls. The fenugreek smells wonderful.', date: '2026-05-19' }
    ]
  },
  {
    id: 'haircare-8',
    name: 'Argan & Bhringraj Repairing Hair Serum',
    category: 'haircare',
    price: 30.00,
    discountPrice: 26.00,
    rating: 4.9,
    ratingCount: 184,
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A revolutionary, high-shine hair serum combining the ancient scalp-healing power of Bhringraj oil with cold-pressed Moroccan Argan oil. This weightless leave-in shield seals splitting ends and tames humidity frizz instantly.',
    ingredients: [
      'Organic Cold-Pressed Moroccan Argan Oil',
      'Eclipta Alba (Bhringraj) Oil Extract',
      'Golden Jojoba Seed Oil',
      'Sweet Almond Kernel Extract',
      'Lavender Essential Oil'
    ],
    benefits: [
      'Instantly tames flyaways, split ends, and dry frizzy textures',
      'Forms a lightweight shield protecting hair from urban heat and UV damage',
      'Bhringraj extract strengthens the structural integrity of hair fibers',
      'Non-greasy, fast-absorbing botanical oil blend; free from volatile silicones'
    ],
    directions: [
      'Dispense 2-3 drops of serum onto your palms and rub them together.',
      'Work evenly through damp, towel-dried, or dry hair, focusing on mid-lengths and ends.',
      'Leave in. Perfect as a pre-styling shield or a daily styling primer.'
    ],
    features: ['Silicone-Free', 'High Gloss', 'Frizz Control', 'Thermal Protection'],
    reviews: [
      { id: 'rev-h8-1', userName: 'Ritu C.', rating: 5, comment: 'Just a tiny drop of this serum keeps my hair completely smooth and frizz-free all day long. It has a magical herbal lavender scent!', date: '2026-06-22' }
    ]
  },

  // --- ADDITIONAL CLOTHING WEAR ---
  {
    id: 'clothing-5',
    name: 'Chanderi Silk Handloom Saree',
    category: 'clothing',
    price: 135.00,
    discountPrice: 120.00,
    rating: 4.9,
    ratingCount: 46,
    images: [
      'https://images.unsplash.com/photo-1610030469933-98e550d6193c?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A breathtaking, traditional Chanderi Saree woven by master weavers in India. Crafted with a delicate blend of premium organic cotton and fine mulberry silk, it is decorated with intricate golden Zari motifs and features a luxurious gossamer border.',
    ingredients: [
      '70% Pure Mulberry Silk',
      '30% Organic Fine Cotton (Handspun)',
      'Intricate Golden Zari Embroidery Threads'
    ],
    benefits: [
      'Feather-light, semi-sheer texture with an extremely elegant royal sheen',
      'Extremely soft on the skin and drapes with majestic fluid grace',
      'Keeps you comfortable for festive wear across both warm and cool seasons',
      'Supports the livelihood of multi-generational rural handloom weaving families'
    ],
    directions: [
      'Dry clean only to maintain the delicate golden Zari embroidery.',
      'Store wrapped in a soft white muslin cloth in a dry, ventilated cupboard.'
    ],
    features: ['Handloom Certified', 'Silk & Cotton Blend', 'Bespoke Golden Zari', 'Fair Trade'],
    reviews: [
      { id: 'rev-c5-1', userName: 'Vandana S.', rating: 5, comment: 'The sheer elegance of this Chanderi saree is beyond words. It drapes beautifully and the gold work is stunning!', date: '2026-06-15' }
    ]
  },
  {
    id: 'clothing-6',
    name: 'Elegant Hand-Block Printed Cotton Kurta',
    category: 'clothing',
    price: 52.00,
    rating: 4.8,
    ratingCount: 95,
    images: [
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A beautifully structured women’s A-line kurta crafted in 100% long-staple cotton fabric. Hand-block printed by traditional artisans using earthy wooden stamps and eco-friendly plant colors, it features comfortable side slits and an exquisite neckline detail.',
    ingredients: [
      '100% Long-Staple Premium Cotton',
      'All-Natural Organic Plant Colors'
    ],
    benefits: [
      'Extremely lightweight, soft, and highly sweat-absorbent',
      'Stitch-perfect fit with relaxed side-slits for comfortable everyday wear',
      'Earthy, beautiful hand-made motifs ensure your kurta is unique',
      'Crafted using ancient sustainable block printing techniques'
    ],
    directions: [
      'Handwash separately in cold water with a gentle detergent.',
      'Do not soak. Line dry flat in shaded areas. Iron on medium setting.'
    ],
    features: ['100% Organic Cotton', 'Hand-Block Printed', 'Plant Dyed', 'Eco-Safe'],
    reviews: [
      { id: 'rev-c6-1', userName: 'Rashmi D.', rating: 5, comment: 'Fabulous hand-block prints! The colors are beautifully earthy and the cotton is so soft, it feels like a breeze.', date: '2026-06-08' }
    ]
  },
  {
    id: 'clothing-7',
    name: 'Organic Slub Cotton Minimalist T-Shirt',
    category: 'clothing',
    price: 35.00,
    discountPrice: 28.00,
    rating: 4.6,
    ratingCount: 110,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'A super-soft, premium everyday essential crewneck tee crafted in organic slub cotton. It features a unique rustic textured surface with high-performance breathability and is fully dyed using zero harsh chemical compounds.',
    ingredients: [
      '100% Certified Organic Cotton (Slub-spun)'
    ],
    benefits: [
      'Offers a distinct textured organic weave instead of standard synthetic feel',
      'Hypoallergenic cotton blend is extremely comfortable for active wear',
      'Perfect casual pairing for jeans, linen trousers, or handspun shorts',
      '100% bio-degradable fibers; ethically sourced and stitched'
    ],
    directions: [
      'Machine wash cold with like colors.',
      'Tumble dry low or air dry naturally to save energy. Warm iron if needed.'
    ],
    features: ['100% Organic', 'Hypoallergenic', 'Slub Texture', 'Fair Trade'],
    reviews: [
      { id: 'rev-c7-1', userName: 'Rahul V.', rating: 4.6, comment: 'Finally a t-shirt that is actually breathable! The slub weave gives it such a premium, textured look.', date: '2026-05-30' }
    ]
  },
  {
    id: 'clothing-8',
    name: 'Premium Linen Mandarin Collar Shirt',
    category: 'clothing',
    price: 68.00,
    rating: 4.7,
    ratingCount: 78,
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop'
    ],
    description: 'An exquisitely tailored smart-casual shirt sculpted in organic flax linen. Boasting a clean, minimalist mandarin collar and real coconut shell buttons, it provides a breezy, high-comfort drape for the modern gentleman.',
    ingredients: [
      '100% Pure Organic Flax Linen',
      'Handcrafted Coconut Shell Buttons'
    ],
    benefits: [
      'Unmatched skin-cooling capability, keeping you dry in warm humidity',
      'Premium classic mandarin collar fits beautifully across casual and semi-formal wear',
      'Natural, eco-conscious buttons and plant-derived dyes',
      'Woven by traditional cooperatives under fair-trade living standards'
    ],
    directions: [
      'Hand wash or machine wash cold on a gentle cycle.',
      'Do not bleach. Hang dry to retain structure. Warm steam iron.'
    ],
    features: ['100% Organic Linen', 'Coconut Shell Buttons', 'Minimalist Design', 'Fair Trade'],
    reviews: [
      { id: 'rev-c8-1', userName: 'Dev J.', rating: 4.8, comment: 'This mandarin collar shirt is absolute perfection. The linen feels amazingly high-end and is super breathable.', date: '2026-06-14' }
    ]
  }
];
