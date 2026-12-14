/* ==========================================================================
   ReWear – Interactive Digital Fashion Runway Controller
   Manages 5 independent category runways, depth transitions, & product sync
   ========================================================================== */

(function (global) {
  const WISHLIST_KEY = 'rewear-wishlist';

  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function toggleWishlistId(id) {
    const list = getWishlist();
    const idx = list.indexOf(id);
    if (idx === -1) list.push(id);
    else list.splice(idx, 1);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    document.dispatchEvent(new CustomEvent('rewear:wishlist-updated'));
    return idx === -1;
  }

  function initRunway() {
    const data = global.ReWearCollectionData;
    if (!data || !data.RUNWAY_CATEGORIES) return;

    const tabsMount = document.getElementById('rwCatTabs');
    const infoMount = document.getElementById('rwRunwayInfo');
    const stageMount = document.getElementById('rwRunwayStage');
    const productsMount = document.getElementById('rwRunwayProducts');
    const shell = document.getElementById('rwRunwayShell');
    if (!tabsMount || !infoMount || !stageMount || !productsMount) return;

    const categories = Object.values(data.RUNWAY_CATEGORIES);
    const params = new URLSearchParams(window.location.search);
    const initialCat = data.RUNWAY_CATEGORIES[params.get('category')] ? params.get('category') : 'womens';

    let activeCatId = initialCat;
    let activeLookIdx = 0;
    let autoplayTimer = null;
    let isPlaying = false;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function renderTabs() {
      tabsMount.innerHTML = categories
        .map(
          (cat) => `
          <button
            type="button"
            class="rw-cat-tab ${cat.id === activeCatId ? 'is-active' : ''}"
            data-cat="${cat.id}"
            role="tab"
            aria-selected="${cat.id === activeCatId}"
          >
            <span class="rw-cat-tab__thumb">
              <img src="${cat.thumbnail}" alt="${cat.name}" loading="eager" />
            </span>
            <span class="rw-cat-tab__name">${cat.name}</span>
          </button>`
        )
        .join('');

      tabsMount.querySelectorAll('.rw-cat-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextCat = btn.getAttribute('data-cat');
          if (nextCat && nextCat !== activeCatId) {
            pauseAutoplay();
            activeCatId = nextCat;
            activeLookIdx = 0;
            renderTabs();
            buildRunwayStage();
            updateRunwayState();
          }
        });
      });
    }

    function buildRunwayStage() {
      const cat = data.RUNWAY_CATEGORIES[activeCatId];
      stageMount.innerHTML = cat.looks
        .map(
          (look, idx) => `
          <div class="rw-runway-model" data-look-idx="${idx}" data-depth="hidden">
            <img src="${look.modelImage}" alt="${look.modelAlt}" loading="eager" />
          </div>`
        )
        .join('');

      stageMount.querySelectorAll('.rw-runway-model').forEach((modelEl) => {
        modelEl.addEventListener('click', () => {
          const idx = parseInt(modelEl.getAttribute('data-look-idx'), 10);
          if (!Number.isNaN(idx) && idx !== activeLookIdx) {
            pauseAutoplay();
            activeLookIdx = idx;
            updateRunwayState();
          }
        });
      });
    }

    function preloadNextLook() {
      const looks = data.RUNWAY_CATEGORIES[activeCatId].looks;
      const nextIdx = (activeLookIdx + 1) % looks.length;
      const nextLook = looks[nextIdx];
      if (!nextLook) return;
      const urls = [nextLook.modelImage, ...nextLook.products.map((p) => p.image)];
      urls.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }

    function updateRunwayState() {
      const cat = data.RUNWAY_CATEGORIES[activeCatId];
      const looks = cat.looks;
      const total = looks.length;
      const currentLook = looks[activeLookIdx];

      // 1. Update Left Info + Controls
      const numStr = String(activeLookIdx + 1).padStart(2, '0');
      const totalStr = String(total).padStart(2, '0');
      const dotsHtml = looks
        .map(
          (_, i) => `
          <button
            type="button"
            class="rw-runway-dot ${i === activeLookIdx ? 'is-active' : ''}"
            data-dot-idx="${i}"
            aria-label="Go to Look ${i + 1}"
          ></button>`
        )
        .join('');

      infoMount.innerHTML = `
        <div>
          <span class="rw-runway-season">${cat.season}</span>
          <h3 class="rw-runway-title">${cat.collectionTitle}</h3>
          <p class="rw-runway-desc">${cat.description}</p>
        </div>

        <div class="rw-look-counter-box">
          <div class="rw-look-number">LOOK ${numStr} / ${totalStr}</div>
          <div class="rw-look-title">${currentLook.title}</div>
          <p class="rw-look-note">${currentLook.note}</p>

          <div class="rw-runway-controls">
            <button type="button" class="rw-runway-ctrl-btn rw-runway-ctrl-btn--arrow" id="rwPrevLook" aria-label="Previous look">
              <i class="bi bi-arrow-left"></i>
            </button>
            <button type="button" class="rw-runway-ctrl-btn rw-runway-ctrl-btn--arrow" id="rwNextLook" aria-label="Next look">
              <i class="bi bi-arrow-right"></i>
            </button>
            <button type="button" class="rw-runway-ctrl-btn" id="rwToggleAutoplay" aria-label="${isPlaying ? 'Pause runway' : 'Autoplay runway'}" title="${isPlaying ? 'Pause' : 'Play'}">
              <i class="bi ${isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}"></i>
            </button>
          </div>

          <div class="rw-runway-dots">${dotsHtml}</div>
        </div>
      `;

      document.getElementById('rwPrevLook').addEventListener('click', () => {
        pauseAutoplay();
        activeLookIdx = (activeLookIdx - 1 + total) % total;
        updateRunwayState();
      });

      document.getElementById('rwNextLook').addEventListener('click', () => {
        pauseAutoplay();
        activeLookIdx = (activeLookIdx + 1) % total;
        updateRunwayState();
      });

      document.getElementById('rwToggleAutoplay').addEventListener('click', () => {
        if (isPlaying) pauseAutoplay();
        else startAutoplay();
      });

      infoMount.querySelectorAll('.rw-runway-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          pauseAutoplay();
          activeLookIdx = parseInt(dot.getAttribute('data-dot-idx'), 10);
          updateRunwayState();
        });
      });

      // 2. Update Center Model Depths
      const modelEls = stageMount.querySelectorAll('.rw-runway-model');
      modelEls.forEach((el, idx) => {
        const diff = (idx - activeLookIdx + total) % total;
        if (diff === 0) {
          el.setAttribute('data-depth', '0');
        } else if (diff === 1) {
          el.setAttribute('data-depth', '1');
        } else if (diff === 2) {
          el.setAttribute('data-depth', '2');
        } else if (diff === 3 && total > 4) {
          el.setAttribute('data-depth', '3');
        } else if (diff === total - 1) {
          el.setAttribute('data-depth', 'prev');
        } else {
          el.setAttribute('data-depth', 'hidden');
        }
      });

      // 3. Synchronize Right-Side Product Showcase
      const wishlist = getWishlist();
      const itemsHtml = currentLook.products
        .map((prod, pIdx) => {
          const pid = prod.productId || prod.id;
          const liked = wishlist.includes(pid);
          return `
            <div class="rw-runway-item" style="animation-delay: ${pIdx * 80}ms;">
              <div class="rw-runway-item__img">
                <img src="${prod.image}" alt="${prod.name}" loading="eager" />
              </div>
              <div>
                <h4 class="rw-runway-item__name">${prod.name}</h4>
                <div class="rw-runway-item__price">${prod.price}</div>
              </div>
              <div class="rw-runway-item__actions">
                <button
                  type="button"
                  class="rw-mini-icon-btn rw-runway-wish ${liked ? 'is-liked' : ''}"
                  data-prod-id="${pid}"
                  aria-label="Toggle wishlist for ${prod.name}"
                >
                  <i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i>
                </button>
                <button
                  type="button"
                  class="rw-mini-icon-btn rw-runway-plus"
                  data-prod-idx="${pIdx}"
                  aria-label="Quick view ${prod.name}"
                >
                  <i class="bi bi-plus-lg"></i>
                </button>
              </div>
            </div>`;
        })
        .join('');

      preloadNextLook();

      productsMount.innerHTML = `
        <span class="rw-runway-products__label">In This Look</span>
        ${itemsHtml}
      `;

      productsMount.querySelectorAll('.rw-runway-wish').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-prod-id');
          const nowLiked = toggleWishlistId(id);
          btn.classList.toggle('is-liked', nowLiked);
          btn.querySelector('i').className = `bi ${nowLiked ? 'bi-heart-fill' : 'bi-heart'}`;
        });
      });

      productsMount.querySelectorAll('.rw-runway-plus').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pIdx = parseInt(btn.getAttribute('data-prod-idx'), 10);
          const prod = currentLook.products[pIdx];
          if (prod && typeof global.openCollectionPreview === 'function') {
            global.openCollectionPreview({
              id: prod.productId || prod.id,
              name: prod.name,
              categoryLabel: cat.name,
              gender: cat.name === "Men's Wear" ? "Men's Wear" : "Women's Wear",
              sizes: ['S', 'M', 'L'],
              rentalAvailable: true,
              resaleAvailable: true,
              rentalPrice: null,
              resalePrice: null,
              customPriceText: prod.price,
              condition: 'Curated Runway Edit',
              image: prod.image,
              alt: prod.name,
              note: `${currentLook.title} — ${currentLook.note}`
            });
          }
        });
      });
    }

    function startAutoplay() {
      if (prefersReducedMotion) return;
      clearInterval(autoplayTimer);
      isPlaying = true;
      const playBtn = document.getElementById('rwToggleAutoplay');
      if (playBtn) playBtn.querySelector('i').className = 'bi bi-pause-fill';

      autoplayTimer = setInterval(() => {
        const total = data.RUNWAY_CATEGORIES[activeCatId].looks.length;
        activeLookIdx = (activeLookIdx + 1) % total;
        updateRunwayState();
      }, 4800);
    }

    function pauseAutoplay() {
      clearInterval(autoplayTimer);
      isPlaying = false;
      const playBtn = document.getElementById('rwToggleAutoplay');
      if (playBtn) playBtn.querySelector('i').className = 'bi bi-play-fill';
    }

    // Keyboard navigation when runway shell is focused or hovered
    if (shell) {
      shell.addEventListener('keydown', (e) => {
        const total = data.RUNWAY_CATEGORIES[activeCatId].looks.length;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          pauseAutoplay();
          activeLookIdx = (activeLookIdx + 1) % total;
          updateRunwayState();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          pauseAutoplay();
          activeLookIdx = (activeLookIdx - 1 + total) % total;
          updateRunwayState();
        }
      });
    }

    renderTabs();
    buildRunwayStage();
    updateRunwayState();
  }

  global.ReWearWishlist = { getWishlist, toggleWishlistId };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRunway);
  } else {
    initRunway();
  }
})(window);
