/**
 * ReWear Authentication Pages Configuration
 * Centralizes configurable provider status, social URLs, and editorial imagery.
 */
(function (global) {
  'use strict';

  global.ReWearAuthData = {
    googleAuthConfigured: false,

    socialLinks: [
      {
        id: 'instagram',
        name: 'Instagram',
        icon: 'bi-instagram',
        url: 'https://www.instagram.com/#rewear-demo'
      },
      {
        id: 'facebook',
        name: 'Facebook',
        icon: 'bi-facebook',
        url: 'https://www.facebook.com/#rewear-demo'
      },
      {
        id: 'pinterest',
        name: 'Pinterest',
        icon: 'bi-pinterest',
        url: 'https://www.pinterest.com/#rewear-demo'
      }
    ],

    media: {
      login: {
        src: 'https://images.pexels.com/photos/27719401/pexels-photo-27719401.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Editorial fashion portrait in warm neutral tailoring',
        tag: 'WARDROBE ACCESS',
        caption: 'Curated rentals and pre-loved pieces waiting for their next chapter.'
      },
      signup: {
        src: 'https://images.pexels.com/photos/5705481/pexels-photo-5705481.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Contemporary sustainable fashion editorial look in natural daylight',
        tag: 'NEW CHAPTER',
        caption: 'Give your style a more thoughtful story with ReWear.'
      },
      admin: {
        src: 'https://images.pexels.com/photos/6068955/pexels-photo-6068955.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'ReWear boutique clothing rack in studio light',
        tag: 'STUDIO PORTAL',
        caption: 'Designated administration entry for ReWear atelier operations.'
      }
    }
  };
})(window);
