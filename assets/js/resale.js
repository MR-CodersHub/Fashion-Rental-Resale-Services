/* ==========================================================================
   ReWear – Resale Marketplace Controller
   Style Discovery, Pre-Loved Catalogue Filters, Quick View, Resale Bag, FAQs
   ========================================================================== */

(function (global) {
  const BAG_KEY = 'rewear-resale-bag';
  const WISHLIST_KEY = 'rewear-wishlist';

  function getBag() {
    try {
      return JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveBag(list) {
    localStorage.setItem(BAG_KEY, JSON.stringify(list));
    renderBagDrawer();
  }

  function addItem(entry) {
    if (global.ReWearCart) {
      global.ReWearCart.addItem({
        productId: entry.id,
        productType: 'resale',
        name: entry.name,
        image: entry.image,
        price: entry.price,
        size: entry.size,
        quantity: 1,
        availability: entry.availability || 'Available',
        maxQuantity: 1
      });
    }
  }

  function removeItem(idx) {
    if (global.ReWearCart) {
      global.ReWearCart.removeItem(idx);
    }
  }

  function renderBagDrawer() {
    /* Handled by shared navbar ReWearCart */
  }

  global.ReWearResaleBag = { addItem, removeItem, getBag };

  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function toggleWishlist(id) {
    const list = getWishlist();
    const idx = list.indexOf(id);
    if (idx === -1) list.push(id);
    else list.splice(idx, 1);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    return idx === -1;
  }

  /* ------------------------------------------------------------------------
     SECTION 2: DISCOVER BY STYLE
     ------------------------------------------------------------------------ */
  function initStyleDiscovery() {
    const data = global.ReWearResaleData;
    if (!data?.RESALE_CATEGORIES) return;

    const tabsMount = document.getElementById('rwResaleStyleTabs');
    const imgEl = document.getElementById('rwResaleStyleImg');
    const titleEl = document.getElementById('rwResaleStyleTitle');
    const descEl = document.getElementById('rwResaleStyleDesc');
    const filterBtn = document.getElementById('rwResaleStyleBtn');
    if (!tabsMount || !imgEl || !titleEl || !descEl) return;

    let activeCat = data.RESALE_CATEGORIES[0].id;

    function render() {
      tabsMount.innerHTML = data.RESALE_CATEGORIES.map(
        (c) => `
        <button type="button" class="rw-occasion-tab ${c.id === activeCat ? 'is-active' : ''}" data-cat="${c.id}">
          ${c.label}
        </button>`
      ).join('');

      const cur = data.RESALE_CATEGORIES.find((c) => c.id === activeCat);
      if (cur) {
        imgEl.src = cur.image;
        imgEl.alt = cur.alt;
        titleEl.textContent = cur.label;
        descEl.textContent = cur.description;
      }

      tabsMount.querySelectorAll('.rw-occasion-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.getAttribute('data-cat');
          render();
          const catSelect = document.getElementById('rwResaleCategory');
          if (catSelect) {
            catSelect.value = activeCat;
            catSelect.dispatchEvent(new Event('change'));
          }
        });
      });
    }

    filterBtn?.addEventListener('click', () => {
      const catSelect = document.getElementById('rwResaleCategory');
      if (catSelect) {
        catSelect.value = activeCat;
        catSelect.dispatchEvent(new Event('change'));
      }
      document.getElementById('preloved-collection')?.scrollIntoView({ behavior: 'smooth' });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     SECTION 4: EXPLORE THE PRE-LOVED COLLECTION
     ------------------------------------------------------------------------ */
  function initResaleCatalogue() {
    const data = global.ReWearResaleData;
    if (!data?.RESALE_CATALOGUE) return;

    const grid = document.getElementById('rwResaleGrid');
    const countEl = document.getElementById('rwResaleCount');
    const activePillsEl = document.getElementById('rwResaleActivePills');
    const loadMoreBtn = document.getElementById('rwResaleLoadMore');
    const searchInput = document.getElementById('rwResaleSearch');
    const genderSelect = document.getElementById('rwResaleGender');
    const catSelect = document.getElementById('rwResaleCategory');
    const brandSelect = document.getElementById('rwResaleBrand');
    const sizeSelect = document.getElementById('rwResaleSize');
    const condSelect = document.getElementById('rwResaleCondition');
    const colourSelect = document.getElementById('rwResaleColour');
    const priceRange = document.getElementById('rwResalePriceRange');
    const priceValEl = document.getElementById('rwResalePriceVal');
    const sortSelect = document.getElementById('rwResaleSort');
    const clearBtn = document.getElementById('rwResaleClear');
    const gridBtn = document.getElementById('rwResaleGridBtn');
    const listBtn = document.getElementById('rwResaleListBtn');
    if (!grid) return;

    // Populate unique brands dynamically
    if (brandSelect) {
      const brands = [...new Set(data.RESALE_CATALOGUE.map((x) => x.brand))];
      brandSelect.innerHTML = `<option value="all">All Brands</option>` + brands.map((b) => `<option value="${b}">${b}</option>`).join('');
    }

    let visibleLimit = 8;

    function getFiltered() {
      const q = (searchInput?.value || '').trim().toLowerCase();
      const gender = genderSelect?.value || 'all';
      const cat = catSelect?.value || 'all';
      const brand = brandSelect?.value || 'all';
      const size = sizeSelect?.value || 'all';
      const cond = condSelect?.value || 'all';
      const colour = colourSelect?.value || 'all';
      const maxPrice = parseInt(priceRange?.value || '12000', 10);
      const sort = sortSelect?.value || 'recommended';

      const list = data.RESALE_CATALOGUE.filter((item) => {
        if (q && !item.name.toLowerCase().includes(q) && !item.brand.toLowerCase().includes(q)) return false;
        if (gender !== 'all' && item.gender !== gender) return false;
        if (cat !== 'all' && item.category !== cat) return false;
        if (brand !== 'all' && item.brand !== brand) return false;
        if (size !== 'all' && !item.sizes.includes(size)) return false;
        if (cond !== 'all' && item.condition !== cond) return false;
        if (colour !== 'all' && item.colour !== colour) return false;
        if (item.price > maxPrice) return false;
        return true;
      });

      list.sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price;
        if (sort === 'price-desc') return b.price - a.price;
        if (sort === 'newest') return new Date(b.dateAdded) - new Date(a.dateAdded);
        return b.popularity - a.popularity;
      });

      return list;
    }

    function renderCards() {
      const items = getFiltered();
      const wishlist = getWishlist();

      if (activePillsEl) {
        const pills = [];
        if (genderSelect?.value !== 'all') pills.push(genderSelect.value);
        if (catSelect?.value !== 'all') pills.push(catSelect.value);
        if (brandSelect?.value !== 'all') pills.push(brandSelect.value);
        if (condSelect?.value !== 'all') pills.push(condSelect.value);
        if (colourSelect?.value !== 'all') pills.push(colourSelect.value);
        activePillsEl.innerHTML = pills.map((p) => `<span class="rw-active-pill">${p}</span>`).join('');
      }

      if (countEl) {
        countEl.textContent = `${items.length} pre-loved ${items.length === 1 ? 'piece' : 'pieces'}`;
      }

      const slice = items.slice(0, visibleLimit);
      if (loadMoreBtn) {
        loadMoreBtn.style.display = items.length > visibleLimit ? 'inline-flex' : 'none';
      }

      if (slice.length === 0) {
        grid.innerHTML = `
          <div class="col-12 text-center py-5">
            <p class="rw-lead mx-auto mb-3">No pre-loved pieces matched your current filters.</p>
            <button type="button" class="rw-btn rw-btn--secondary" id="rwResaleEmptyReset">
              <span>Clear All Filters</span>
              <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-counterclockwise"></i></span>
            </button>
          </div>`;
        document.getElementById('rwResaleEmptyReset')?.addEventListener('click', clearAll);
        return;
      }

      grid.innerHTML = slice
        .map((item) => {
          const liked = wishlist.includes(item.productId);
          const condClass = global.ReWearCondClass ? global.ReWearCondClass(item.condition) : '';
          return `
            <div class="col-12 col-sm-6 col-lg-4 col-xl-3 rw-col-item">
              <article class="rw-col-card">
                <div class="rw-col-card__media">
                  <img src="${item.mainImage}" alt="${item.name}" class="rw-col-card__img-main" loading="lazy" />
                  <div class="rw-col-card__badges">
                    <span class="rw-cond-badge ${condClass}">${item.condition}</span>
                  </div>
                  <div class="rw-col-card__wish">
                    <button type="button" class="rw-mini-icon-btn rw-resale-wish ${liked ? 'is-liked' : ''}" data-id="${item.productId}" aria-label="Wishlist ${item.name}">
                      <i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i>
                    </button>
                  </div>
                </div>
                <div class="rw-col-card__body">
                  <span class="rw-col-card__meta">${item.brand} • ${item.categoryLabel}</span>
                  <h3 class="rw-col-card__title">${item.name}</h3>
                  <p class="rw-col-card__sizes">Size: ${item.sizes.join(', ')} • ${item.colour}</p>

                  <div class="rw-col-card__prices">
                    <div>
                      <span class="rw-price-box__label">Buy Pre-Loved</span>
                      <span class="rw-price-box__value">₹${item.price.toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span class="rw-price-box__label">Orig. Retail</span>
                      <span class="rw-rent-retail-strike">${item.originalPrice ? `₹${item.originalPrice.toLocaleString('en-IN')}` : '—'}</span>
                    </div>
                  </div>

                  <div class="d-flex flex-column gap-2">
                    <div class="d-flex gap-2">
                      <button type="button" class="rw-btn rw-btn--primary flex-grow-1 justify-content-center rw-resale-add-btn" data-id="${item.productId}" style="padding: 0.45rem 0.75rem; font-size: 0.8rem;">
                        <span>Add to Cart</span>
                      </button>
                      <button type="button" class="rw-btn rw-btn--outline flex-grow-1 justify-content-center rw-resale-book-btn" data-id="${item.productId}" style="padding: 0.45rem 0.75rem; font-size: 0.8rem;">
                        <span>Book Now</span>
                      </button>
                    </div>
                    <button type="button" class="rw-btn rw-btn--secondary w-100 rw-resale-quick-btn" data-id="${item.productId}">
                      <span>Quick View</span>
                      <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-eye"></i></span>
                    </button>
                  </div>
                </div>
              </article>
            </div>`;
        })
        .join('');

      grid.querySelectorAll('.rw-resale-wish').forEach((btn) => {
        btn.addEventListener('click', () => {
          const liked = toggleWishlist(btn.getAttribute('data-id'));
          btn.classList.toggle('is-liked', liked);
          btn.querySelector('i').className = `bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`;
        });
      });

      grid.querySelectorAll('.rw-resale-add-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = data.RESALE_CATALOGUE.find((x) => x.productId === btn.getAttribute('data-id'));
          if (!item || !global.ReWearCart) return;
          global.ReWearCart.addItem({
            productId: item.productId,
            productType: 'resale',
            name: item.name,
            image: item.mainImage,
            price: item.price,
            size: item.sizes[0],
            quantity: 1,
            availability: item.availability || 'Available',
            maxQuantity: 1
          });
        });
      });

      grid.querySelectorAll('.rw-resale-book-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = data.RESALE_CATALOGUE.find((x) => x.productId === btn.getAttribute('data-id'));
          if (!item || !global.ReWearCart) return;
          global.ReWearCart.openBookNow({
            productId: item.productId,
            productType: 'resale',
            name: item.name,
            image: item.mainImage,
            price: item.price,
            sizes: item.sizes,
            size: item.sizes[0],
            condition: item.condition,
            availability: item.availability || 'Available'
          });
        });
      });

      grid.querySelectorAll('.rw-resale-quick-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = data.RESALE_CATALOGUE.find((x) => x.productId === btn.getAttribute('data-id'));
          if (item) openResaleQuickModal(item);
        });
      });
    }

    function openResaleQuickModal(item) {
      const modalEl = document.getElementById('rwResaleQuickModal');
      if (!modalEl || typeof bootstrap === 'undefined') return;

      document.getElementById('rwResaleModalImg').src = item.mainImage;
      document.getElementById('rwResaleModalImg').alt = item.name;
      document.getElementById('rwResaleModalMeta').textContent = `${item.brand} • ${item.categoryLabel}`;
      document.getElementById('rwResaleModalTitle').textContent = item.name;
      document.getElementById('rwResaleModalCond').textContent = `${item.condition} — ${data.CONDITION_GRADES[item.condition] || ''}`;
      document.getElementById('rwResaleModalDesc').textContent = item.description;
      document.getElementById('rwResaleModalMaterial').textContent = `${item.material} • Size: ${item.sizes.join(', ')}`;
      document.getElementById('rwResaleModalWear').textContent = `Disclosed Wear: ${item.imperfections}`;
      document.getElementById('rwResaleModalCare').textContent = `Care: ${item.careInstructions}`;
      document.getElementById('rwResaleModalPrice').textContent = `₹${item.price.toLocaleString('en-IN')}`;
      document.getElementById('rwResaleModalOrig').textContent = item.originalPrice ? `₹${item.originalPrice.toLocaleString('en-IN')}` : '—';

      const thumbsEl = document.getElementById('rwResaleModalThumbs');
      thumbsEl.innerHTML = item.galleryImages
        .map(
          (src, i) => `
          <button type="button" class="btn p-0 border rounded-2 overflow-hidden ${i === 0 ? 'border-dark' : ''}" style="width: 54px; height: 68px;" data-src="${src}">
            <img src="${src}" alt="${item.name} angle ${i + 1}" class="w-100 h-100 object-fit-cover" />
          </button>`
        )
        .join('');

      thumbsEl.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => {
          document.getElementById('rwResaleModalImg').src = b.getAttribute('data-src');
        });
      });

      const addBtn = document.getElementById('rwResaleModalAddBtn');
      const newBtn = addBtn.cloneNode(true);
      addBtn.parentNode.replaceChild(newBtn, addBtn);
      newBtn.addEventListener('click', () => {
        if (global.ReWearCart) {
          global.ReWearCart.addItem({
            productId: item.productId,
            productType: 'resale',
            name: item.name,
            image: item.mainImage,
            price: item.price,
            size: item.sizes[0],
            quantity: 1,
            availability: item.availability || 'Available',
            maxQuantity: 1
          });
        }
      });

      const bookBtn = document.getElementById('rwResaleModalBookBtn');
      if (bookBtn) {
        const newBookBtn = bookBtn.cloneNode(true);
        bookBtn.parentNode.replaceChild(newBookBtn, bookBtn);
        newBookBtn.addEventListener('click', () => {
          bootstrap.Modal.getInstance(modalEl)?.hide();
          if (global.ReWearCart) {
            global.ReWearCart.openBookNow({
              productId: item.productId,
              productType: 'resale',
              name: item.name,
              image: item.mainImage,
              price: item.price,
              sizes: item.sizes,
              size: item.sizes[0],
              condition: item.condition,
              availability: item.availability || 'Available'
            });
          }
        });
      }

      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }

    function clearAll() {
      if (searchInput) searchInput.value = '';
      if (genderSelect) genderSelect.value = 'all';
      if (catSelect) catSelect.value = 'all';
      if (brandSelect) brandSelect.value = 'all';
      if (sizeSelect) sizeSelect.value = 'all';
      if (condSelect) condSelect.value = 'all';
      if (colourSelect) colourSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'recommended';
      if (priceRange) {
        priceRange.value = '12000';
        if (priceValEl) priceValEl.textContent = '₹12,000';
      }
      visibleLimit = 8;
      renderCards();
    }

    [searchInput, genderSelect, catSelect, brandSelect, sizeSelect, condSelect, colourSelect, sortSelect].forEach((el) => {
      el?.addEventListener('input', renderCards);
      el?.addEventListener('change', renderCards);
    });

    priceRange?.addEventListener('input', () => {
      if (priceValEl) priceValEl.textContent = `₹${parseInt(priceRange.value, 10).toLocaleString('en-IN')}`;
      renderCards();
    });

    clearBtn?.addEventListener('click', clearAll);
    loadMoreBtn?.addEventListener('click', () => {
      visibleLimit += 8;
      renderCards();
    });

    gridBtn?.addEventListener('click', () => {
      grid.classList.remove('is-list');
      gridBtn.classList.add('is-active');
      listBtn?.classList.remove('is-active');
    });

    listBtn?.addEventListener('click', () => {
      grid.classList.add('is-list');
      listBtn.classList.add('is-active');
      gridBtn?.classList.remove('is-active');
    });

    renderCards();
  }

  /* ------------------------------------------------------------------------
     SECTION 6 & 9: TIMELINE & FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function initTimelineAndFaq() {
    const line = document.getElementById('rwResaleStepsLine');
    if (line && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries, o) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              line.classList.add('is-animated');
              o.unobserve(e.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      obs.observe(line);
    } else if (line) {
      line.classList.add('is-animated');
    }

    const faqMount = document.getElementById('rwResaleFaqAccordion');
    const faqs = global.ReWearResaleData?.RESALE_FAQS;
    if (faqMount && faqs) {
      faqMount.innerHTML = faqs
        .map(
          (item, i) => `
          <div class="accordion-item rw-faq-item">
            <h3 class="accordion-header" id="rwResaleFaqHead${i}">
              <button
                class="accordion-button rw-faq-btn ${i !== 0 ? 'collapsed' : ''}"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#rwResaleFaqCol${i}"
                aria-expanded="${i === 0}"
                aria-controls="rwResaleFaqCol${i}"
              >
                ${item.q}
              </button>
            </h3>
            <div
              id="rwResaleFaqCol${i}"
              class="accordion-collapse collapse ${i === 0 ? 'show' : ''}"
              aria-labelledby="rwResaleFaqHead${i}"
              data-bs-parent="#rwResaleFaqAccordion"
            >
              <div class="accordion-body pt-0 pb-4 px-4" style="color: var(--rw-text-muted);">
                ${item.a}
              </div>
            </div>
          </div>`
        )
        .join('');
    }
  }

  function init() {
    renderBagDrawer();
    initStyleDiscovery();
    initResaleCatalogue();
    initTimelineAndFaq();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
