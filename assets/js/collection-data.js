/* ==========================================================================
   ReWear – Collection Page Datasets (Exact Outfit-Matched Runway + Inventory)
   Every runway look's right-side products match the exact garments worn by the model
   ========================================================================== */

(function (global) {
  const RUNWAY_CATEGORIES = {
    womens: {
      id: 'womens',
      name: "Women's Wear",
      collectionTitle: 'The Modern Woman Edit',
      season: 'Editorial Season • 2026',
      description:
        'Contemporary trench layering, evening silhouettes, and structured neutral tailoring selected for every moment.',
      thumbnail: '../assets/images/runway/women/look-01-model.jpg',
      looks: [
        {
          lookId: 'women-look-01',
          category: 'womens',
          title: 'Contemporary Trench Layering',
          note: 'Khaki-olive oversized button trench layered over a black mock-neck knit and leather belt.',
          modelImage: '../assets/images/runway/women/look-01-model.jpg',
          modelAlt: 'Models wearing khaki-olive tailored trench coats over black and ivory turtlenecks',
          products: [
            {
              productId: 'women-trench-001',
              name: 'Khaki-Olive Buttoned Trench Coat',
              price: 'Rent ₹1,450 • Buy ₹6,400',
              image: '../assets/images/products/women/w1-trench.jpg'
            },
            {
              productId: 'women-knit-001',
              name: 'Black Mock-Neck Knit & Leather Belt',
              price: 'Rent ₹650 • Buy ₹2,600',
              image: '../assets/images/products/women/w1-knit-belt.jpg'
            }
          ]
        },
        {
          lookId: 'women-look-02',
          category: 'womens',
          title: 'Evening Shimmer Silhouette',
          note: 'Black fitted V-neck shimmer evening dress styled with a sculptural gold leaf necklace.',
          modelImage: '../assets/images/runway/women/look-02-model.jpg',
          modelAlt: 'Woman wearing a black shimmer V-neck evening dress with gold leaf necklace',
          products: [
            {
              productId: 'women-dress-002',
              name: 'Black Shimmer V-Neck Dress',
              price: 'Rent ₹1,650 • Buy ₹7,200',
              image: '../assets/images/products/women/w2-dress.jpg'
            },
            {
              productId: 'women-necklace-002',
              name: 'Sculpted Gold Leaf Necklace',
              price: 'Rent ₹450 • Buy ₹1,950',
              image: '../assets/images/products/women/w2-necklace.jpg'
            }
          ]
        },
        {
          lookId: 'women-look-03',
          category: 'womens',
          title: 'Modern Boutique Workwear',
          note: 'Taupe plaid relaxed blazer paired with a gathered cream textured blouse.',
          modelImage: '../assets/images/runway/women/look-03-model.jpg',
          modelAlt: 'Woman in taupe plaid blazer browsing gathered cream neutral blouse',
          products: [
            {
              productId: 'women-blazer-003',
              name: 'Taupe Plaid Linen Blazer',
              price: 'Rent ₹1,200 • Buy ₹5,400',
              image: '../assets/images/products/women/w3-blazer.jpg'
            },
            {
              productId: 'women-blouse-003',
              name: 'Gathered Cream Textured Blouse',
              price: 'Rent ₹750 • Buy ₹3,100',
              image: '../assets/images/products/women/w3-blouse.jpg'
            }
          ]
        },
        {
          lookId: 'women-look-04',
          category: 'womens',
          title: 'Architectural Beige Set',
          note: 'Beige box-pleat cropped jacket paired with matching balloon-pleat wide trousers.',
          modelImage: '../assets/images/runway/women/look-04-model.jpg',
          modelAlt: 'Model wearing beige box-pleat cropped jacket and matching wide pleated trousers',
          products: [
            {
              productId: 'women-jacket-004',
              name: 'Beige Box-Pleat Cropped Jacket',
              price: 'Rent ₹1,350 • Buy ₹5,800',
              image: '../assets/images/products/women/w4-jacket.jpg'
            },
            {
              productId: 'women-trousers-004',
              name: 'Beige Balloon-Pleat Wide Trousers',
              price: 'Rent ₹1,100 • Buy ₹4,600',
              image: '../assets/images/products/women/w4-trousers.jpg'
            }
          ]
        }
      ]
    },

    mens: {
      id: 'mens',
      name: "Men's Wear",
      collectionTitle: 'The Tailored & Linen Edit',
      season: 'Menswear Capsule • 2026',
      description:
        'Relaxed ivory linen tailoring, tan two-piece suiting, and sharp architectural jackets built to circulate.',
      thumbnail: '../assets/images/runway/men/look-02-model.jpg',
      looks: [
        {
          lookId: 'men-look-01',
          category: 'mens',
          title: 'Resort Linen Tailoring',
          note: 'Ivory double-button linen blazer styled over a botanical resort camp shirt.',
          modelImage: '../assets/images/runway/men/look-01-model.jpg',
          modelAlt: 'Man wearing ivory linen blazer over botanical print shirt',
          products: [
            {
              productId: 'men-blazer-001',
              name: 'Ivory Horn-Button Linen Blazer',
              price: 'Rent ₹1,550 • Buy ₹6,800',
              image: '../assets/images/products/men/m1-blazer.jpg'
            },
            {
              productId: 'men-shirt-001',
              name: 'Botanical Print Resort Shirt',
              price: 'Rent ₹650 • Buy ₹2,500',
              image: '../assets/images/products/men/m1-shirt.jpg'
            }
          ]
        },
        {
          lookId: 'men-look-02',
          category: 'mens',
          title: 'Warm Tan Two-Piece Suit',
          note: 'Sandstone-tan notched lapel jacket paired with matching pleated formal trousers.',
          modelImage: '../assets/images/runway/men/look-02-model.jpg',
          modelAlt: 'Man in warm tan two-piece tailored suit with black shirt',
          products: [
            {
              productId: 'men-suit-002',
              name: 'Sandstone Tan Tailored Jacket',
              price: 'Rent ₹1,650 • Buy ₹7,200',
              image: '../assets/images/products/men/m2-suit.jpg'
            },
            {
              productId: 'men-trousers-002',
              name: 'Sandstone Tan Tailored Trousers',
              price: 'Rent ₹850 • Buy ₹3,400',
              image: '../assets/images/products/men/m2-trousers.jpg'
            }
          ]
        },
        {
          lookId: 'men-look-03',
          category: 'mens',
          title: 'Architectural Black Suit',
          note: 'Black buckled double-breasted jacket paired with slim tailored black trousers.',
          modelImage: '../assets/images/runway/men/look-03-model.jpg',
          modelAlt: 'Full-body man in black buckled formal suit and white shirt',
          products: [
            {
              productId: 'men-jacket-003',
              name: 'Black Buckled Formal Jacket',
              price: 'Rent ₹1,850 • Buy ₹8,400',
              image: '../assets/images/products/men/m3-jacket.jpg'
            },
            {
              productId: 'men-trousers-003',
              name: 'Black Slim Tailored Trousers',
              price: 'Rent ₹900 • Buy ₹3,600',
              image: '../assets/images/products/men/m3-trousers.jpg'
            }
          ]
        },
        {
          lookId: 'men-look-04',
          category: 'mens',
          title: 'Smart Casual Layering',
          note: 'Charcoal unstructured blazer over a crisp white crew tee alongside classic suiting.',
          modelImage: '../assets/images/runway/men/look-04-model.jpg',
          modelAlt: 'Two men wearing charcoal blazers with white tee and formal shirt',
          products: [
            {
              productId: 'men-blazer-004',
              name: 'Charcoal Unstructured Blazer & Tee',
              price: 'Rent ₹1,300 • Buy ₹5,600',
              image: '../assets/images/products/men/m4-blazer.jpg'
            },
            {
              productId: 'men-suit-004',
              name: 'Classic Dark Suit & Silk Tie',
              price: 'Rent ₹1,600 • Buy ₹6,900',
              image: '../assets/images/products/men/m4-suit.jpg'
            }
          ]
        }
      ]
    },

    ethnic: {
      id: 'ethnic',
      name: 'Ethnic Wear',
      collectionTitle: 'The Heritage & Festive Edit',
      season: 'Occasion Heritage • 2026',
      description:
        'Handwoven silk sarees, embroidered blouses, and heirloom ceremonial drapes meant to be celebrated again.',
      thumbnail: '../assets/images/runway/ethnic/look-01-model.jpg',
      looks: [
        {
          lookId: 'ethnic-look-01',
          category: 'ethnic',
          title: 'Lavender & Emerald Kanjeevaram',
          note: 'Lavender-silver woven silk saree with emerald zari border and embroidered green blouse.',
          modelImage: '../assets/images/runway/ethnic/look-01-model.jpg',
          modelAlt: 'Woman in lavender-silver and emerald-green silk saree with embroidered blouse',
          products: [
            {
              productId: 'ethnic-saree-001',
              name: 'Lavender & Emerald Silk Saree',
              price: 'Rent ₹2,200 • Buy ₹11,800',
              image: '../assets/images/products/ethnic/e1-saree.jpg'
            },
            {
              productId: 'ethnic-blouse-001',
              name: 'Emerald Zari Embroidered Blouse',
              price: 'Rent ₹650 • Buy ₹2,800',
              image: '../assets/images/products/ethnic/e1-blouse.jpg'
            }
          ]
        },
        {
          lookId: 'ethnic-look-02',
          category: 'ethnic',
          title: 'Dusty Rose Chiffon Drape',
          note: 'Fluid dusty-rose pleated saree paired with a matching full-sleeve sweetheart blouse.',
          modelImage: '../assets/images/runway/ethnic/look-02-model.jpg',
          modelAlt: 'Woman wearing a dusty-rose chiffon saree and full-sleeve blouse',
          products: [
            {
              productId: 'ethnic-saree-002',
              name: 'Dusty Rose Pleated Chiffon Saree',
              price: 'Rent ₹1,450 • Buy ₹6,200',
              image: '../assets/images/products/ethnic/e2-saree.jpg'
            },
            {
              productId: 'ethnic-blouse-002',
              name: 'Rose Full-Sleeve Sweetheart Blouse',
              price: 'Rent ₹550 • Buy ₹2,100',
              image: '../assets/images/products/ethnic/e2-blouse.jpg'
            }
          ]
        },
        {
          lookId: 'ethnic-look-03',
          category: 'ethnic',
          title: 'Crimson Bridal Zari Saree',
          note: 'Deep crimson silk saree with woven gold border styled with layered pearl choker.',
          modelImage: '../assets/images/runway/ethnic/look-03-model.jpg',
          modelAlt: 'Woman in crimson silk saree with gold border and pearl choker',
          products: [
            {
              productId: 'ethnic-saree-003',
              name: 'Crimson Gold-Border Silk Saree',
              price: 'Rent ₹2,400 • Buy ₹12,000',
              image: '../assets/images/products/ethnic/e3-saree.jpg'
            },
            {
              productId: 'ethnic-jewelry-003',
              name: 'Layered Pearl Bridal Choker',
              price: 'Rent ₹650 • Buy ₹3,200',
              image: '../assets/images/products/ethnic/e3-jewelry.jpg'
            }
          ]
        },
        {
          lookId: 'ethnic-look-04',
          category: 'ethnic',
          title: 'Ivory Lace & Folk Mirror Blouse',
          note: 'Sheer ivory floral-lace saree contrasted with a vibrant geometric mirror-work blouse.',
          modelImage: '../assets/images/runway/ethnic/look-04-model.jpg',
          modelAlt: 'Woman in ivory lace saree and colourful geometric embroidered blouse',
          products: [
            {
              productId: 'ethnic-saree-004',
              name: 'Ivory Floral Lace Saree',
              price: 'Rent ₹1,350 • Buy ₹5,400',
              image: '../assets/images/products/ethnic/e4-saree.jpg'
            },
            {
              productId: 'ethnic-blouse-004',
              name: 'Geometric Mirror-Work Blouse',
              price: 'Rent ₹600 • Buy ₹2,400',
              image: '../assets/images/products/ethnic/e4-blouse.jpg'
            }
          ]
        }
      ]
    },

    casual: {
      id: 'casual',
      name: 'Casual Wear',
      collectionTitle: 'The Everyday Ease Edit',
      season: 'Daily Rotation • 2026',
      description:
        'Relaxed wool coats, pinstripe street layering, and neutral everyday staples built for repeat wear.',
      thumbnail: '../assets/images/runway/casual/look-03-model.jpg',
      looks: [
        {
          lookId: 'casual-look-01',
          category: 'casual',
          title: 'Pinstripe Urban Tailoring',
          note: 'Charcoal pinstripe double-breasted blazer paired with relaxed black cropped trousers.',
          modelImage: '../assets/images/runway/casual/look-01-model.jpg',
          modelAlt: 'Man walking in charcoal pinstripe blazer and black trousers',
          products: [
            {
              productId: 'casual-blazer-001',
              name: 'Charcoal Pinstripe Blazer',
              price: 'Rent ₹1,250 • Buy ₹5,400',
              image: '../assets/images/products/casual/c1-blazer.jpg'
            },
            {
              productId: 'casual-trousers-001',
              name: 'Relaxed Black Ankle Trousers',
              price: 'Rent ₹700 • Buy ₹2,900',
              image: '../assets/images/products/casual/c1-trousers.jpg'
            }
          ]
        },
        {
          lookId: 'casual-look-02',
          category: 'casual',
          title: 'Espresso Wool Overcoat',
          note: 'Dark espresso tailored wool overcoat worn with a black knit and leather gloves.',
          modelImage: '../assets/images/runway/casual/look-02-model.jpg',
          modelAlt: 'Man wearing dark espresso wool overcoat and leather gloves',
          products: [
            {
              productId: 'casual-coat-002',
              name: 'Espresso Wool Overcoat',
              price: 'Rent ₹1,450 • Buy ₹6,800',
              image: '../assets/images/products/casual/c2-coat.jpg'
            },
            {
              productId: 'casual-gloves-002',
              name: 'Black Leather Driving Gloves',
              price: 'Buy Pre-Loved ₹1,800',
              image: '../assets/images/products/casual/c2-gloves.jpg'
            }
          ]
        },
        {
          lookId: 'casual-look-03',
          category: 'casual',
          title: 'Minimalist Trench Trio',
          note: 'Olive-beige relaxed trench coats layered over black and ivory ribbed turtlenecks.',
          modelImage: '../assets/images/runway/casual/look-03-model.jpg',
          modelAlt: 'Three models in matching olive-beige trench coats and turtlenecks',
          products: [
            {
              productId: 'casual-trench-003',
              name: 'Olive-Beige Relaxed Trench',
              price: 'Rent ₹1,350 • Buy ₹5,900',
              image: '../assets/images/products/casual/c3-trench.jpg'
            },
            {
              productId: 'casual-knit-003',
              name: 'Ribbed Mock-Neck Knit',
              price: 'Buy Pre-Loved ₹2,200',
              image: '../assets/images/products/casual/c3-knit.jpg'
            }
          ]
        },
        {
          lookId: 'casual-look-04',
          category: 'casual',
          title: 'Desert Street Layers',
          note: 'Olive-beige trench paired with white distressed denim and black lace-up boots.',
          modelImage: '../assets/images/runway/casual/look-04-model.jpg',
          modelAlt: 'Woman seated in olive-beige trench, white jeans, and black combat boots',
          products: [
            {
              productId: 'casual-trench-004',
              name: 'Olive-Beige Belted Trench',
              price: 'Rent ₹1,350 • Buy ₹5,900',
              image: '../assets/images/products/casual/c4-trench.jpg'
            },
            {
              productId: 'casual-boots-004',
              name: 'Black Lace-Up Leather Boots',
              price: 'Rent ₹650 • Buy ₹3,600',
              image: '../assets/images/products/casual/c4-boots.jpg'
            }
          ]
        }
      ]
    },

    accessories: {
      id: 'accessories',
      name: 'Accessories',
      collectionTitle: 'The Finishing Touches Edit',
      season: 'Curated Accents • 2026',
      description:
        'Sculpted metallic jewellery, wire-frame eyewear, leather belts, and structured footwear worn on the runway.',
      thumbnail: '../assets/images/products/accessories/a1-necklace.jpg',
      looks: [
        {
          lookId: 'acc-look-01',
          category: 'accessories',
          title: 'Sculpted Gold Jewellery',
          note: 'Gold botanical leaf statement necklace paired with an architectural open cuff bracelet.',
          modelImage: '../assets/images/runway/accessories/look-01-model.jpg',
          modelAlt: 'Woman wearing gold leaf necklace and open gold cuff bracelet',
          products: [
            {
              productId: 'acc-necklace-001',
              name: 'Gold Botanical Leaf Necklace',
              price: 'Rent ₹450 • Buy ₹1,950',
              image: '../assets/images/products/accessories/a1-necklace.jpg'
            },
            {
              productId: 'acc-cuff-001',
              name: 'Architectural Gold Open Cuff',
              price: 'Rent ₹350 • Buy ₹1,450',
              image: '../assets/images/products/accessories/a1-cuff.jpg'
            }
          ]
        },
        {
          lookId: 'acc-look-02',
          category: 'accessories',
          title: 'Aviator Eyewear & Carry Strap',
          note: 'Lightweight wire-frame aviator sunglasses styled with a black leather utility strap.',
          modelImage: '../assets/images/runway/accessories/look-02-model.jpg',
          modelAlt: 'Man wearing tan suit accessorized with wire-frame sunglasses',
          products: [
            {
              productId: 'acc-glasses-002',
              name: 'Wire-Frame Aviator Sunglasses',
              price: 'Rent ₹400 • Buy ₹2,100',
              image: '../assets/images/products/accessories/a2-glasses.jpg'
            },
            {
              productId: 'acc-strap-002',
              name: 'Black Leather Utility Strap',
              price: 'Buy Pre-Loved ₹1,200',
              image: '../assets/images/products/accessories/a2-strap.jpg'
            }
          ]
        },
        {
          lookId: 'acc-look-03',
          category: 'accessories',
          title: 'Acetate Shades & Leather Oxfords',
          note: 'Classic dark acetate sunglasses paired with polished black leather oxford shoes.',
          modelImage: '../assets/images/runway/accessories/look-03-model.jpg',
          modelAlt: 'Man wearing dark sunglasses and black leather oxford shoes',
          products: [
            {
              productId: 'acc-glasses-003',
              name: 'Classic Dark Acetate Sunglasses',
              price: 'Rent ₹450 • Buy ₹2,400',
              image: '../assets/images/products/accessories/a3-glasses.jpg'
            },
            {
              productId: 'acc-oxfords-003',
              name: 'Polished Black Leather Oxfords',
              price: 'Rent ₹750 • Buy ₹4,200',
              image: '../assets/images/products/accessories/a3-oxfords.jpg'
            }
          ]
        },
        {
          lookId: 'acc-look-04',
          category: 'accessories',
          title: 'Combat Boots & Waist Belt',
          note: 'Black lace-up combat boots paired with an everyday tonal utility belt.',
          modelImage: '../assets/images/runway/accessories/look-04-model.jpg',
          modelAlt: 'Model styled with black lace-up combat boots',
          products: [
            {
              productId: 'acc-boots-004',
              name: 'Black Lace-Up Combat Boots',
              price: 'Rent ₹650 • Buy ₹3,600',
              image: '../assets/images/products/accessories/a4-boots.jpg'
            },
            {
              productId: 'acc-belt-004',
              name: 'Woven Neutral Utility Cuff & Belt',
              price: 'Buy Pre-Loved ₹1,500',
              image: '../assets/images/products/accessories/a4-belt.jpg'
            }
          ]
        }
      ]
    }
  };

  // Main Marketplace Collection Demonstration Inventory (12 distinct items)
  const COLLECTION_PRODUCTS = [
    {
      id: 'rw-prod-01',
      name: 'Tailored Beige Linen Blazer',
      category: 'womens',
      categoryLabel: "Women's Wear",
      gender: "Women's Wear",
      sizes: ['XS', 'S', 'M', 'L'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 1200,
      resalePrice: 5400,
      condition: 'Like New',
      popularity: 98,
      dateAdded: '2026-12-10',
      image: '../assets/images/showroom/blazer-front.png',
      hoverImage: '../assets/images/showroom/blazer-side.png',
      alt: "Women's tailored beige linen blazer",
      note: 'Single-breasted neutral linen blazer with notched lapels and breathable viscose lining.'
    },
    {
      id: 'rw-prod-02',
      name: 'Ivory Mandarin Linen Shirt',
      category: 'mens',
      categoryLabel: "Men's Wear",
      gender: "Men's Wear",
      sizes: ['S', 'M', 'L', 'XL'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 850,
      resalePrice: 3400,
      condition: 'Excellent Pre-Loved',
      popularity: 92,
      dateAdded: '2026-12-09',
      image: '../assets/images/showroom/shirt-front.png',
      hoverImage: '../assets/images/showroom/shirt-side.png',
      alt: "Men's ivory Mandarin-collar linen shirt",
      note: 'Crisp European-flax linen shirt with clean concealed placket for daytime events.'
    },
    {
      id: 'rw-prod-03',
      name: 'Lavender & Emerald Silk Saree',
      category: 'ethnic',
      categoryLabel: 'Ethnic Wear',
      gender: "Women's Wear",
      sizes: ['Free Size'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 2200,
      resalePrice: 11800,
      condition: 'Like New',
      popularity: 99,
      dateAdded: '2026-12-12',
      image: '../assets/images/products/ethnic/e1-saree.jpg',
      hoverImage: '../assets/images/products/ethnic/e1-blouse.jpg',
      alt: 'Lavender-silver and emerald-green woven silk saree',
      note: 'Handwoven silk saree with emerald zari border, dry-cleaned and steamed for festive wear.'
    },
    {
      id: 'rw-prod-04',
      name: 'Deep Olive Oversized Hoodie',
      category: 'casual',
      categoryLabel: 'Casual Wear',
      gender: "Men's Wear",
      sizes: ['M', 'L', 'XL'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 750,
      resalePrice: 2900,
      condition: 'Excellent Pre-Loved',
      popularity: 89,
      dateAdded: '2026-12-08',
      image: '../assets/images/showroom/hoodie-front.png',
      hoverImage: '../assets/images/showroom/hoodie-side.png',
      alt: "Men's deep olive oversized cotton hoodie",
      note: 'Heavyweight 420gsm organic cotton fleece hoodie with dropped shoulders.'
    },
    {
      id: 'rw-prod-05',
      name: 'Sage Pleated Midi Dress',
      category: 'womens',
      categoryLabel: "Women's Wear",
      gender: "Women's Wear",
      sizes: ['XS', 'S', 'M'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 1300,
      resalePrice: 5900,
      condition: 'Like New',
      popularity: 95,
      dateAdded: '2026-12-11',
      image: '../assets/images/showroom/dress-front.png',
      hoverImage: '../assets/images/showroom/dress-side.png',
      alt: "Women's sage pleated midi dress",
      note: 'Sleeveless knife-pleated midi dress with fluid movement for evening occasions.'
    },
    {
      id: 'rw-prod-06',
      name: 'Charcoal Cropped Field Jacket',
      category: 'mens',
      categoryLabel: "Men's Wear",
      gender: "Men's Wear",
      sizes: ['S', 'M', 'L'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: false,
      rentalPrice: 1150,
      resalePrice: null,
      condition: null,
      popularity: 87,
      dateAdded: '2026-12-07',
      image: '../assets/images/showroom/jacket-front.png',
      hoverImage: '../assets/images/showroom/jacket-side.png',
      alt: "Men's warm charcoal cropped field jacket",
      note: 'Structured cotton-twill utility jacket with dual chest flap pockets.'
    },
    {
      id: 'rw-prod-07',
      name: 'Pista Embroidered Festive Kurta',
      category: 'ethnic',
      categoryLabel: 'Ethnic Wear',
      gender: "Women's Wear",
      sizes: ['S', 'M', 'L', 'XL'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 1100,
      resalePrice: 4500,
      condition: 'Like New',
      popularity: 94,
      dateAdded: '2026-12-10',
      image: '../assets/images/showroom/kurta-front.png',
      hoverImage: '../assets/images/showroom/kurta-side.png',
      alt: "Women's pista green embroidered festive kurta",
      note: 'Chanderi-silk blend kurta featuring delicate tonal threadwork along the neckline.'
    },
    {
      id: 'rw-prod-08',
      name: 'Oatmeal Belted Trench Coat',
      category: 'casual',
      categoryLabel: 'Casual Wear',
      gender: "Women's Wear",
      sizes: ['XS', 'S', 'M', 'L'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 1450,
      resalePrice: 6400,
      condition: 'Curated Vintage',
      popularity: 96,
      dateAdded: '2026-12-13',
      image: '../assets/images/showroom/trench-front.png',
      hoverImage: '../assets/images/showroom/trench-side.png',
      alt: "Women's oatmeal belted trench coat",
      note: 'Classic double-breasted gabardine trench coat with storm flap and buckled cuffs.'
    },
    {
      id: 'rw-prod-09',
      name: 'Gold Botanical Leaf Necklace',
      category: 'accessories',
      categoryLabel: 'Accessories',
      gender: "Women's Wear",
      sizes: ['Free Size'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 450,
      resalePrice: 1950,
      condition: 'Like New',
      popularity: 91,
      dateAdded: '2026-12-06',
      image: '../assets/images/products/accessories/a1-necklace.jpg',
      hoverImage: '../assets/images/products/accessories/a1-cuff.jpg',
      alt: 'Gold botanical leaf statement necklace',
      note: 'Sculpted brass-gold statement necklace for evening and festive styling.'
    },
    {
      id: 'rw-prod-10',
      name: 'Sage Heavyweight Crew Tee',
      category: 'casual',
      categoryLabel: 'Casual Wear',
      gender: "Men's Wear",
      sizes: ['S', 'M', 'L', 'XL'],
      available: true,
      rentalAvailable: false,
      resaleAvailable: true,
      rentalPrice: null,
      resalePrice: 1450,
      condition: 'Like New',
      popularity: 84,
      dateAdded: '2026-12-05',
      image: '../assets/images/showroom/tee-front.png',
      hoverImage: '../assets/images/showroom/tee-side.png',
      alt: "Men's sage green heavyweight crew-neck t-shirt",
      note: 'Boxy-fit combed cotton tee in muted sage green.'
    },
    {
      id: 'rw-prod-11',
      name: 'Black Lace-Up Leather Boots',
      category: 'accessories',
      categoryLabel: 'Accessories',
      gender: "Women's Wear",
      sizes: ['S', 'M', 'L'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 650,
      resalePrice: 3600,
      condition: 'Excellent Pre-Loved',
      popularity: 88,
      dateAdded: '2026-12-04',
      image: '../assets/images/products/accessories/a4-boots.jpg',
      hoverImage: '../assets/images/products/accessories/a4-belt.jpg',
      alt: 'Black lace-up leather combat boots',
      note: 'Sturdy matte-black leather boots crafted for everyday street styling.'
    },
    {
      id: 'rw-prod-12',
      name: 'Black Buckled Formal Suit',
      category: 'mens',
      categoryLabel: "Men's Wear",
      gender: "Men's Wear",
      sizes: ['M', 'L', 'XL'],
      available: true,
      rentalAvailable: true,
      resaleAvailable: true,
      rentalPrice: 1850,
      resalePrice: 8400,
      condition: 'Like New',
      popularity: 93,
      dateAdded: '2026-12-11',
      image: '../assets/images/products/men/m3-jacket.jpg',
      hoverImage: '../assets/images/products/men/m3-trousers.jpg',
      alt: "Men's black buckled double-breasted formal suit",
      note: 'Tailored black wool-blend formal jacket with metallic waist clasp and slim trousers.'
    }
  ];

  global.ReWearCollectionData = {
    RUNWAY_CATEGORIES,
    COLLECTION_PRODUCTS
  };
})(window);
