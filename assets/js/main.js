/* ==========================================================================
   ReWear – Home Page Side-to-Front Clothing Rack Controller
   ========================================================================== */

(function () {
  // 8 Paired Garments (Side Profile + Front View) — 4 Men's Wear + 4 Women's Wear
  const showroomGarments = [
    {
      id: 'rw-men-hoodie-01',
      name: 'Deep Olive Oversized Hoodie',
      category: "Men's Wear",
      sideImage: 'assets/images/showroom/hoodie-side.png',
      frontImage: 'assets/images/showroom/hoodie-front.png',
      alt: "Men's deep olive oversized cotton hoodie on a wooden hanger"
    },
    {
      id: 'rw-women-blazer-02',
      name: 'Tailored Beige Linen Blazer',
      category: "Women's Wear",
      sideImage: 'assets/images/showroom/blazer-side.png',
      frontImage: 'assets/images/showroom/blazer-front.png',
      alt: "Women's tailored beige linen blazer on a wooden hanger"
    },
    {
      id: 'rw-men-shirt-03',
      name: 'Ivory Mandarin Linen Shirt',
      category: "Men's Wear",
      sideImage: 'assets/images/showroom/shirt-side.png',
      frontImage: 'assets/images/showroom/shirt-front.png',
      alt: "Men's ivory Mandarin-collar linen shirt on a wooden hanger"
    },
    {
      id: 'rw-women-dress-04',
      name: 'Sage Pleated Midi Dress',
      category: "Women's Wear",
      sideImage: 'assets/images/showroom/dress-side.png',
      frontImage: 'assets/images/showroom/dress-front.png',
      alt: "Women's sage green pleated midi dress on a wooden hanger"
    },
    {
      id: 'rw-men-jacket-05',
      name: 'Charcoal Cropped Field Jacket',
      category: "Men's Wear",
      sideImage: 'assets/images/showroom/jacket-side.png',
      frontImage: 'assets/images/showroom/jacket-front.png',
      alt: "Men's warm charcoal cropped field jacket on a wooden hanger"
    },
    {
      id: 'rw-women-kurta-06',
      name: 'Pista Embroidered Festive Kurta',
      category: "Women's Wear",
      sideImage: 'assets/images/showroom/kurta-side.png',
      frontImage: 'assets/images/showroom/kurta-front.png',
      alt: "Women's pista green embroidered festive kurta on a wooden hanger"
    },
    {
      id: 'rw-men-tee-07',
      name: 'Sage Heavyweight Crew Tee',
      category: "Men's Wear",
      sideImage: 'assets/images/showroom/tee-side.png',
      frontImage: 'assets/images/showroom/tee-front.png',
      alt: "Men's sage green heavyweight crew-neck t-shirt on a wooden hanger"
    },
    {
      id: 'rw-women-trench-08',
      name: 'Oatmeal Belted Trench Coat',
      category: "Women's Wear",
      sideImage: 'assets/images/showroom/trench-side.png',
      frontImage: 'assets/images/showroom/trench-front.png',
      alt: "Women's oatmeal belted trench coat on a wooden hanger"
    }
  ];

  function initShowroomRail() {
    const stage = document.getElementById('rwRailStage');
    const track = document.getElementById('rwRailTrack');
    const infoBox = document.getElementById('rwShowroomInfo');
    if (!stage || !track || !infoBox) return;

    let selectedIndex = -1;
    let resetTimer = null;
    const isTouchDevice = () => window.matchMedia('(hover: none)').matches || 'ontouchstart' in window;

    // Render 8 hanging garments with paired Side + Front states
    track.innerHTML = showroomGarments
      .map(
        (item, idx) => `
        <button
          type="button"
          class="rw-garment"
          role="listitem"
          data-index="${idx}"
          data-product-id="${item.id}"
          aria-label="${item.name} — ${item.category}"
          aria-pressed="false"
        >
          <span class="rw-garment__stage">
            <img
              src="${item.sideImage}"
              alt="${item.alt} (side profile)"
              class="rw-garment__img rw-garment__side"
              loading="eager"
            />
            <img
              src="${item.frontImage}"
              alt="${item.alt} (front view)"
              class="rw-garment__img rw-garment__front"
              loading="eager"
            />
          </span>
        </button>`
      )
      .join('');

    const garmentEls = Array.from(track.querySelectorAll('.rw-garment'));

    function renderInfo(idx) {
      if (idx < 0 || idx >= showroomGarments.length) {
        infoBox.innerHTML = `<p class="rw-showroom-info__hint mb-0">Hover or tap any garment on the rack to reveal its front view</p>`;
        return;
      }

      const item = showroomGarments[idx];
      const num = String(idx + 1).padStart(2, '0');
      const total = String(showroomGarments.length).padStart(2, '0');

      infoBox.innerHTML = `
        <span class="rw-showroom-info__counter">${num} / ${total}</span>
        <h3 class="rw-showroom-info__name">${item.name}</h3>
        <span class="rw-showroom-info__cat">${item.category}</span>
        <button
          type="button"
          class="rw-btn rw-btn--secondary"
          id="rwShopCollectionBtn"
          data-product-id="${item.id}"
        >
          <span>Shop the Collection</span>
          <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>
        </button>
      `;

      const shopBtn = document.getElementById('rwShopCollectionBtn');
      if (shopBtn) {
        shopBtn.addEventListener('click', () => {
          const collectionSection = document.getElementById('collection');
          if (collectionSection) {
            collectionSection.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }
    }

    function selectGarment(idx) {
      clearTimeout(resetTimer);
      selectedIndex = idx;

      if (idx === -1) {
        stage.classList.remove('has-selection');
        garmentEls.forEach((el) => {
          el.classList.remove('is-selected');
          el.setAttribute('aria-pressed', 'false');
        });
      } else {
        stage.classList.add('has-selection');
        garmentEls.forEach((el, i) => {
          const isMatch = i === idx;
          el.classList.toggle('is-selected', isMatch);
          el.setAttribute('aria-pressed', String(isMatch));
        });
      }

      renderInfo(idx);
    }

    function scheduleReset() {
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        selectGarment(-1);
      }, 320);
    }

    // Bind hover, tap, and keyboard events
    garmentEls.forEach((el, idx) => {
      el.addEventListener('mouseenter', () => {
        if (!isTouchDevice()) {
          selectGarment(idx);
        }
      });

      el.addEventListener('focus', () => {
        selectGarment(idx);
      });

      el.addEventListener('click', () => {
        if (isTouchDevice()) {
          selectGarment(selectedIndex === idx ? -1 : idx);
        } else {
          selectGarment(idx);
        }
      });

      el.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (idx + 1) % garmentEls.length;
          garmentEls[next].focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (idx - 1 + garmentEls.length) % garmentEls.length;
          garmentEls[prev].focus();
        } else if (e.key === 'Escape') {
          selectGarment(-1);
          el.blur();
        }
      });
    });

    stage.addEventListener('mouseleave', () => {
      if (!isTouchDevice()) {
        scheduleReset();
      }
    });

    stage.addEventListener('mouseenter', () => {
      clearTimeout(resetTimer);
    });
  }

  function handleImageFallbacks() {
    document.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', function () {
        this.classList.add('rw-img-broken');
      });
    });
  }

  function init() {
    initShowroomRail();
    handleImageFallbacks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
