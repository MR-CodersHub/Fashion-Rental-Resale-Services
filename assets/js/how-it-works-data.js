/**
 * ReWear How It Works – Transparent AI Character Poses & Boutique Rack Data
 */
(function (global) {
  'use strict';

  global.ReWearHowItWorksData = {
    characterPoses: [
      {
        id: 'standing',
        src: '../assets/images/how-it-works/character/girl-standing.png',
        alt: 'ReWear shopper standing naturally in cream linen vest and beige wide-leg trousers'
      },
      {
        id: 'searching',
        src: '../assets/images/how-it-works/character/girl-searching.png',
        alt: 'ReWear shopper browsing through dresses on a clothing rack'
      },
      {
        id: 'selecting',
        src: '../assets/images/how-it-works/character/girl-selecting.png',
        alt: 'ReWear shopper reaching out to select a dress from the stand'
      },
      {
        id: 'holding',
        src: '../assets/images/how-it-works/character/girl-holding-dress.png',
        alt: 'ReWear shopper holding the selected sage-green pleated midi dress'
      },
      {
        id: 'billing',
        src: '../assets/images/how-it-works/character/girl-billing.png',
        alt: 'ReWear shopper at the boutique billing counter with a shopping bag'
      },
      {
        id: 'receiving',
        src: '../assets/images/how-it-works/character/girl-receiving.png',
        alt: 'ReWear shopper smiling as she receives her wrapped ReWear package'
      }
    ],

    rackGarments: [
      {
        id: 'rack-blazer',
        name: 'Tailored Beige Linen Blazer',
        src: '../assets/images/showroom/blazer-front.png',
        featured: false
      },
      {
        id: 'rack-dress',
        name: 'Sage Pleated Midi Dress',
        src: '../assets/images/showroom/dress-front.png',
        featured: true
      },
      {
        id: 'rack-kurta',
        name: 'Pista Embroidered Kurta',
        src: '../assets/images/showroom/kurta-front.png',
        featured: false
      },
      {
        id: 'rack-trench',
        name: 'Oatmeal Classic Trench',
        src: '../assets/images/showroom/trench-front.png',
        featured: false
      },
      {
        id: 'rack-shirt',
        name: 'Ivory Mandarin Linen Shirt',
        src: '../assets/images/showroom/shirt-front.png',
        featured: false
      }
    ],

    discoverSideGarments: [
      { name: 'Sage Pleated Midi Dress', src: '../assets/images/showroom/dress-side.png', tone: 'none' },
      { name: 'Oatmeal Trench Coat', src: '../assets/images/showroom/trench-side.png', tone: 'none' },
      { name: 'Tailored Beige Blazer', src: '../assets/images/showroom/blazer-side.png', tone: 'none' },
      { name: 'Pista Embroidered Kurta', src: '../assets/images/showroom/kurta-side.png', tone: 'none' },
      { name: 'Ivory Mandarin Shirt', src: '../assets/images/showroom/shirt-side.png', tone: 'none' },
      { name: 'Warm Clay Midi Dress', src: '../assets/images/showroom/dress-side.png', tone: 'hue-rotate(-38deg) saturate(0.85)' },
      { name: 'Charcoal Field Jacket', src: '../assets/images/showroom/jacket-side.png', tone: 'none' },
      { name: 'Soft Sand Linen Blazer', src: '../assets/images/showroom/blazer-side.png', tone: 'brightness(1.06) sepia(0.18)' },
      { name: 'Moss Pleated Midi Dress', src: '../assets/images/showroom/dress-side.png', tone: 'brightness(0.88) saturate(1.12)' },
      { name: 'Olive Cotton Kurta', src: '../assets/images/showroom/kurta-side.png', tone: 'brightness(0.86) saturate(0.92)' },
      { name: 'Cream Classic Trench', src: '../assets/images/showroom/trench-side.png', tone: 'brightness(1.08)' },
      { name: 'Sage Studio Tee', src: '../assets/images/showroom/tee-side.png', tone: 'none' },
      { name: 'Warm Taupe Midi Dress', src: '../assets/images/showroom/dress-side.png', tone: 'sepia(0.35) brightness(0.95)' }
    ],

    exploreCategories: [
      "Women's Wear",
      "Men's Wear",
      'Ethnic Wear',
      'Casual Wear',
      'Occasion Wear',
      'Accessories'
    ]
  };
})(window);
