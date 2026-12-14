/**
 * ReWear Contact Page Configuration (Demonstration Data)
 * Centralizes all contact details, office hours, map coordinates,
 * enquiry subjects, and social media URLs for easy replacement.
 */
(function (global) {
  'use strict';

  global.ReWearContactData = {
    isDemonstration: true,

    studio: {
      name: 'ReWear Studio',
      addressLine1: '42, Avinashi Road, Peelamedu',
      addressLine2: 'Coimbatore, Tamil Nadu – 641004, India',
      fullAddress: '42, Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu – 641004, India',
      demoNote: 'Sample demonstration address — update in assets/js/contact-data.js when confirmed.',
      mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=76.9850%2C11.0150%2C77.0220%2C11.0360&layer=mapnik&marker=11.0247%2C77.0028',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=42+Avinashi+Road+Peelamedu+Coimbatore+Tamil+Nadu+641004'
    },

    phone: {
      display: '+91 422 458 2190',
      href: 'tel:+914224582190',
      note: 'For enquiries and general assistance.'
    },

    email: {
      display: 'hello@rewear.example',
      href: 'mailto:hello@rewear.example',
      note: 'For questions, feedback and collaboration enquiries.'
    },

    timingsSummary: {
      weekdays: 'Monday – Saturday: 9:30 AM – 6:00 PM',
      weekend: 'Sunday: Closed',
      note: 'We welcome enquiries during our regular office hours.'
    },

    schedule: [
      { day: 'Monday', hours: '9:30 AM – 6:00 PM', isClosed: false },
      { day: 'Tuesday', hours: '9:30 AM – 6:00 PM', isClosed: false },
      { day: 'Wednesday', hours: '9:30 AM – 6:00 PM', isClosed: false },
      { day: 'Thursday', hours: '9:30 AM – 6:00 PM', isClosed: false },
      { day: 'Friday', hours: '9:30 AM – 6:00 PM', isClosed: false },
      { day: 'Saturday', hours: '9:30 AM – 6:00 PM', isClosed: false },
      { day: 'Sunday', hours: 'Closed', isClosed: true }
    ],

    scheduleDisclaimer: 'Hours shown are demonstration details and should be confirmed before publishing.',

    subjects: [
      'General Enquiry',
      'Rental Enquiry',
      'Resale Enquiry',
      'Order Assistance',
      'Partnership & Collaboration',
      'Website Support',
      'Feedback',
      'Other'
    ],

    socialLinks: [
      {
        id: 'instagram',
        name: 'Instagram',
        label: 'Lookbooks & styling notes',
        url: 'https://www.instagram.com/#rewear-demo',
        icon: 'bi-instagram'
      },
      {
        id: 'facebook',
        name: 'Facebook',
        label: 'Community & seasonal edits',
        url: 'https://www.facebook.com/#rewear-demo',
        icon: 'bi-facebook'
      },
      {
        id: 'pinterest',
        name: 'Pinterest',
        label: 'Curated wardrobe moodboards',
        url: 'https://www.pinterest.com/#rewear-demo',
        icon: 'bi-pinterest'
      },
      {
        id: 'youtube',
        name: 'YouTube',
        label: 'Atelier stories & care guides',
        url: 'https://www.youtube.com/#rewear-demo',
        icon: 'bi-youtube'
      }
    ]
  };
})(window);
