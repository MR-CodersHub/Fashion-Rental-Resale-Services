/* ==========================================================================
   ReWear – Rotating Digital Wardrobe Controller (Section 3)
   ========================================================================== */

(function (global) {
  function calcRentalPrice(base3Days, days) {
    const data = global.ReWearRentData;
    const dur = data?.RENTAL_DURATIONS?.find((d) => d.days === days);
    const mult = dur ? dur.multiplier : 1;
    return Math.round((base3Days * mult) / 50) * 50;
  }

  function initRentalWardrobe() {
    const data = global.ReWearRentData;
    if (!data || !data.WARDROBE_CATEGORIES) return;

    const catsMount = document.getElementById('rwWardrobeCats');
    const subtitleEl = document.getElementById('rwWardrobeSubtitle');
    const modelFrame = document.getElementById('rwWardrobeModelFrame');
    const modelImg = document.getElementById('rwWardrobeModelImg');
    const detailMount = document.getElementById('rwWardrobeDetail');
    const rackMount = document.getElementById('rwWardrobeRack');
    if (!catsMount || !modelFrame || !modelImg || !detailMount || !rackMount) return;

    const categories = Object.values(data.WARDROBE_CATEGORIES);
    let activeCatId = 'womens';
    let activeItemIdx = 0;
    let selectedSize = null;
    let selectedDays = 3;

    function renderCategories() {
      catsMount.innerHTML = categories
        .map(
          (cat) => `
          <button
            type="button"
            class="rw-wardrobe-cat-btn ${cat.id === activeCatId ? 'is-active' : ''}"
            data-cat="${cat.id}"
          >
            <span>${cat.name}</span>
            <i class="bi bi-arrow-right-short fs-5" aria-hidden="true"></i>
          </button>`
        )
        .join('');

      catsMount.querySelectorAll('.rw-wardrobe-cat-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextCat = btn.getAttribute('data-cat');
          if (nextCat && nextCat !== activeCatId) {
            activeCatId = nextCat;
            activeItemIdx = 0;
            selectedSize = null;
            selectedDays = 3;
            renderCategories();
            renderRack();
            renderActiveOutfit(true);
          }
        });
      });
    }

    function renderRack() {
      const cat = data.WARDROBE_CATEGORIES[activeCatId];
      if (subtitleEl) subtitleEl.textContent = cat.subtitle;

      rackMount.innerHTML = cat.items
        .map(
          (item, idx) => `
          <button
            type="button"
            class="rw-rack-thumb ${idx === activeItemIdx ? 'is-active' : ''}"
            data-idx="${idx}"
            aria-label="Select ${item.name}"
            aria-pressed="${idx === activeItemIdx}"
          >
            <img src="${item.productImage}" alt="${item.name}" loading="eager" />
          </button>`
        )
        .join('');

      rackMount.querySelectorAll('.rw-rack-thumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (!Number.isNaN(idx) && idx !== activeItemIdx) {
            activeItemIdx = idx;
            selectedSize = null;
            selectedDays = cat.items[idx].durations[0] || 3;
            updateRackActive();
            renderActiveOutfit(true);
          }
        });

        btn.addEventListener('keydown', (e) => {
          const len = cat.items.length;
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            const next = (activeItemIdx + 1) % len;
            rackMount.querySelectorAll('.rw-rack-thumb')[next]?.click();
            rackMount.querySelectorAll('.rw-rack-thumb')[next]?.focus();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            const prev = (activeItemIdx - 1 + len) % len;
            rackMount.querySelectorAll('.rw-rack-thumb')[prev]?.click();
            rackMount.querySelectorAll('.rw-rack-thumb')[prev]?.focus();
          }
        });
      });
    }

    function updateRackActive() {
      rackMount.querySelectorAll('.rw-rack-thumb').forEach((btn, i) => {
        const match = i === activeItemIdx;
        btn.classList.toggle('is-active', match);
        btn.setAttribute('aria-pressed', String(match));
      });
    }

    function renderActiveOutfit(animateModel) {
      const cat = data.WARDROBE_CATEGORIES[activeCatId];
      const item = cat.items[activeItemIdx];
      if (!item) return;

      if (!selectedSize || !item.sizes.includes(selectedSize)) {
        selectedSize = item.sizes[0];
      }
      if (!item.durations.includes(selectedDays)) {
        selectedDays = item.durations[0];
      }

      if (animateModel) {
        modelFrame.classList.add('is-switching');
        setTimeout(() => {
          modelImg.src = item.modelImage;
          modelImg.alt = item.alt;
          modelFrame.classList.remove('is-switching');
        }, 160);
      } else {
        modelImg.src = item.modelImage;
        modelImg.alt = item.alt;
      }

      const calculatedPrice = calcRentalPrice(item.basePrice3Days, selectedDays);

      const sizesHtml = item.sizes
        .map(
          (s) => `
          <button type="button" class="rw-chip-btn rw-w-size-btn ${s === selectedSize ? 'is-active' : ''}" data-size="${s}">
            ${s}
          </button>`
        )
        .join('');

      const durationsHtml = item.durations
        .map(
          (d) => `
          <button type="button" class="rw-chip-btn rw-w-dur-btn ${d === selectedDays ? 'is-active' : ''}" data-days="${d}">
            ${d} Days
          </button>`
        )
        .join('');

      detailMount.innerHTML = `
        <div class="rw-wardrobe-detail__top">
          <div class="rw-wardrobe-detail__thumb">
            <img src="${item.productImage}" alt="${item.name}" />
          </div>
          <div>
            <span class="rw-col-card__meta d-block mb-1">${item.category}</span>
            <h3 class="h5 font-display mb-1">${item.name}</h3>
            <span class="badge rounded-pill" style="background: rgba(184, 203, 165, 0.38); color: var(--rw-text-heading);">
              ${item.available ? 'Available for Rent' : 'Currently Reserved'}
            </span>
          </div>
        </div>

        <div class="p-3 rounded-3 mb-3" style="background: var(--rw-bg-elevated); border: 1px solid var(--rw-border-subtle);">
          <div class="d-flex justify-content-between align-items-baseline">
            <span class="rw-price-box__label">Rental (${selectedDays} Days)</span>
            <span class="h5 mb-0 fw-bold" style="color: var(--rw-text-heading);">₹${calculatedPrice.toLocaleString('en-IN')}</span>
          </div>
          ${item.retailPrice ? `<div class="d-flex justify-content-between align-items-baseline mt-1"><span class="small" style="color: var(--rw-text-muted);">Retail Reference</span><span class="rw-rent-retail-strike">₹${item.retailPrice.toLocaleString('en-IN')}</span></div>` : ''}
        </div>

        <div class="mb-3">
          <span class="d-block small fw-semibold mb-1">Select Size</span>
          <div class="rw-wardrobe-chip-group">${sizesHtml}</div>
        </div>

        <div class="mb-3">
          <span class="d-block small fw-semibold mb-1">Select Duration</span>
          <div class="rw-wardrobe-chip-group">${durationsHtml}</div>
        </div>

        <div class="d-flex flex-column gap-2">
          <button type="button" class="rw-btn rw-btn--primary w-100 justify-content-between" id="rwWardrobeAddBtn">
            <span>Add to Cart</span>
            <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-bag-plus"></i></span>
          </button>
          <button type="button" class="rw-btn rw-btn--outline w-100 justify-content-between" id="rwWardrobeBookBtn">
            <span>Book Now</span>
            <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>
          </button>
        </div>
      `;

      detailMount.querySelectorAll('.rw-w-size-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSize = btn.getAttribute('data-size');
          renderActiveOutfit(false);
        });
      });

      detailMount.querySelectorAll('.rw-w-dur-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedDays = parseInt(btn.getAttribute('data-days'), 10);
          renderActiveOutfit(false);
        });
      });

      document.getElementById('rwWardrobeAddBtn')?.addEventListener('click', () => {
        if (global.ReWearCart) {
          global.ReWearCart.addItem({
            productId: item.id,
            productType: 'rental',
            name: item.name,
            image: item.productImage,
            price: calculatedPrice,
            size: selectedSize,
            quantity: 1,
            rentalDuration: selectedDays,
            availability: item.available ? 'Available' : 'Unavailable'
          });
        }
      });

      document.getElementById('rwWardrobeBookBtn')?.addEventListener('click', () => {
        if (global.ReWearCart) {
          global.ReWearCart.openBookNow({
            productId: item.id,
            productType: 'rental',
            name: item.name,
            image: item.productImage,
            price: calculatedPrice,
            basePrice3Days: item.basePrice3Days,
            sizes: item.sizes,
            size: selectedSize,
            durationOptions: item.durations,
            rentalDuration: selectedDays,
            availability: item.available ? 'Available' : 'Unavailable'
          });
        }
      });
    }

    renderCategories();
    renderRack();
    renderActiveOutfit(false);
  }

  global.ReWearCalcRentalPrice = calcRentalPrice;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRentalWardrobe);
  } else {
    initRentalWardrobe();
  }
})(window);
