/* ==========================================================================
   ReWear – Main Collection Browsing, Filters, Preview & Hotspots
   ========================================================================== */

(function (global) {
  let currentView = 'grid';

  function parseNumericPrice(text) {
    const match = String(text || '').replace(/,/g, '').match(/\d+/);
    return match ? Number(match[0]) : 0;
  }

  function openCollectionPreview(product) {
    const modalEl = document.getElementById('rwPreviewModal');
    if (!modalEl || typeof bootstrap === 'undefined') return;

    document.getElementById('rwPreviewImg').src = product.image;
    document.getElementById('rwPreviewImg').alt = product.alt || product.name;
    document.getElementById('rwPreviewCat').textContent = `${product.categoryLabel} • ${product.gender}`;
    document.getElementById('rwPreviewTitle').textContent = product.name;
    document.getElementById('rwPreviewNote').textContent = product.note || '';

    const sizes = Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['S', 'M', 'L'];
    let selectedSize = sizes[0];
    const sizesMount = document.getElementById('rwPreviewSizes');

    function renderSizes() {
      sizesMount.innerHTML = sizes
        .map((s) => `<button type="button" class="rw-book-chip${s === selectedSize ? ' is-active' : ''}" data-preview-size="${s}">${s}</button>`)
        .join('');
      sizesMount.querySelectorAll('[data-preview-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSize = btn.getAttribute('data-preview-size');
          renderSizes();
        });
      });
    }
    renderSizes();

    const rentEl = document.getElementById('rwPreviewRent');
    const resaleEl = document.getElementById('rwPreviewResale');

    if (product.customPriceText) {
      rentEl.textContent = product.customPriceText;
      resaleEl.textContent = product.condition || 'Runway Feature';
    } else {
      rentEl.textContent = product.rentalAvailable && product.rentalPrice ? `₹${product.rentalPrice.toLocaleString('en-IN')} / 4 days` : 'Not for Rent';
      resaleEl.textContent = product.resaleAvailable && product.resalePrice ? `₹${product.resalePrice.toLocaleString('en-IN')} (${product.condition})` : 'Rental Only';
    }

    const isRentalOnly = Boolean(product.rentalAvailable && !product.resaleAvailable);
    const isResaleOnly = Boolean(product.resaleAvailable && !product.rentalAvailable);
    const flowType = isRentalOnly ? 'rental' : (isResaleOnly ? 'resale' : (product.rentalAvailable ? 'rental' : 'resale'));
    const unitPrice = product.rentalAvailable && product.rentalPrice
      ? product.rentalPrice
      : (product.resalePrice || parseNumericPrice(product.customPriceText));
    const cartType = isRentalOnly ? 'rental' : (isResaleOnly ? 'resale' : 'collection');
    const availability = product.availability || 'Available';

    const wishBtn = document.getElementById('rwPreviewWishBtn');
    if (wishBtn && global.ReWearWishlist) {
      const syncWish = () => {
        const active = global.ReWearWishlist.getWishlist().includes(product.id);
        wishBtn.classList.toggle('is-active', active);
        wishBtn.innerHTML = `<i class="bi ${active ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>`;
      };
      syncWish();
      wishBtn.onclick = () => {
        global.ReWearWishlist.toggleWishlistId(product.id);
        syncWish();
      };
    }

    const addCartBtn = document.getElementById('rwPreviewAddCartBtn');
    if (addCartBtn) {
      addCartBtn.onclick = () => {
        if (!global.ReWearCart) return;
        global.ReWearCart.addItem({
          productId: product.id,
          productType: cartType,
          name: product.name,
          image: product.image,
          price: unitPrice,
          size: selectedSize,
          quantity: 1,
          rentalDuration: cartType === 'rental' ? 4 : null,
          availability: availability,
          maxQuantity: cartType === 'resale' ? 1 : 10
        });
      };
    }

    const bookNowBtn = document.getElementById('rwPreviewBookNowBtn');
    if (bookNowBtn) {
      bookNowBtn.onclick = () => {
        if (!global.ReWearCart) return;
        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.hide();
        global.ReWearCart.openBookNow({
          productId: product.id,
          productType: flowType,
          name: product.name,
          image: product.image,
          price: flowType === 'rental' ? (product.rentalPrice || unitPrice) : (product.resalePrice || unitPrice),
          basePrice3Days: flowType === 'rental' ? (product.rentalPrice || unitPrice) : null,
          sizes: sizes,
          size: selectedSize,
          rentalDuration: flowType === 'rental' ? 5 : null,
          condition: product.condition || '',
          availability: availability
        });
      };
    }

    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  }

  global.openCollectionPreview = openCollectionPreview;

  function initCollectionMarketplace() {
    const data = global.ReWearCollectionData;
    if (!data || !data.COLLECTION_PRODUCTS) return;

    const grid = document.getElementById('rwCollectionGrid');
    const countLabel = document.getElementById('rwResultCount');
    const searchInput = document.getElementById('rwSearchInput');
    const catSelect = document.getElementById('rwCatFilter');
    const genderSelect = document.getElementById('rwGenderFilter');
    const sizeSelect = document.getElementById('rwSizeFilter');
    const modeSelect = document.getElementById('rwModeFilter');
    const sortSelect = document.getElementById('rwSortSelect');
    const priceRange = document.getElementById('rwPriceRange');
    const priceLabel = document.getElementById('rwPriceValue');
    const resetBtn = document.getElementById('rwResetFilters');
    const gridViewBtn = document.getElementById('rwGridViewBtn');
    const listViewBtn = document.getElementById('rwListViewBtn');

    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get('category') && catSelect) {
      const catVal = params.get('category');
      if (['womens', 'mens', 'ethnic', 'casual', 'accessories'].includes(catVal)) {
        catSelect.value = catVal;
      }
    }

    function getFilteredProducts() {
      const query = (searchInput?.value || '').trim().toLowerCase();
      const cat = catSelect?.value || 'all';
      const gender = genderSelect?.value || 'all';
      const size = sizeSelect?.value || 'all';
      const mode = modeSelect?.value || 'all';
      const maxPrice = parseInt(priceRange?.value || '12000', 10);
      const sort = sortSelect?.value || 'popular';

      const filtered = data.COLLECTION_PRODUCTS.filter((item) => {
        if (query && !item.name.toLowerCase().includes(query) && !item.categoryLabel.toLowerCase().includes(query)) return false;
        if (cat !== 'all' && item.category !== cat) return false;
        if (gender !== 'all' && item.gender !== gender) return false;
        if (size !== 'all' && !item.sizes.includes(size)) return false;
        if (mode === 'rent' && !item.rentalAvailable) return false;
        if (mode === 'resale' && !item.resaleAvailable) return false;

        const lowestPrice = Math.min(
          item.rentalPrice || Infinity,
          item.resalePrice || Infinity
        );
        if (lowestPrice > maxPrice) return false;
        return true;
      });

      filtered.sort((a, b) => {
        const priceA = a.rentalPrice || a.resalePrice || 0;
        const priceB = b.rentalPrice || b.resalePrice || 0;
        if (sort === 'price-asc') return priceA - priceB;
        if (sort === 'price-desc') return priceB - priceA;
        if (sort === 'newest') return new Date(b.dateAdded) - new Date(a.dateAdded);
        return b.popularity - a.popularity;
      });

      return filtered;
    }

    function renderGrid() {
      const items = getFilteredProducts();
      const wishlist = global.ReWearWishlist ? global.ReWearWishlist.getWishlist() : [];

      if (countLabel) {
        countLabel.textContent = `${items.length} ${items.length === 1 ? 'piece' : 'pieces'} available`;
      }

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="col-12 text-center py-5">
            <p class="rw-lead mx-auto mb-3">No garments matched your current filters.</p>
            <button type="button" class="rw-btn rw-btn--secondary" id="rwEmptyResetBtn">
              <span>Reset All Filters</span>
              <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-counterclockwise"></i></span>
            </button>
          </div>
        `;
        document.getElementById('rwEmptyResetBtn')?.addEventListener('click', resetAllFilters);
        return;
      }

      grid.innerHTML = items
        .map((item) => {
          const liked = wishlist.includes(item.id);
          return `
          <div class="col-12 col-sm-6 col-lg-4 col-xl-3 rw-col-item">
            <article class="rw-col-card">
              <div class="rw-col-card__media">
                <img src="${item.image}" alt="${item.alt}" class="rw-col-card__img-main" loading="lazy" />
                <div class="rw-col-card__badges">
                  ${item.rentalAvailable ? '<span class="rw-badge-pill rw-badge-pill--rent">Rent</span>' : ''}
                  ${item.resaleAvailable ? '<span class="rw-badge-pill">Buy Pre-Loved</span>' : ''}
                </div>
                <div class="rw-col-card__wish">
                  <button
                    type="button"
                    class="rw-mini-icon-btn rw-col-wish-btn ${liked ? 'is-liked' : ''}"
                    data-id="${item.id}"
                    aria-label="Save ${item.name} to wishlist"
                  >
                    <i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i>
                  </button>
                </div>
              </div>
              <div class="rw-col-card__body">
                <span class="rw-col-card__meta">${item.categoryLabel} • ${item.gender}</span>
                <h3 class="rw-col-card__title">${item.name}</h3>
                <p class="rw-col-card__sizes">Sizes: ${item.sizes.join(', ')}</p>

                <div class="rw-col-card__prices">
                  <div>
                    <span class="rw-price-box__label">Rent</span>
                    <span class="rw-price-box__value">${item.rentalAvailable ? `₹${item.rentalPrice.toLocaleString('en-IN')}` : '—'}</span>
                  </div>
                  <div>
                    <span class="rw-price-box__label">Buy Pre-Loved</span>
                    <span class="rw-price-box__value">${item.resaleAvailable ? `₹${item.resalePrice.toLocaleString('en-IN')}` : '—'}</span>
                  </div>
                </div>

                <button
                  type="button"
                  class="rw-btn rw-btn--secondary w-100 rw-quick-preview-btn"
                  data-id="${item.id}"
                >
                  <span>Quick Preview</span>
                  <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-eye"></i></span>
                </button>
              </div>
            </article>
          </div>`;
        })
        .join('');

      grid.querySelectorAll('.rw-col-wish-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (global.ReWearWishlist) {
            const liked = global.ReWearWishlist.toggleWishlistId(id);
            btn.classList.toggle('is-liked', liked);
            btn.querySelector('i').className = `bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`;
          }
        });
      });

      grid.querySelectorAll('.rw-quick-preview-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const prod = data.COLLECTION_PRODUCTS.find((p) => p.id === id);
          if (prod) openCollectionPreview(prod);
        });
      });
    }

    function resetAllFilters() {
      if (searchInput) searchInput.value = '';
      if (catSelect) catSelect.value = 'all';
      if (genderSelect) genderSelect.value = 'all';
      if (sizeSelect) sizeSelect.value = 'all';
      if (modeSelect) modeSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'popular';
      if (priceRange) {
        priceRange.value = '12000';
        if (priceLabel) priceLabel.textContent = '₹12,000';
      }
      renderGrid();
    }

    [searchInput, catSelect, genderSelect, sizeSelect, modeSelect, sortSelect].forEach((el) => {
      if (el) el.addEventListener('input', renderGrid);
      if (el) el.addEventListener('change', renderGrid);
    });

    if (priceRange) {
      priceRange.addEventListener('input', () => {
        if (priceLabel) priceLabel.textContent = `₹${parseInt(priceRange.value, 10).toLocaleString('en-IN')}`;
        renderGrid();
      });
    }

    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);

    if (gridViewBtn && listViewBtn) {
      gridViewBtn.addEventListener('click', () => {
        currentView = 'grid';
        grid.classList.remove('is-list');
        gridViewBtn.classList.add('is-active');
        listViewBtn.classList.remove('is-active');
      });
      listViewBtn.addEventListener('click', () => {
        currentView = 'list';
        grid.classList.add('is-list');
        listViewBtn.classList.add('is-active');
        gridViewBtn.classList.remove('is-active');
      });
    }

    document.addEventListener('rewear:wishlist-updated', renderGrid);
    renderGrid();
  }

  function initHotspots() {
    const pins = document.querySelectorAll('.rw-hotspot-pin');
    const titleEl = document.getElementById('rwHotspotTitle');
    const tagEl = document.getElementById('rwHotspotTag');
    const descEl = document.getElementById('rwHotspotDesc');
    if (!pins.length || !titleEl || !descEl) return;

    const details = {
      fabric: {
        tag: '01 • Fabric & Material',
        title: 'Natural Weaves & Breathable Tailoring',
        desc: 'Every listing notes the primary textile—such as European flax linen, organic cotton fleece, or handwoven silk—so you know how it drapes and breathes.'
      },
      fit: {
        tag: '02 • Fit & Sizing',
        title: 'Clear Proportions & Measurements',
        desc: 'Garments include standard size tags alongside silhouette notes (relaxed, tailored, or free-size drape) for confident selection.'
      },
      condition: {
        tag: '03 • Garment Condition',
        title: 'Inspected & Steamed Before Every Chapter',
        desc: 'Pre-loved resale pieces are graded honestly (Like New, Excellent Pre-Loved, or Curated Vintage) and rentals are professionally cleaned between wears.'
      },
      availability: {
        tag: '04 • Rental or Resale',
        title: 'Flexible Ways to Wear',
        desc: 'Check whether a piece is available for a 4-day rental, permanent pre-loved purchase, or both.'
      },
      occasion: {
        tag: '05 • Styling & Occasion',
        title: 'Dressing With Intention',
        desc: 'Curated styling notes help pair outerwear, separates, and accessories for everyday rotation or milestone celebrations.'
      }
    };

    function activatePin(pin) {
      const key = pin.getAttribute('data-hotspot');
      const info = details[key];
      if (!info) return;

      pins.forEach((p) => p.classList.remove('is-active'));
      pin.classList.add('is-active');

      tagEl.textContent = info.tag;
      titleEl.textContent = info.title;
      descEl.textContent = info.desc;
    }

    pins.forEach((pin) => {
      pin.addEventListener('click', () => activatePin(pin));
      pin.addEventListener('mouseenter', () => activatePin(pin));
    });
  }

  function init() {
    initCollectionMarketplace();
    initHotspots();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
