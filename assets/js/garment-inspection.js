/* ==========================================================================
   ReWear – Second-Life Studio & Garment Detail Lens Controller
   Manages Section 3 (Studio) and Section 5 (Garment Inspection Hotspots)
   ========================================================================== */

(function (global) {
  function getCondClass(cond) {
    if (cond === 'Like New') return 'rw-cond-badge--like-new';
    if (cond === 'Excellent') return 'rw-cond-badge--excellent';
    if (cond === 'Good') return 'rw-cond-badge--good';
    return 'rw-cond-badge--fair';
  }

  function initSecondLifeStudio() {
    const data = global.ReWearResaleData;
    if (!data?.STUDIO_GARMENTS?.length) return;

    const storyMount = document.getElementById('rwStudioStory');
    const stageMount = document.getElementById('rwStudioStage');
    const condMount = document.getElementById('rwStudioCondition');
    const selectorMount = document.getElementById('rwStudioSelector');
    if (!storyMount || !stageMount || !condMount || !selectorMount) return;

    let activeIdx = 0;
    let activeLensIdx = 0;

    function renderSelector() {
      selectorMount.innerHTML = data.STUDIO_GARMENTS.map(
        (g, idx) => `
        <button
          type="button"
          class="rw-rack-thumb ${idx === activeIdx ? 'is-active' : ''}"
          data-idx="${idx}"
          aria-label="Inspect ${g.name}"
        >
          <img src="${g.mainImage}" alt="${g.name}" loading="eager" />
        </button>`
      ).join('');

      selectorMount.querySelectorAll('.rw-rack-thumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (idx !== activeIdx) {
            activeIdx = idx;
            activeLensIdx = 0;
            renderSelector();
            renderActiveGarment(true);
          }
        });
      });
    }

    function renderActiveGarment(animate) {
      const g = data.STUDIO_GARMENTS[activeIdx];
      const condDesc = data.CONDITION_GRADES[g.condition] || '';
      const activeLens = g.lenses[activeLensIdx] || g.lenses[0];

      storyMount.innerHTML = `
        <span class="rw-eyebrow">${g.brand} • ${g.category}</span>
        <h3 class="h3 mb-2">${g.name}</h3>
        <p class="small mb-3" style="color: var(--rw-text-muted);">${g.story}</p>
        <div class="small mb-2"><strong>Material:</strong> ${g.material}</div>
        <div class="small"><strong>Size:</strong> ${g.size}</div>

        <div class="rw-lens-box" id="rwLensBox">
          <div class="rw-lens-box__zoom">
            <img src="${activeLens.crop}" alt="${activeLens.label}" />
          </div>
          <div>
            <span class="d-block small fw-bold" style="color: var(--rw-accent-primary);">Detail Lens: ${activeLens.label}</span>
            <span class="d-block small" style="color: var(--rw-text-muted);">${activeLens.detail}</span>
          </div>
        </div>
      `;

      const pinsHtml = g.lenses
        .map(
          (l, i) => `
          <button
            type="button"
            class="rw-lens-pin ${i === activeLensIdx ? 'is-active' : ''}"
            data-lens="${i}"
            style="left: ${l.x}%; top: ${l.y}%;"
            aria-label="Inspect ${l.label}"
          >
            ${i + 1}
          </button>`
        )
        .join('');

      if (animate) {
        stageMount.classList.add('is-switching');
        setTimeout(() => {
          stageMount.innerHTML = `<img src="${g.mainImage}" alt="${g.name}" />${pinsHtml}`;
          stageMount.classList.remove('is-switching');
          bindLensPins();
        }, 150);
      } else {
        stageMount.innerHTML = `<img src="${g.mainImage}" alt="${g.name}" />${pinsHtml}`;
        bindLensPins();
      }

      condMount.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
          <span class="rw-cond-badge ${getCondClass(g.condition)}">${g.condition}</span>
          <span class="small fw-semibold" style="color: var(--rw-text-muted);">Pre-Loved Purchase</span>
        </div>

        <div class="p-3 rounded-3 mb-3" style="background: var(--rw-bg-elevated); border: 1px solid var(--rw-border-subtle);">
          <div class="d-flex justify-content-between align-items-baseline">
            <span class="rw-price-box__label">Resale Price</span>
            <span class="h4 mb-0 font-display fw-bold" style="color: var(--rw-text-heading);">₹${g.price.toLocaleString('en-IN')}</span>
          </div>
          ${g.originalPrice ? `<div class="d-flex justify-content-between align-items-baseline mt-1"><span class="small" style="color: var(--rw-text-muted);">Original Retail</span><span class="rw-rent-retail-strike">₹${g.originalPrice.toLocaleString('en-IN')}</span></div>` : ''}
        </div>

        <div class="small mb-2"><strong>Condition Note:</strong> ${condDesc}</div>
        <div class="small mb-2"><strong>Disclosed Wear:</strong> ${g.imperfections}</div>
        <div class="small mb-4"><strong>Care:</strong> ${g.careInstructions}</div>

        <div class="d-flex flex-column gap-2">
          <button type="button" class="rw-btn rw-btn--primary w-100 justify-content-between" id="rwStudioAddBag">
            <span>Add to Cart</span>
            <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-bag-plus"></i></span>
          </button>
          <button type="button" class="rw-btn rw-btn--outline w-100 justify-content-between" id="rwStudioBookBtn">
            <span>Book Now</span>
            <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>
          </button>
        </div>
      `;

      document.getElementById('rwStudioAddBag')?.addEventListener('click', () => {
        if (global.ReWearCart) {
          global.ReWearCart.addItem({
            productId: g.productId,
            productType: 'resale',
            name: g.name,
            image: g.mainImage,
            price: g.price,
            size: g.size,
            quantity: 1,
            availability: g.availability || 'Available',
            maxQuantity: 1
          });
        }
      });

      document.getElementById('rwStudioBookBtn')?.addEventListener('click', () => {
        if (global.ReWearCart) {
          global.ReWearCart.openBookNow({
            productId: g.productId,
            productType: 'resale',
            name: g.name,
            image: g.mainImage,
            price: g.price,
            sizes: [g.size],
            size: g.size,
            condition: g.condition,
            availability: g.availability || 'Available'
          });
        }
      });
    }

    function bindLensPins() {
      stageMount.querySelectorAll('.rw-lens-pin').forEach((pin) => {
        const activate = () => {
          activeLensIdx = parseInt(pin.getAttribute('data-lens'), 10);
          renderActiveGarment(false);
        };
        pin.addEventListener('click', activate);
        pin.addEventListener('mouseenter', activate);
      });
    }

    renderSelector();
    renderActiveGarment(false);
  }

  function initGarmentInspection() {
    const data = global.ReWearResaleData;
    if (!data?.INSPECTION_HOTSPOTS?.length) return;

    const pins = document.querySelectorAll('#rwInspectStage .rw-hotspot-pin');
    const closeImg = document.getElementById('rwInspectCloseImg');
    const tagEl = document.getElementById('rwInspectTag');
    const titleEl = document.getElementById('rwInspectTitle');
    const descEl = document.getElementById('rwInspectDesc');
    if (!pins.length || !closeImg || !tagEl || !titleEl || !descEl) return;

    function selectSpot(id) {
      const spot = data.INSPECTION_HOTSPOTS.find((s) => s.id === id);
      if (!spot) return;

      pins.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-spot') === id));
      closeImg.src = spot.image;
      closeImg.alt = spot.title;
      tagEl.textContent = spot.label;
      titleEl.textContent = spot.title;
      descEl.textContent = spot.description;
    }

    pins.forEach((pin) => {
      pin.addEventListener('click', () => selectSpot(pin.getAttribute('data-spot')));
      pin.addEventListener('mouseenter', () => selectSpot(pin.getAttribute('data-spot')));
    });

    selectSpot('fabric');
  }

  global.ReWearCondClass = getCondClass;

  function init() {
    initSecondLifeStudio();
    initGarmentInspection();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
