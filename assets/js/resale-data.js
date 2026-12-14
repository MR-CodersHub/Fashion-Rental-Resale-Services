/* ==========================================================================
   ReWear – Resale Marketplace Datasets
   Demonstration pre-loved listings structured for future backend integration
   ========================================================================== */

(function (global) {
  const CONDITION_GRADES = {
    'Like New': 'Worn once or unworn; no visible signs of wear.',
    Excellent: 'Gently worn with minimal, barely noticeable signs of prior use.',
    Good: 'Well cared for with light natural wear clearly disclosed in listing notes.',
    Fair: 'Visible character or minor wear noted upfront and reflected in pricing.'
  };

  const RESALE_CATEGORIES = [
    {
      id: 'womens',
      label: "Women's Wear",
      description: 'Pre-loved tailored blazers, pleated dresses, and timeless outerwear ready for a second wardrobe.',
      image: '../assets/images/runway/women/look-04-model.jpg',
      alt: "Pre-loved women's beige cropped jacket and pleated trousers"
    },
    {
      id: 'mens',
      label: "Men's Wear",
      description: 'Previously owned linen suiting, structured wool coats, and crisp Mandarin-collar shirts.',
      image: '../assets/images/runway/men/look-02-model.jpg',
      alt: "Pre-loved men's sandstone tan tailored two-piece suit"
    },
    {
      id: 'ethnic',
      label: 'Ethnic & Traditional',
      description: 'Handwoven sarees, embroidered festive kurtas, and heritage drapes passed on with care.',
      image: '../assets/images/runway/ethnic/look-01-model.jpg',
      alt: 'Pre-loved lavender and emerald woven Kanjeevaram silk saree'
    },
    {
      id: 'casual',
      label: 'Casual & Everyday',
      description: 'Relaxed organic cotton hoodies, heavyweight tees, and everyday neutral trench layers.',
      image: '../assets/images/runway/casual/look-03-model.jpg',
      alt: 'Pre-loved olive-beige trench coats over ribbed knitwear'
    },
    {
      id: 'occasion',
      label: 'Occasion Wear',
      description: 'Evening shimmer silhouettes and architectural formal suiting for milestone moments.',
      image: '../assets/images/runway/women/look-02-model.jpg',
      alt: 'Pre-loved black shimmer V-neck evening dress'
    },
    {
      id: 'accessories',
      label: 'Bags & Accessories',
      description: 'Previously owned leather boots, sculpted jewellery, and eyewear with enduring appeal.',
      image: '../assets/images/products/accessories/a4-boots.jpg',
      alt: 'Pre-loved black lace-up leather boots'
    }
  ];

  // Featured Garments for Section 3: Interactive Second-Life Studio
  const STUDIO_GARMENTS = [
    {
      productId: 'rw-resale-01',
      name: 'Tailored Beige Linen Blazer',
      brand: 'ReWear Archive Edit',
      category: "Women's Wear",
      material: '100% European Flax Linen',
      size: 'M (Chest 38")',
      condition: 'Like New',
      price: 5400,
      originalPrice: 11200,
      imperfections: 'None observed on exterior or lining.',
      careInstructions: 'Dry clean or gentle steam only.',
      story: 'Single-breasted neutral linen blazer with structured notched lapels and tonal horn button closure.',
      mainImage: '../assets/images/showroom/blazer-front.png',
      sideImage: '../assets/images/showroom/blazer-side.png',
      lenses: [
        { label: 'Notched Lapel & Collar', x: 46, y: 26, detail: 'Crisp folded collar edge with clean inner lining.', crop: '../assets/images/showroom/blazer-side.png' },
        { label: 'Linen Weave Texture', x: 38, y: 48, detail: 'Natural slubbed flax-linen texture in warm beige.', crop: '../assets/images/showroom/blazer-front.png' },
        { label: 'Hem & Cuff Finishing', x: 64, y: 66, detail: 'Intact sleeve cuffs and smooth straight pocket flaps.', crop: '../assets/images/showroom/blazer-front.png' }
      ]
    },
    {
      productId: 'rw-resale-02',
      name: 'Oatmeal Belted Trench Coat',
      brand: 'Studio Loom',
      category: 'Casual & Everyday',
      material: 'Cotton-Gabardine Blend',
      size: 'S / M (Relaxed Fit)',
      condition: 'Excellent',
      price: 6400,
      originalPrice: 13500,
      imperfections: 'Very faint creasing along waist tie from prior gentle wear.',
      careInstructions: 'Spot clean or professional dry clean.',
      story: 'Classic double-breasted trench coat with storm flap, buckled sleeve straps, and matching waist belt.',
      mainImage: '../assets/images/showroom/trench-front.png',
      sideImage: '../assets/images/showroom/trench-side.png',
      lenses: [
        { label: 'Storm Flap & Buttons', x: 42, y: 28, detail: 'Tonal tortoise buttons and clean storm-flap stitching.', crop: '../assets/images/showroom/trench-front.png' },
        { label: 'Belted Waist Tie', x: 52, y: 50, detail: 'Original matching fabric belt with intact belt loops.', crop: '../assets/images/showroom/trench-front.png' },
        { label: 'Buckled Cuff Detail', x: 74, y: 60, detail: 'Adjustable cuff tabs with intact hardware.', crop: '../assets/images/showroom/trench-side.png' }
      ]
    },
    {
      productId: 'rw-resale-03',
      name: 'Pista Embroidered Festive Kurta',
      brand: 'Aangan Handloom',
      category: 'Ethnic & Traditional',
      material: 'Chanderi Silk-Cotton Blend',
      size: 'M (Bust 38")',
      condition: 'Like New',
      price: 4500,
      originalPrice: 8900,
      imperfections: 'No loose threads or pulls on embroidery.',
      careInstructions: 'Dry clean recommended.',
      story: 'Pista green straight-cut festive kurta featuring tonal floral threadwork around the split neckline.',
      mainImage: '../assets/images/showroom/kurta-front.png',
      sideImage: '../assets/images/showroom/kurta-side.png',
      lenses: [
        { label: 'Neckline Threadwork', x: 50, y: 30, detail: 'Delicate tonal embroidery framing the split collar.', crop: '../assets/images/showroom/kurta-front.png' },
        { label: 'Sheer Chanderi Drape', x: 46, y: 58, detail: 'Lightweight luminous weave with soft natural sheen.', crop: '../assets/images/showroom/kurta-front.png' },
        { label: 'Sleeve Cuff Trim', x: 26, y: 54, detail: 'Embroidered three-quarter sleeve border.', crop: '../assets/images/showroom/kurta-side.png' }
      ]
    },
    {
      productId: 'rw-resale-04',
      name: 'Ivory Mandarin Linen Shirt',
      brand: 'Kora Menswear',
      category: "Men's Wear",
      material: '100% Breathable Linen',
      size: 'L (Chest 42")',
      condition: 'Excellent',
      price: 3400,
      originalPrice: 6800,
      imperfections: 'Softened natural linen drape from one gentle wash.',
      careInstructions: 'Cold gentle wash, line dry in shade.',
      story: 'Minimalist ivory Mandarin-collar long-sleeve shirt with tonal button placket.',
      mainImage: '../assets/images/showroom/shirt-front.png',
      sideImage: '../assets/images/showroom/shirt-side.png',
      lenses: [
        { label: 'Mandarin Collar', x: 50, y: 24, detail: 'Structured stand collar with clean topstitching.', crop: '../assets/images/showroom/shirt-front.png' },
        { label: 'Tonal Button Placket', x: 50, y: 48, detail: 'All original matte buttons intact.', crop: '../assets/images/showroom/shirt-front.png' },
        { label: 'Side Gusset & Cuff', x: 34, y: 66, detail: 'Double-buttoned cuffs and curved shirttail hem.', crop: '../assets/images/showroom/shirt-side.png' }
      ]
    }
  ];

  // Browsable Pre-Loved Catalogue (12 items)
  const RESALE_CATALOGUE = [
    {
      productId: 'rw-resale-01',
      name: 'Tailored Beige Linen Blazer',
      brand: 'ReWear Archive Edit',
      category: 'womens',
      categoryLabel: "Women's Wear",
      gender: "Women's Wear",
      price: 5400,
      originalPrice: 11200,
      sizes: ['M'],
      condition: 'Like New',
      colour: 'Beige',
      material: '100% Flax Linen',
      available: true,
      popularity: 98,
      dateAdded: '2026-12-13',
      mainImage: '../assets/images/showroom/blazer-front.png',
      galleryImages: ['../assets/images/showroom/blazer-front.png', '../assets/images/showroom/blazer-side.png'],
      imperfections: 'None observed.',
      careInstructions: 'Dry clean or gentle steam.',
      description: 'Single-breasted neutral linen blazer with notched lapels and clean inner lining.'
    },
    {
      productId: 'rw-resale-02',
      name: 'Oatmeal Belted Trench Coat',
      brand: 'Studio Loom',
      category: 'casual',
      categoryLabel: 'Casual & Everyday',
      gender: "Women's Wear",
      price: 6400,
      originalPrice: 13500,
      sizes: ['S', 'M'],
      condition: 'Excellent',
      colour: 'Beige',
      material: 'Cotton Gabardine',
      available: true,
      popularity: 96,
      dateAdded: '2026-12-14',
      mainImage: '../assets/images/showroom/trench-front.png',
      galleryImages: ['../assets/images/showroom/trench-front.png', '../assets/images/showroom/trench-side.png'],
      imperfections: 'Light creasing on waist belt.',
      careInstructions: 'Professional dry clean.',
      description: 'Double-breasted gabardine trench coat with storm flap and buckled cuffs.'
    },
    {
      productId: 'rw-resale-03',
      name: 'Pista Embroidered Festive Kurta',
      brand: 'Aangan Handloom',
      category: 'ethnic',
      categoryLabel: 'Ethnic & Traditional',
      gender: "Women's Wear",
      price: 4500,
      originalPrice: 8900,
      sizes: ['M'],
      condition: 'Like New',
      colour: 'Green',
      material: 'Chanderi Silk-Cotton',
      available: true,
      popularity: 95,
      dateAdded: '2026-12-12',
      mainImage: '../assets/images/showroom/kurta-front.png',
      galleryImages: ['../assets/images/showroom/kurta-front.png', '../assets/images/showroom/kurta-side.png'],
      imperfections: 'None observed.',
      careInstructions: 'Dry clean recommended.',
      description: 'Pista green straight-cut kurta with tonal floral embroidery.'
    },
    {
      productId: 'rw-resale-04',
      name: 'Ivory Mandarin Linen Shirt',
      brand: 'Kora Menswear',
      category: 'mens',
      categoryLabel: "Men's Wear",
      gender: "Men's Wear",
      price: 3400,
      originalPrice: 6800,
      sizes: ['L'],
      condition: 'Excellent',
      colour: 'Cream',
      material: '100% Linen',
      available: true,
      popularity: 91,
      dateAdded: '2026-12-11',
      mainImage: '../assets/images/showroom/shirt-front.png',
      galleryImages: ['../assets/images/showroom/shirt-front.png', '../assets/images/showroom/shirt-side.png'],
      imperfections: 'Softened linen hand-feel from one gentle wash.',
      careInstructions: 'Cold gentle wash, line dry.',
      description: 'Crisp ivory Mandarin-collar linen shirt for warm-weather dressing.'
    },
    {
      productId: 'rw-resale-05',
      name: 'Sage Pleated Midi Dress',
      brand: 'Atelier Vana',
      category: 'occasion',
      categoryLabel: 'Occasion Wear',
      gender: "Women's Wear",
      price: 5900,
      originalPrice: 12000,
      sizes: ['S'],
      condition: 'Like New',
      colour: 'Green',
      material: 'Crepe-Georgette Blend',
      available: true,
      popularity: 94,
      dateAdded: '2026-12-10',
      mainImage: '../assets/images/showroom/dress-front.png',
      galleryImages: ['../assets/images/showroom/dress-front.png', '../assets/images/showroom/dress-side.png'],
      imperfections: 'None observed.',
      careInstructions: 'Steam lightly; dry clean.',
      description: 'Sleeveless sage green knife-pleated midi dress with clean round neckline.'
    },
    {
      productId: 'rw-resale-06',
      name: 'Deep Olive Oversized Hoodie',
      brand: 'North & Loom',
      category: 'casual',
      categoryLabel: 'Casual & Everyday',
      gender: 'Unisex',
      price: 2900,
      originalPrice: 5400,
      sizes: ['L', 'XL'],
      condition: 'Good',
      colour: 'Green',
      material: '100% Organic Cotton Fleece',
      available: true,
      popularity: 88,
      dateAdded: '2026-12-09',
      mainImage: '../assets/images/showroom/hoodie-front.png',
      galleryImages: ['../assets/images/showroom/hoodie-front.png', '../assets/images/showroom/hoodie-side.png'],
      imperfections: 'Very mild surface softness on cuffs from prior wear.',
      careInstructions: 'Cold machine wash inside out.',
      description: 'Heavyweight 420gsm deep olive fleece hoodie with kangaroo pocket.'
    },
    {
      productId: 'rw-resale-07',
      name: 'Charcoal Cropped Field Jacket',
      brand: 'Kora Menswear',
      category: 'mens',
      categoryLabel: "Men's Wear",
      gender: "Men's Wear",
      price: 5200,
      originalPrice: 9800,
      sizes: ['M', 'L'],
      condition: 'Excellent',
      colour: 'Charcoal',
      material: 'Brushed Cotton Twill',
      available: true,
      popularity: 90,
      dateAdded: '2026-12-08',
      mainImage: '../assets/images/showroom/jacket-front.png',
      galleryImages: ['../assets/images/showroom/jacket-front.png', '../assets/images/showroom/jacket-side.png'],
      imperfections: 'Light natural fade along pocket edges.',
      careInstructions: 'Spot clean or cold gentle wash.',
      description: 'Structured warm charcoal field jacket with dual chest flap pockets.'
    },
    {
      productId: 'rw-resale-08',
      name: 'Sage Heavyweight Crew Tee',
      brand: 'North & Loom',
      category: 'casual',
      categoryLabel: 'Casual & Everyday',
      gender: 'Unisex',
      price: 1450,
      originalPrice: 2800,
      sizes: ['M'],
      condition: 'Like New',
      colour: 'Green',
      material: 'Combed Organic Cotton',
      available: true,
      popularity: 85,
      dateAdded: '2026-12-07',
      mainImage: '../assets/images/showroom/tee-front.png',
      galleryImages: ['../assets/images/showroom/tee-front.png', '../assets/images/showroom/tee-side.png'],
      imperfections: 'None observed.',
      careInstructions: 'Machine wash cold.',
      description: 'Boxy relaxed-fit crew tee in muted sage green.'
    },
    {
      productId: 'rw-resale-09',
      name: 'Lavender & Emerald Silk Saree',
      brand: 'Kaveri Weaves',
      category: 'ethnic',
      categoryLabel: 'Ethnic & Traditional',
      gender: "Women's Wear",
      price: 11800,
      originalPrice: 21500,
      sizes: ['Free Size'],
      condition: 'Like New',
      colour: 'Green',
      material: 'Pure Woven Silk',
      available: true,
      popularity: 99,
      dateAdded: '2026-12-13',
      mainImage: '../assets/images/products/ethnic/e1-saree.jpg',
      galleryImages: ['../assets/images/products/ethnic/e1-saree.jpg', '../assets/images/products/ethnic/e1-blouse.jpg'],
      imperfections: 'Worn once; crisp zari border intact.',
      careInstructions: 'Dry clean only; store in muslin.',
      description: 'Handwoven lavender-silver silk saree with emerald zari border.'
    },
    {
      productId: 'rw-resale-10',
      name: 'Black Lace-Up Leather Boots',
      brand: 'Terra Footwear',
      category: 'accessories',
      categoryLabel: 'Bags & Accessories',
      gender: 'Unisex',
      price: 3600,
      originalPrice: 7400,
      sizes: ['M'],
      condition: 'Good',
      colour: 'Charcoal',
      material: 'Full-Grain Leather',
      available: true,
      popularity: 87,
      dateAdded: '2026-12-06',
      mainImage: '../assets/images/products/accessories/a4-boots.jpg',
      galleryImages: ['../assets/images/products/accessories/a4-boots.jpg'],
      imperfections: 'Light natural creasing across toe box.',
      careInstructions: 'Wipe with damp cloth and condition leather.',
      description: 'Matte-black lace-up leather boots with lugged sole.'
    },
    {
      productId: 'rw-resale-11',
      name: 'Gold Botanical Leaf Necklace',
      brand: 'Sona Studio',
      category: 'accessories',
      categoryLabel: 'Bags & Accessories',
      gender: "Women's Wear",
      price: 1950,
      originalPrice: 3600,
      sizes: ['Free Size'],
      condition: 'Like New',
      colour: 'Beige',
      material: 'Gold-Plated Brass',
      available: true,
      popularity: 89,
      dateAdded: '2026-12-05',
      mainImage: '../assets/images/products/accessories/a1-necklace.jpg',
      galleryImages: ['../assets/images/products/accessories/a1-necklace.jpg', '../assets/images/products/accessories/a1-cuff.jpg'],
      imperfections: 'None observed.',
      careInstructions: 'Keep dry; store in soft pouch.',
      description: 'Sculpted botanical leaf collar necklace in warm gold finish.'
    },
    {
      productId: 'rw-resale-12',
      name: 'Black Shimmer V-Neck Dress',
      brand: 'Atelier Vana',
      category: 'occasion',
      categoryLabel: 'Occasion Wear',
      gender: "Women's Wear",
      price: 7200,
      originalPrice: 14800,
      sizes: ['S'],
      condition: 'Excellent',
      colour: 'Charcoal',
      material: 'Metallic Knit Blend',
      available: true,
      popularity: 93,
      dateAdded: '2026-12-12',
      mainImage: '../assets/images/products/women/w2-dress.jpg',
      galleryImages: ['../assets/images/products/women/w2-dress.jpg'],
      imperfections: 'Tiny pull near inner hem, not visible when worn.',
      careInstructions: 'Dry clean only.',
      description: 'Fitted evening dress with plunging V-neckline and long sleeves.'
    }
  ];

  // Section 5: Interactive Garment Inspection Hotspots
  const INSPECTION_HOTSPOTS = [
    {
      id: 'fabric',
      label: '01 • Fabric Texture',
      title: 'Visible Weave & Material Integrity',
      description: 'Listings state the actual textile composition (such as cotton gabardine or flax linen) alongside natural surface texture photos.',
      image: '../assets/images/showroom/trench-front.png'
    },
    {
      id: 'stitching',
      label: '02 • Stitching & Seams',
      title: 'Reinforced Seams & Lapel Construction',
      description: 'Close inspection highlights collar joins, shoulder seams, and storm-flap topstitching so you can assess build quality.',
      image: '../assets/images/showroom/trench-side.png'
    },
    {
      id: 'buttons',
      label: '03 • Buttons & Hardware',
      title: 'Original Fasteners & Buckles',
      description: 'Every listing notes whether all original buttons, clasps, and cuff buckles are intact.',
      image: '../assets/images/products/women/w1-trench.jpg'
    },
    {
      id: 'wear',
      label: '04 • Disclosed Wear',
      title: 'Honest Condition Transparency',
      description: 'Any light creasing, fading, or minor wear from prior ownership is clearly written in the listing notes—never hidden.',
      image: '../assets/images/products/casual/c3-trench.jpg'
    },
    {
      id: 'pattern',
      label: '05 • Pattern & Detailing',
      title: 'Belt Loops, Pleats & Drape',
      description: 'Full-length and angle views show how pleats, belts, and tailoring sit naturally.',
      image: '../assets/images/runway/women/look-04-model.jpg'
    }
  ];

  const RESALE_FAQS = [
    {
      q: 'What does pre-loved mean on ReWear?',
      a: 'Pre-loved pieces are previously owned garments and accessories curated for resale so quality clothing can continue being worn rather than sitting unused.'
    },
    {
      q: 'How are garment conditions described?',
      a: 'Every listing uses one of four transparent grades—Like New, Excellent, Good, or Fair—matching the actual state of that specific item.'
    },
    {
      q: 'Are product photographs of the actual item?',
      a: 'In this demonstration preview, listings use curated showcase photography. When live seller listings are enabled, each listing will display photos of the exact garment being sold.'
    },
    {
      q: 'How can I check the size?',
      a: 'Each item lists its standard size label alongside fit notes and measurements where provided in Quick View and the Second-Life Studio.'
    },
    {
      q: 'Are minor imperfections disclosed?',
      a: 'Yes. Every listing includes an explicit Imperfections & Wear note so any light fading, creasing, or prior wear is visible before you choose.'
    },
    {
      q: 'Can I return or exchange a purchased item?',
      a: '[Placeholder: Return and exchange eligibility for pre-loved purchases will be specified in the ReWear Resale Policy prior to live checkout launch.]'
    },
    {
      q: 'How does the purchase process work?',
      a: 'You can explore listings, review condition notes, and add items to your Resale Bag in this frontend preview. Live payment and checkout processing will be connected at launch.'
    },
    {
      q: 'How can I list my clothing for resale?',
      a: '[Placeholder: Seller onboarding and listing submission guidelines will be available via the ReWear Seller Portal / Contact page.]'
    }
  ];

  global.ReWearResaleData = {
    CONDITION_GRADES,
    RESALE_CATEGORIES,
    STUDIO_GARMENTS,
    RESALE_CATALOGUE,
    INSPECTION_HOTSPOTS,
    RESALE_FAQS
  };
})(window);
