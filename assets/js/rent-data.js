/* ==========================================================================
   ReWear – Rental Marketplace Datasets
   Demonstration data structured for seamless future backend integration
   ========================================================================== */

(function (global) {
  const RENTAL_OCCASIONS = [
    {
      id: 'weddings',
      label: 'Weddings & Celebrations',
      shortTitle: 'Weddings',
      description:
        'Heirloom-inspired silk sarees, tailored formal suiting, and expressive festive pieces ready for milestone celebrations.',
      image: '../assets/images/runway/ethnic/look-01-model.jpg',
      alt: 'Woman in lavender and emerald woven silk saree for wedding celebrations'
    },
    {
      id: 'office',
      label: 'Office & Business',
      shortTitle: 'Office',
      description:
        'Crisp neutral blazers, structured trousers, and breathable linen layers tailored for meetings and gallery workdays.',
      image: '../assets/images/runway/women/look-03-model.jpg',
      alt: 'Woman in taupe plaid blazer browsing neutral officewear'
    },
    {
      id: 'parties',
      label: 'Parties & Evening Events',
      shortTitle: 'Evening',
      description:
        'Statement evening dresses, buckled formal jackets, and sculpted metallic accents for after-hours gatherings.',
      image: '../assets/images/runway/women/look-02-model.jpg',
      alt: 'Woman in black shimmer V-neck evening dress with gold necklace'
    },
    {
      id: 'everyday',
      label: 'Everyday Essentials',
      shortTitle: 'Everyday',
      description:
        'Relaxed trench coats, oversized wool layers, and effortless separates designed for comfortable daily rotation.',
      image: '../assets/images/runway/casual/look-03-model.jpg',
      alt: 'Models wearing relaxed olive-beige trench coats over ribbed knits'
    },
    {
      id: 'vacations',
      label: 'Vacations & Getaways',
      shortTitle: 'Getaways',
      description:
        'Lightweight ivory linen suiting, botanical camp shirts, and sunlit layers made for destination travel.',
      image: '../assets/images/runway/men/look-01-model.jpg',
      alt: 'Man wearing ivory linen blazer and botanical print resort shirt'
    },
    {
      id: 'festive',
      label: 'Festive & Traditional',
      shortTitle: 'Festive',
      description:
        'Richly bordered drapes, embroidered kurtas, and traditional jewellery curated for cultural evenings.',
      image: '../assets/images/runway/ethnic/look-03-model.jpg',
      alt: 'Woman wearing crimson silk saree with gold zari border and pearl choker'
    }
  ];

  // Duration pricing multipliers (transparent demo rates)
  const RENTAL_DURATIONS = [
    { days: 3, label: '3 Days', multiplier: 1.0, note: 'Standard short-occasion rental window.' },
    { days: 5, label: '5 Days', multiplier: 1.35, note: 'Extra buffer for travel and event prep.' },
    { days: 7, label: '7 Days', multiplier: 1.65, note: 'Full-week rotation for multi-day gatherings.' },
    { days: 10, label: '10 Days', multiplier: 2.05, note: 'Extended getaway or multi-event wear.' },
    { days: 15, label: '15 Days', multiplier: 2.6, note: 'Half-month wardrobe refresh window.' }
  ];

  // Interactive Rental Wardrobe (6 Categories with exact model-to-product visual matching)
  const WARDROBE_CATEGORIES = {
    womens: {
      id: 'womens',
      name: "Women's Wear",
      subtitle: 'Tailored Outerwear & Evening Silhouettes',
      items: [
        {
          id: 'rw-rent-w1',
          name: 'Khaki-Olive Buttoned Trench Coat',
          category: "Women's Wear",
          occasion: 'everyday',
          gender: "Women's Wear",
          basePrice3Days: 1250,
          retailPrice: 11800,
          sizes: ['XS', 'S', 'M', 'L'],
          available: true,
          durations: [3, 5, 7, 10],
          modelImage: '../assets/images/runway/women/look-01-model.jpg',
          productImage: '../assets/images/products/women/w1-trench.jpg',
          alt: 'Khaki-olive buttoned trench coat worn over black mock-neck knit'
        },
        {
          id: 'rw-rent-w2',
          name: 'Black Shimmer V-Neck Dress',
          category: "Women's Wear",
          occasion: 'parties',
          gender: "Women's Wear",
          basePrice3Days: 1450,
          retailPrice: 13500,
          sizes: ['XS', 'S', 'M'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/women/look-02-model.jpg',
          productImage: '../assets/images/products/women/w2-dress.jpg',
          alt: 'Black shimmer fitted V-neck evening dress'
        },
        {
          id: 'rw-rent-w3',
          name: 'Taupe Plaid Linen Blazer',
          category: "Women's Wear",
          occasion: 'office',
          gender: "Women's Wear",
          basePrice3Days: 1050,
          retailPrice: 9600,
          sizes: ['S', 'M', 'L'],
          available: true,
          durations: [3, 5, 7, 10, 15],
          modelImage: '../assets/images/runway/women/look-03-model.jpg',
          productImage: '../assets/images/products/women/w3-blazer.jpg',
          alt: 'Taupe plaid relaxed linen blazer'
        },
        {
          id: 'rw-rent-w4',
          name: 'Beige Box-Pleat Cropped Jacket',
          category: "Women's Wear",
          occasion: 'office',
          gender: "Women's Wear",
          basePrice3Days: 1200,
          retailPrice: 10900,
          sizes: ['XS', 'S', 'M', 'L'],
          available: true,
          durations: [3, 5, 7, 10],
          modelImage: '../assets/images/runway/women/look-04-model.jpg',
          productImage: '../assets/images/products/women/w4-jacket.jpg',
          alt: 'Beige box-pleat cropped jacket'
        }
      ]
    },

    mens: {
      id: 'mens',
      name: "Men's Wear",
      subtitle: 'Linen Suiting & Architectural Tailoring',
      items: [
        {
          id: 'rw-rent-m1',
          name: 'Ivory Horn-Button Linen Blazer',
          category: "Men's Wear",
          occasion: 'vacations',
          gender: "Men's Wear",
          basePrice3Days: 1350,
          retailPrice: 12400,
          sizes: ['S', 'M', 'L', 'XL'],
          available: true,
          durations: [3, 5, 7, 10],
          modelImage: '../assets/images/runway/men/look-01-model.jpg',
          productImage: '../assets/images/products/men/m1-blazer.jpg',
          alt: 'Ivory horn-button linen blazer over botanical shirt'
        },
        {
          id: 'rw-rent-m2',
          name: 'Sandstone Tan Tailored Suit',
          category: "Men's Wear",
          occasion: 'office',
          gender: "Men's Wear",
          basePrice3Days: 1500,
          retailPrice: 14200,
          sizes: ['M', 'L', 'XL'],
          available: true,
          durations: [3, 5, 7, 10],
          modelImage: '../assets/images/runway/men/look-02-model.jpg',
          productImage: '../assets/images/products/men/m2-suit.jpg',
          alt: 'Warm sandstone tan two-piece tailored suit'
        },
        {
          id: 'rw-rent-m3',
          name: 'Black Buckled Formal Jacket',
          category: "Men's Wear",
          occasion: 'parties',
          gender: "Men's Wear",
          basePrice3Days: 1650,
          retailPrice: 15800,
          sizes: ['S', 'M', 'L', 'XL'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/men/look-03-model.jpg',
          productImage: '../assets/images/products/men/m3-jacket.jpg',
          alt: 'Black buckled double-breasted formal suit jacket'
        },
        {
          id: 'rw-rent-m4',
          name: 'Charcoal Unstructured Blazer',
          category: "Men's Wear",
          occasion: 'everyday',
          gender: "Men's Wear",
          basePrice3Days: 1150,
          retailPrice: 10200,
          sizes: ['M', 'L', 'XL'],
          available: true,
          durations: [3, 5, 7, 10, 15],
          modelImage: '../assets/images/runway/men/look-04-model.jpg',
          productImage: '../assets/images/products/men/m4-blazer.jpg',
          alt: 'Charcoal unstructured blazer styled over white crew tee'
        }
      ]
    },

    ethnic: {
      id: 'ethnic',
      name: 'Ethnic Wear',
      subtitle: 'Ceremonial Sarees & Festive Heritage',
      items: [
        {
          id: 'rw-rent-e1',
          name: 'Lavender & Emerald Silk Saree',
          category: 'Ethnic Wear',
          occasion: 'weddings',
          gender: "Women's Wear",
          basePrice3Days: 1950,
          retailPrice: 18500,
          sizes: ['Free Size'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/ethnic/look-01-model.jpg',
          productImage: '../assets/images/products/ethnic/e1-saree.jpg',
          alt: 'Lavender-silver and emerald-green woven Kanjeevaram silk saree'
        },
        {
          id: 'rw-rent-e2',
          name: 'Dusty Rose Pleated Chiffon Saree',
          category: 'Ethnic Wear',
          occasion: 'festive',
          gender: "Women's Wear",
          basePrice3Days: 1300,
          retailPrice: 9800,
          sizes: ['Free Size'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/ethnic/look-02-model.jpg',
          productImage: '../assets/images/products/ethnic/e2-saree.jpg',
          alt: 'Dusty rose pleated chiffon saree with matching full-sleeve blouse'
        },
        {
          id: 'rw-rent-e3',
          name: 'Crimson Gold-Border Silk Saree',
          category: 'Ethnic Wear',
          occasion: 'weddings',
          gender: "Women's Wear",
          basePrice3Days: 2150,
          retailPrice: 21000,
          sizes: ['Free Size'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/ethnic/look-03-model.jpg',
          productImage: '../assets/images/products/ethnic/e3-saree.jpg',
          alt: 'Crimson silk saree with woven gold zari border'
        },
        {
          id: 'rw-rent-e4',
          name: 'Ivory Lace & Mirror-Work Saree',
          category: 'Ethnic Wear',
          occasion: 'festive',
          gender: "Women's Wear",
          basePrice3Days: 1250,
          retailPrice: 8900,
          sizes: ['Free Size'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/ethnic/look-04-model.jpg',
          productImage: '../assets/images/products/ethnic/e4-saree.jpg',
          alt: 'Ivory floral lace saree paired with colourful mirror-work blouse'
        }
      ]
    },

    casual: {
      id: 'casual',
      name: 'Casual Wear',
      subtitle: 'Relaxed Layers & Everyday Staples',
      items: [
        {
          id: 'rw-rent-c1',
          name: 'Charcoal Pinstripe Blazer',
          category: 'Casual Wear',
          occasion: 'everyday',
          gender: "Men's Wear",
          basePrice3Days: 1100,
          retailPrice: 9400,
          sizes: ['S', 'M', 'L'],
          available: true,
          durations: [3, 5, 7, 10, 15],
          modelImage: '../assets/images/runway/casual/look-01-model.jpg',
          productImage: '../assets/images/products/casual/c1-blazer.jpg',
          alt: 'Charcoal pinstripe double-breasted blazer'
        },
        {
          id: 'rw-rent-c2',
          name: 'Espresso Wool Overcoat',
          category: 'Casual Wear',
          occasion: 'vacations',
          gender: "Men's Wear",
          basePrice3Days: 1300,
          retailPrice: 12900,
          sizes: ['M', 'L', 'XL'],
          available: true,
          durations: [3, 5, 7, 10],
          modelImage: '../assets/images/runway/casual/look-02-model.jpg',
          productImage: '../assets/images/products/casual/c2-coat.jpg',
          alt: 'Dark espresso tailored wool overcoat'
        },
        {
          id: 'rw-rent-c3',
          name: 'Olive-Beige Relaxed Trench',
          category: 'Casual Wear',
          occasion: 'everyday',
          gender: 'Unisex',
          basePrice3Days: 1200,
          retailPrice: 11200,
          sizes: ['XS', 'S', 'M', 'L', 'XL'],
          available: true,
          durations: [3, 5, 7, 10, 15],
          modelImage: '../assets/images/runway/casual/look-03-model.jpg',
          productImage: '../assets/images/products/casual/c3-trench.jpg',
          alt: 'Unisex olive-beige relaxed button trench coat'
        }
      ]
    },

    occasion: {
      id: 'occasion',
      name: 'Occasion Wear',
      subtitle: 'Statement Silhouettes for Milestone Moments',
      items: [
        {
          id: 'rw-rent-o1',
          name: 'Evening Black Shimmer Dress',
          category: 'Occasion Wear',
          occasion: 'parties',
          gender: "Women's Wear",
          basePrice3Days: 1450,
          retailPrice: 13500,
          sizes: ['XS', 'S', 'M'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/women/look-02-model.jpg',
          productImage: '../assets/images/products/women/w2-dress.jpg',
          alt: 'Black shimmer V-neck evening dress'
        },
        {
          id: 'rw-rent-o2',
          name: 'Architectural Black Formal Suit',
          category: 'Occasion Wear',
          occasion: 'weddings',
          gender: "Men's Wear",
          basePrice3Days: 1650,
          retailPrice: 15800,
          sizes: ['M', 'L', 'XL'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/men/look-03-model.jpg',
          productImage: '../assets/images/products/men/m3-jacket.jpg',
          alt: 'Black buckled formal suit jacket and trousers'
        },
        {
          id: 'rw-rent-o3',
          name: 'Crimson Bridal Zari Saree',
          category: 'Occasion Wear',
          occasion: 'weddings',
          gender: "Women's Wear",
          basePrice3Days: 2150,
          retailPrice: 21000,
          sizes: ['Free Size'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/ethnic/look-03-model.jpg',
          productImage: '../assets/images/products/ethnic/e3-saree.jpg',
          alt: 'Crimson silk saree with gold border'
        }
      ]
    },

    accessories: {
      id: 'accessories',
      name: 'Accessories',
      subtitle: 'Jewellery, Eyewear & Footwear Accents',
      items: [
        {
          id: 'rw-rent-a1',
          name: 'Gold Botanical Leaf Necklace',
          category: 'Accessories',
          occasion: 'parties',
          gender: "Women's Wear",
          basePrice3Days: 400,
          retailPrice: 3200,
          sizes: ['Free Size'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/accessories/look-01-model.jpg',
          productImage: '../assets/images/products/accessories/a1-necklace.jpg',
          alt: 'Sculpted gold botanical leaf statement necklace'
        },
        {
          id: 'rw-rent-a2',
          name: 'Wire-Frame Aviator Sunglasses',
          category: 'Accessories',
          occasion: 'vacations',
          gender: 'Unisex',
          basePrice3Days: 350,
          retailPrice: 4100,
          sizes: ['Free Size'],
          available: true,
          durations: [3, 5, 7, 10],
          modelImage: '../assets/images/runway/accessories/look-02-model.jpg',
          productImage: '../assets/images/products/accessories/a2-glasses.jpg',
          alt: 'Wire-frame aviator sunglasses'
        },
        {
          id: 'rw-rent-a3',
          name: 'Polished Black Leather Oxfords',
          category: 'Accessories',
          occasion: 'office',
          gender: "Men's Wear",
          basePrice3Days: 650,
          retailPrice: 6800,
          sizes: ['M', 'L', 'XL'],
          available: true,
          durations: [3, 5, 7],
          modelImage: '../assets/images/runway/accessories/look-03-model.jpg',
          productImage: '../assets/images/products/accessories/a3-oxfords.jpg',
          alt: 'Polished black leather oxford dress shoes'
        },
        {
          id: 'rw-rent-a4',
          name: 'Black Lace-Up Combat Boots',
          category: 'Accessories',
          occasion: 'everyday',
          gender: 'Unisex',
          basePrice3Days: 550,
          retailPrice: 5900,
          sizes: ['S', 'M', 'L'],
          available: true,
          durations: [3, 5, 7, 10],
          modelImage: '../assets/images/runway/accessories/look-04-model.jpg',
          productImage: '../assets/images/products/accessories/a4-boots.jpg',
          alt: 'Black lace-up leather combat boots'
        }
      ]
    }
  };

  // Deduplicated Browsable Rental Catalogue (derived from WARDROBE_CATEGORIES + studio PNGs)
  const RENTAL_CATALOGUE = [
    {
      id: 'rw-cat-01',
      name: 'Khaki-Olive Buttoned Trench Coat',
      category: "Women's Wear",
      occasion: 'everyday',
      gender: "Women's Wear",
      basePrice3Days: 1250,
      retailPrice: 11800,
      sizes: ['XS', 'S', 'M', 'L'],
      available: true,
      durations: [3, 5, 7, 10],
      popularity: 97,
      dateAdded: '2026-12-12',
      image: '../assets/images/products/women/w1-trench.jpg',
      alt: 'Khaki-olive buttoned trench coat',
      note: 'Oversized tailored trench coat in water-resistant neutral gabardine.'
    },
    {
      id: 'rw-cat-02',
      name: 'Lavender & Emerald Silk Saree',
      category: 'Ethnic Wear',
      occasion: 'weddings',
      gender: "Women's Wear",
      basePrice3Days: 1950,
      retailPrice: 18500,
      sizes: ['Free Size'],
      available: true,
      durations: [3, 5, 7],
      popularity: 99,
      dateAdded: '2026-12-13',
      image: '../assets/images/products/ethnic/e1-saree.jpg',
      alt: 'Lavender and emerald woven silk saree',
      note: 'Woven Kanjeevaram-inspired silk saree with emerald zari border and blouse piece.'
    },
    {
      id: 'rw-cat-03',
      name: 'Sandstone Tan Tailored Suit',
      category: "Men's Wear",
      occasion: 'office',
      gender: "Men's Wear",
      basePrice3Days: 1500,
      retailPrice: 14200,
      sizes: ['M', 'L', 'XL'],
      available: true,
      durations: [3, 5, 7, 10],
      popularity: 95,
      dateAdded: '2026-12-11',
      image: '../assets/images/products/men/m2-suit.jpg',
      alt: 'Sandstone tan two-piece tailored suit',
      note: 'Two-piece notched-lapel suit tailored for daytime receptions and formal meetings.'
    },
    {
      id: 'rw-cat-04',
      name: 'Black Shimmer V-Neck Dress',
      category: 'Occasion Wear',
      occasion: 'parties',
      gender: "Women's Wear",
      basePrice3Days: 1450,
      retailPrice: 13500,
      sizes: ['XS', 'S', 'M'],
      available: true,
      durations: [3, 5, 7],
      popularity: 94,
      dateAdded: '2026-12-10',
      image: '../assets/images/products/women/w2-dress.jpg',
      alt: 'Black shimmer V-neck evening dress',
      note: 'Fitted evening dress with subtle metallic weave and long sleeves.'
    },
    {
      id: 'rw-cat-05',
      name: 'Ivory Horn-Button Linen Blazer',
      category: "Men's Wear",
      occasion: 'vacations',
      gender: "Men's Wear",
      basePrice3Days: 1350,
      retailPrice: 12400,
      sizes: ['S', 'M', 'L', 'XL'],
      available: true,
      durations: [3, 5, 7, 10],
      popularity: 91,
      dateAdded: '2026-12-09',
      image: '../assets/images/products/men/m1-blazer.jpg',
      alt: 'Ivory horn-button linen blazer',
      note: 'Unlined European-flax linen blazer built for warm-weather celebrations.'
    },
    {
      id: 'rw-cat-06',
      name: 'Crimson Gold-Border Silk Saree',
      category: 'Ethnic Wear',
      occasion: 'weddings',
      gender: "Women's Wear",
      basePrice3Days: 2150,
      retailPrice: 21000,
      sizes: ['Free Size'],
      available: true,
      durations: [3, 5, 7],
      popularity: 96,
      dateAdded: '2026-12-14',
      image: '../assets/images/products/ethnic/e3-saree.jpg',
      alt: 'Crimson silk saree with gold zari border',
      note: 'Ceremonial crimson weave with traditional gold-zari border.'
    },
    {
      id: 'rw-cat-07',
      name: 'Beige Box-Pleat Cropped Jacket',
      category: "Women's Wear",
      occasion: 'office',
      gender: "Women's Wear",
      basePrice3Days: 1200,
      retailPrice: 10900,
      sizes: ['XS', 'S', 'M', 'L'],
      available: true,
      durations: [3, 5, 7, 10],
      popularity: 90,
      dateAdded: '2026-12-08',
      image: '../assets/images/products/women/w4-jacket.jpg',
      alt: 'Beige box-pleat cropped jacket',
      note: 'Minimalist cropped jacket with architectural back pleat and wide sleeves.'
    },
    {
      id: 'rw-cat-08',
      name: 'Black Buckled Formal Suit',
      category: 'Occasion Wear',
      occasion: 'parties',
      gender: "Men's Wear",
      basePrice3Days: 1650,
      retailPrice: 15800,
      sizes: ['S', 'M', 'L', 'XL'],
      available: true,
      durations: [3, 5, 7],
      popularity: 93,
      dateAdded: '2026-12-07',
      image: '../assets/images/products/men/m3-jacket.jpg',
      alt: 'Black buckled double-breasted formal jacket',
      note: 'Structured black formal jacket with metallic waist hardware.'
    },
    {
      id: 'rw-cat-09',
      name: 'Olive-Beige Relaxed Trench',
      category: 'Casual Wear',
      occasion: 'everyday',
      gender: 'Unisex',
      basePrice3Days: 1200,
      retailPrice: 11200,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      available: true,
      durations: [3, 5, 7, 10, 15],
      popularity: 92,
      dateAdded: '2026-12-06',
      image: '../assets/images/products/casual/c3-trench.jpg',
      alt: 'Olive-beige relaxed unisex trench coat',
      note: 'Gender-neutral single-breasted trench designed for effortless layering.'
    },
    {
      id: 'rw-cat-10',
      name: 'Dusty Rose Pleated Chiffon Saree',
      category: 'Ethnic Wear',
      occasion: 'festive',
      gender: "Women's Wear",
      basePrice3Days: 1300,
      retailPrice: 9800,
      sizes: ['Free Size'],
      available: true,
      durations: [3, 5, 7],
      popularity: 88,
      dateAdded: '2026-12-05',
      image: '../assets/images/products/ethnic/e2-saree.jpg',
      alt: 'Dusty rose pleated chiffon saree',
      note: 'Lightweight chiffon drape with tonal long-sleeve sweetheart blouse.'
    },
    {
      id: 'rw-cat-11',
      name: 'Espresso Wool Overcoat',
      category: 'Casual Wear',
      occasion: 'vacations',
      gender: "Men's Wear",
      basePrice3Days: 1300,
      retailPrice: 12900,
      sizes: ['M', 'L', 'XL'],
      available: true,
      durations: [3, 5, 7, 10],
      popularity: 86,
      dateAdded: '2026-12-04',
      image: '../assets/images/products/casual/c2-coat.jpg',
      alt: 'Dark espresso tailored wool overcoat',
      note: 'Warm structured wool-blend overcoat for cool-weather travel.'
    },
    {
      id: 'rw-cat-12',
      name: 'Gold Botanical Leaf Necklace',
      category: 'Accessories',
      occasion: 'parties',
      gender: "Women's Wear",
      basePrice3Days: 400,
      retailPrice: 3200,
      sizes: ['Free Size'],
      available: true,
      durations: [3, 5, 7],
      popularity: 89,
      dateAdded: '2026-12-03',
      image: '../assets/images/products/accessories/a1-necklace.jpg',
      alt: 'Gold botanical leaf statement necklace',
      note: 'Sculpted metallic leaf collar necklace to elevate evening looks.'
    }
  ];

  const RENTAL_FAQS = [
    {
      q: 'How does renting through ReWear work?',
      a: 'Browse the Rental Wardrobe or Rental Catalogue, choose your garment, size, and preferred duration (3 to 15 days), and add items to your Rental Selection. In this demo preview, selections are saved locally for planning before full checkout integration.'
    },
    {
      q: 'How do I choose the right size?',
      a: 'Each listing displays available standard sizes (XS–XL or Free Size for sarees and accessories) along with fit notes in Quick View so you can compare silhouette and drape before selecting.'
    },
    {
      q: 'How are rental prices calculated?',
      a: 'Rental pricing starts from a base 3-day rate for each garment and scales transparently across 5, 7, 10, and 15-day durations—always remaining a fraction of the reference retail price.'
    },
    {
      q: 'Can I extend my rental duration?',
      a: 'Extension requests depend on upcoming calendar availability for that piece. [Placeholder: Final extension fees and cut-off windows will be confirmed in your rental guidelines once live booking launches.]'
    },
    {
      q: 'What happens if I need to return an item?',
      a: 'At the end of your selected duration, follow the return instructions provided with your rental order. [Placeholder: Return packaging and drop-off/handover details will be finalized per city.]'
    },
    {
      q: 'Can I cancel a rental request?',
      a: '[Placeholder: Cancellation eligibility and notice windows will be defined in the ReWear Rental Policy prior to live payment activation.]'
    },
    {
      q: 'How can I check product availability?',
      a: 'Every product card and Quick View panel displays current demonstration availability status and supported durations. Live date-by-date calendar checks will connect to inventory when backend booking is enabled.'
    }
  ];

  global.ReWearRentData = {
    RENTAL_OCCASIONS,
    RENTAL_DURATIONS,
    WARDROBE_CATEGORIES,
    RENTAL_CATALOGUE,
    RENTAL_FAQS
  };
})(window);
