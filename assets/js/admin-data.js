/**
 * ReWear Admin Dashboard – Centralized Demonstration Data Store
 * Persists demo edits in localStorage ('rewear-admin-demo-v1') so listings,
 * inventory, rentals, resale orders, customers, and transactions stay in sync.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'rewear-admin-demo-v1';

  var DEFAULT_DATA = {
    settings: {
      marketplaceName: 'ReWear',
      tagline: 'Wear More. Waste Less.',
      contactEmail: 'hello@rewear.example',
      contactPhone: '+91 422 458 2190',
      categories: ["Women's Wear", "Men's Wear", 'Ethnic Wear', 'Casual Wear', 'Occasion Wear', 'Accessories'],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'Free Size'],
      listingTypes: ['Rental', 'Resale', 'Both'],
      rentalDurations: [3, 5, 7, 10, 15]
    },

    listings: [
      {
        id: 'RW-LST-101',
        name: 'Sage Pleated Midi Dress',
        description: 'Flowing pleated midi dress in signature ReWear sage green.',
        category: "Women's Wear",
        gender: 'Women',
        brand: 'ReWear Atelier',
        size: 'M',
        colour: 'Sage Green',
        fabric: 'Organic Georgette',
        condition: 'Like New',
        image: '../assets/images/showroom/dress-front.png',
        listingType: 'Both',
        rentalPrice: 1450,
        rentalDuration: 5,
        resalePrice: 4200,
        availability: 'Available',
        status: 'Active'
      },
      {
        id: 'RW-LST-102',
        name: 'Tailored Beige Linen Blazer',
        description: 'Structured single-breasted linen blazer in warm beige.',
        category: "Women's Wear",
        gender: 'Women',
        brand: 'Studio Loom',
        size: 'S',
        colour: 'Beige',
        fabric: '100% European Linen',
        condition: 'Excellent',
        image: '../assets/images/showroom/blazer-front.png',
        listingType: 'Rental',
        rentalPrice: 1200,
        rentalDuration: 3,
        resalePrice: 0,
        availability: 'Available',
        status: 'Active'
      },
      {
        id: 'RW-LST-103',
        name: 'Pista Embroidered Kurta',
        description: 'Hand-finished pista green festive kurta with subtle threadwork.',
        category: 'Ethnic Wear',
        gender: 'Men',
        brand: 'Vastra Collective',
        size: 'L',
        colour: 'Pista Green',
        fabric: 'Chanderi Silk Blend',
        condition: 'Like New',
        image: '../assets/images/showroom/kurta-front.png',
        listingType: 'Rental',
        rentalPrice: 1650,
        rentalDuration: 5,
        resalePrice: 0,
        availability: 'Reserved',
        status: 'Active'
      },
      {
        id: 'RW-LST-104',
        name: 'Oatmeal Classic Trench',
        description: 'Timeless double-breasted trench coat with belted waist.',
        category: 'Casual Wear',
        gender: 'Unisex',
        brand: 'North Loom',
        size: 'M',
        colour: 'Oatmeal',
        fabric: 'Brushed Cotton Twill',
        condition: 'Excellent',
        image: '../assets/images/showroom/trench-front.png',
        listingType: 'Resale',
        rentalPrice: 0,
        rentalDuration: 0,
        resalePrice: 5400,
        availability: 'Available',
        status: 'Active'
      },
      {
        id: 'RW-LST-105',
        name: 'Ivory Mandarin Linen Shirt',
        description: 'Breathable mandarin-collar shirt ideal for daytime tailoring.',
        category: "Men's Wear",
        gender: 'Men',
        brand: 'Kora Studio',
        size: 'L',
        colour: 'Cream',
        fabric: 'Pure Linen',
        condition: 'Good',
        image: '../assets/images/showroom/shirt-front.png',
        listingType: 'Both',
        rentalPrice: 750,
        rentalDuration: 3,
        resalePrice: 2150,
        availability: 'Available',
        status: 'Active'
      },
      {
        id: 'RW-LST-106',
        name: 'Charcoal Field Jacket',
        description: 'Utility-inspired structured jacket in warm charcoal.',
        category: 'Casual Wear',
        gender: 'Men',
        brand: 'Archive Edit',
        size: 'XL',
        colour: 'Warm Charcoal',
        fabric: 'Heavyweight Canvas',
        condition: 'Excellent',
        image: '../assets/images/showroom/jacket-front.png',
        listingType: 'Resale',
        rentalPrice: 0,
        rentalDuration: 0,
        resalePrice: 3800,
        availability: 'Unavailable',
        status: 'Draft'
      }
    ],

    inventory: [
      { id: 'INV-301', listingId: 'RW-LST-101', name: 'Sage Pleated Midi Dress', image: '../assets/images/showroom/dress-front.png', category: "Women's Wear", size: 'M', condition: 'Like New', totalQty: 4, availableQty: 3, rentedQty: 1, reservedQty: 0, status: 'Available' },
      { id: 'INV-302', listingId: 'RW-LST-102', name: 'Tailored Beige Linen Blazer', image: '../assets/images/showroom/blazer-front.png', category: "Women's Wear", size: 'S', condition: 'Excellent', totalQty: 3, availableQty: 2, rentedQty: 1, reservedQty: 0, status: 'Available' },
      { id: 'INV-303', listingId: 'RW-LST-103', name: 'Pista Embroidered Kurta', image: '../assets/images/showroom/kurta-front.png', category: 'Ethnic Wear', size: 'L', condition: 'Like New', totalQty: 2, availableQty: 0, rentedQty: 1, reservedQty: 1, status: 'Reserved' },
      { id: 'INV-304', listingId: 'RW-LST-104', name: 'Oatmeal Classic Trench', image: '../assets/images/showroom/trench-front.png', category: 'Casual Wear', size: 'M', condition: 'Excellent', totalQty: 1, availableQty: 1, rentedQty: 0, reservedQty: 0, status: 'Low Stock' },
      { id: 'INV-305', listingId: 'RW-LST-105', name: 'Ivory Mandarin Linen Shirt', image: '../assets/images/showroom/shirt-front.png', category: "Men's Wear", size: 'L', condition: 'Good', totalQty: 5, availableQty: 4, rentedQty: 1, reservedQty: 0, status: 'Available' },
      { id: 'INV-306', listingId: 'RW-LST-106', name: 'Charcoal Field Jacket', image: '../assets/images/showroom/jacket-front.png', category: 'Casual Wear', size: 'XL', condition: 'Excellent', totalQty: 1, availableQty: 0, rentedQty: 0, reservedQty: 0, status: 'Unavailable' }
    ],

    customers: [
      { id: 'CUS-201', name: 'Ananya Sharma', email: 'ananya.demo@rewear.example', phone: '+91 98401 00101', joined: '2026-09-14', rentalsCount: 3, resaleCount: 1, status: 'Active' },
      { id: 'CUS-202', name: 'Rohan Menon', email: 'rohan.demo@rewear.example', phone: '+91 98401 00102', joined: '2026-10-02', rentalsCount: 2, resaleCount: 2, status: 'Active' },
      { id: 'CUS-203', name: 'Meera Krishnan', email: 'meera.demo@rewear.example', phone: '+91 98401 00103', joined: '2026-10-21', rentalsCount: 1, resaleCount: 1, status: 'Active' },
      { id: 'CUS-204', name: 'Kabir Nair', email: 'kabir.demo@rewear.example', phone: '+91 98401 00104', joined: '2026-11-08', rentalsCount: 1, resaleCount: 0, status: 'Suspended' },
      { id: 'CUS-205', name: 'Diya Patel', email: 'diya.demo@rewear.example', phone: '+91 98401 00105', joined: '2026-11-28', rentalsCount: 2, resaleCount: 1, status: 'Active' }
    ],

    rentals: [
      { id: 'RNT-401', customerId: 'CUS-201', customerName: 'Ananya Sharma', listingId: 'RW-LST-101', garmentName: 'Sage Pleated Midi Dress', image: '../assets/images/showroom/dress-front.png', size: 'M', duration: 5, price: 1450, requestDate: '2026-12-11', startDate: '2026-12-16', status: 'Pending', transactionId: 'TXN-901' },
      { id: 'RNT-402', customerId: 'CUS-202', customerName: 'Rohan Menon', listingId: 'RW-LST-103', garmentName: 'Pista Embroidered Kurta', image: '../assets/images/showroom/kurta-front.png', size: 'L', duration: 5, price: 1650, requestDate: '2026-12-09', startDate: '2026-12-14', status: 'Active', transactionId: 'TXN-902' },
      { id: 'RNT-403', customerId: 'CUS-203', customerName: 'Meera Krishnan', listingId: 'RW-LST-102', garmentName: 'Tailored Beige Linen Blazer', image: '../assets/images/showroom/blazer-front.png', size: 'S', duration: 3, price: 1200, requestDate: '2026-12-07', startDate: '2026-12-12', status: 'Approved', transactionId: 'TXN-903' },
      { id: 'RNT-404', customerId: 'CUS-205', customerName: 'Diya Patel', listingId: 'RW-LST-105', garmentName: 'Ivory Mandarin Linen Shirt', image: '../assets/images/showroom/shirt-front.png', size: 'L', duration: 3, price: 750, requestDate: '2026-12-03', startDate: '2026-12-05', status: 'Returned', transactionId: 'TXN-904' }
    ],

    resaleOrders: [
      { id: 'RSL-501', customerId: 'CUS-202', customerName: 'Rohan Menon', listingId: 'RW-LST-104', productName: 'Oatmeal Classic Trench', image: '../assets/images/showroom/trench-front.png', condition: 'Excellent', price: 5400, orderDate: '2026-12-12', paymentStatus: 'Pending', orderStatus: 'New', transactionId: 'TXN-905' },
      { id: 'RSL-502', customerId: 'CUS-201', customerName: 'Ananya Sharma', listingId: 'RW-LST-105', productName: 'Ivory Mandarin Linen Shirt', image: '../assets/images/showroom/shirt-front.png', condition: 'Good', price: 2150, orderDate: '2026-12-10', paymentStatus: 'Completed', orderStatus: 'Processing', transactionId: 'TXN-906' },
      { id: 'RSL-503', customerId: 'CUS-205', customerName: 'Diya Patel', listingId: 'RW-LST-101', productName: 'Sage Pleated Midi Dress', image: '../assets/images/showroom/dress-front.png', condition: 'Like New', price: 4200, orderDate: '2026-12-06', paymentStatus: 'Completed', orderStatus: 'Completed', transactionId: 'TXN-907' }
    ],

    transactions: [
      { id: 'TXN-901', refId: 'RNT-401', customer: 'Ananya Sharma', type: 'Rental', date: '2026-12-11', amount: 1450, method: 'Demo Reference', status: 'Pending' },
      { id: 'TXN-902', refId: 'RNT-402', customer: 'Rohan Menon', type: 'Rental', date: '2026-12-09', amount: 1650, method: 'Demo Reference', status: 'Completed' },
      { id: 'TXN-903', refId: 'RNT-403', customer: 'Meera Krishnan', type: 'Rental', date: '2026-12-07', amount: 1200, method: 'Demo Reference', status: 'Completed' },
      { id: 'TXN-904', refId: 'RNT-404', customer: 'Diya Patel', type: 'Rental', date: '2026-12-03', amount: 750, method: 'Demo Reference', status: 'Completed' },
      { id: 'TXN-905', refId: 'RSL-501', customer: 'Rohan Menon', type: 'Resale', date: '2026-12-12', amount: 5400, method: 'Demo Reference', status: 'Pending' },
      { id: 'TXN-906', refId: 'RSL-502', customer: 'Ananya Sharma', type: 'Resale', date: '2026-12-10', amount: 2150, method: 'Demo Reference', status: 'Completed' },
      { id: 'TXN-907', refId: 'RSL-503', customer: 'Diya Patel', type: 'Resale', date: '2026-12-06', amount: 4200, method: 'Demo Reference', status: 'Completed' }
    ],

    activityLog: [
      { text: 'Sample rental request RNT-401 received for Sage Pleated Midi Dress.', time: 'Today, 10:15 AM' },
      { text: 'Sample resale order RSL-501 created for Oatmeal Classic Trench.', time: 'Yesterday, 4:40 PM' },
      { text: 'Inventory INV-303 marked Reserved for Pista Embroidered Kurta.', time: '2 days ago' },
      { text: 'New sample listing RW-LST-101 verified in Women\'s Wear.', time: '4 days ago' },
      { text: 'Customer Diya Patel registered (demonstration profile).', time: '6 days ago' }
    ],

    monthlySeries: [
      { month: 'Jul', rentals: 12, resale: 7, listings: 18 },
      { month: 'Aug', rentals: 15, resale: 9, listings: 21 },
      { month: 'Sep', rentals: 19, resale: 11, listings: 24 },
      { month: 'Oct', rentals: 22, resale: 14, listings: 27 },
      { month: 'Nov', rentals: 26, resale: 16, listings: 31 },
      { month: 'Dec', rentals: 24, resale: 15, listings: 34 }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_DATA);
      var parsed = JSON.parse(raw);
      return parsed && Array.isArray(parsed.listings) ? parsed : clone(DEFAULT_DATA);
    } catch (e) {
      return clone(DEFAULT_DATA);
    }
  }

  function save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      /* ignore */
    }
  }

  function reset() {
    var fresh = clone(DEFAULT_DATA);
    save(fresh);
    return fresh;
  }

  function formatMoney(val) {
    return '\u20B9' + (Number(val) || 0).toLocaleString('en-IN');
  }

  global.ReWearAdminStore = {
    load: load,
    save: save,
    reset: reset,
    formatMoney: formatMoney
  };
})(window);
