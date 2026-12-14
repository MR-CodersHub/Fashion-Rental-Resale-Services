/* ==========================================================================
   ReWear – Rental Marketplace Controller
   Occasions, Catalogue Filters, Duration Calculator, Selection Drawer, FAQs
   ========================================================================== */

(function (global) {
  const SELECTION_KEY = 'rewear-rental-selection';
  const WISHLIST_KEY = 'rewear-wishlist';

  function getSelection() {
    try {
      return JSON.parse(localStorage.getItem(SELECTION_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveSelection(list) {
    localStorage.setItem(SELECTION_KEY, JSON.stringify(list));
    renderSelectionDrawer();
  }

  function addItem(entry) {
    if (global.ReWearCart) {
      global.ReWearCart.addItem({
        productId: entry.id,
        productType: 'rental',
        name: entry.name,
        image: entry.image,
        price: entry.price,
        size: entry.size,
        quantity: 1,
        rentalDuration: entry.days,
        availability: entry.availability || 'Available'
      });
    }
  }

  function removeItem(idx) {
    if (global.ReWearCart) {
      global.ReWearCart.removeItem(idx);
    }
  }

  function renderSelectionDrawer() {
    /* Handled by shared navbar ReWearCart */
  }

  global.ReWearRentalSelection = { addItem, removeItem, getSelection };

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
     SECTION 2: OCCASION DISCOVERY
     ------------------------------------------------------------------------ */
  function initOccasions() {
    const data = global.ReWearRentData;
    if (!data?.RENTAL_OCCASIONS) return;

    const tabsMount = document.getElementById('rwOccasionTabs');
    const imgEl = document.getElementById('rwOccasionImg');
    const titleEl = document.getElementById('rwOccasionTitle');
    const descEl = document.getElementById('rwOccasionDesc');
    const ctaBtn = document.getElementById('rwOccasionFilterBtn');
    if (!tabsMount || !imgEl || !titleEl || !descEl) return;

    let activeOcc = data.RENTAL_OCCASIONS[0].id;

    function render() {
      tabsMount.innerHTML = data.RENTAL_OCCASIONS.map(
        (occ) => `
        <button type="button" class="rw-occasion-tab ${occ.id === activeOcc ? 'is-active' : ''}" data-occ="${occ.id}">
          ${occ.label}
        </button>`
      ).join('');

      const current = data.RENTAL_OCCASIONS.find((o) => o.id === activeOcc);
      if (current) {
        imgEl.src = current.image;
        imgEl.alt = current.alt;
        titleEl.textContent = current.label;
        descEl.textContent = current.description;
      }

      tabsMount.querySelectorAll('.rw-occasion-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeOcc = btn.getAttribute('data-occ');
          render();
          // Sync occasion filter in Section 4 automatically
          const occSelect = document.getElementById('rwRentOccasion');
          if (occSelect) {
            occSelect.value = activeOcc;
            occSelect.dispatchEvent(new Event('change'));
          }
        });
      });
    }

    ctaBtn?.addEventListener('click', () => {
      const occSelect = document.getElementById('rwRentOccasion');
      if (occSelect) {
        occSelect.value = activeOcc;
        occSelect.dispatchEvent(new Event('change'));
      }
      document.getElementById('rental-collection')?.scrollIntoView({ behavior: 'smooth' });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     SECTION 4: EXPLORE THE RENTAL COLLECTION
     ------------------------------------------------------------------------ */
  function initRentalCatalogue() {
    const data = global.ReWearRentData;
    if (!data?.RENTAL_CATALOGUE) return;

    const grid = document.getElementById('rwRentGrid');
    const countEl = document.getElementById('rwRentCount');
    const activePillsEl = document.getElementById('rwRentActivePills');
    const loadMoreBtn = document.getElementById('rwRentLoadMore');
    const searchInput = document.getElementById('rwRentSearch');
    const genderSelect = document.getElementById('rwRentGender');
    const catSelect = document.getElementById('rwRentCategory');
    const occSelect = document.getElementById('rwRentOccasion');
    const sizeSelect = document.getElementById('rwRentSize');
    const durSelect = document.getElementById('rwRentDuration');
    const priceRange = document.getElementById('rwRentPriceRange');
    const priceValEl = document.getElementById('rwRentPriceVal');
    const sortSelect = document.getElementById('rwRentSort');
    const clearBtn = document.getElementById('rwRentClear');
    const gridBtn = document.getElementById('rwRentGridBtn');
    const listBtn = document.getElementById('rwRentListBtn');
    if (!grid) return;

    let visibleLimit = 8;

    function getFiltered() {
      const q = (searchInput?.value || '').trim().toLowerCase();
      const gender = genderSelect?.value || 'all';
      const cat = catSelect?.value || 'all';
      const occ = occSelect?.value || 'all';
      const size = sizeSelect?.value || 'all';
      const dur = parseInt(durSelect?.value || '0', 10);
      const maxPrice = parseInt(priceRange?.value || '3000', 10);
      const sort = sortSelect?.value || 'recommended';

      const list = data.RENTAL_CATALOGUE.filter((item) => {
        if (q && !item.name.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) return false;
        if (gender !== 'all' && item.gender !== gender) return false;
        if (cat !== 'all' && item.category !== cat) return false;
        if (occ !== 'all' && item.occasion !== occ) return false;
        if (size !== 'all' && !item.sizes.includes(size)) return false;
        if (dur > 0 && !item.durations.includes(dur)) return false;
        if (item.basePrice3Days > maxPrice) return false;
        return true;
      });

      list.sort((a, b) => {
        if (sort === 'price-asc') return a.basePrice3Days - b.basePrice3Days;
        if (sort === 'price-desc') return b.basePrice3Days - a.basePrice3Days;
        if (sort === 'newest') return new Date(b.dateAdded) - new Date(a.dateAdded);
        return b.popularity - a.popularity;
      });

      return list;
    }

    function renderActivePills() {
      if (!activePillsEl) return;
      const pills = [];
      if (genderSelect?.value !== 'all') pills.push(genderSelect.value);
      if (catSelect?.value !== 'all') pills.push(catSelect.value);
      if (occSelect?.value !== 'all') pills.push(`Occasion: ${occSelect.value}`);
      if (sizeSelect?.value !== 'all') pills.push(`Size: ${sizeSelect.value}`);
      if (durSelect?.value !== '0') pills.push(`${durSelect.value} Days`);

      activePillsEl.innerHTML = pills.map((p) => `<span class="rw-active-pill">${p}</span>`).join('');
    }

    function renderCards() {
      const items = getFiltered();
      const wishlist = getWishlist();
      renderActivePills();

      if (countEl) {
        countEl.textContent = `${items.length} rental ${items.length === 1 ? 'piece' : 'pieces'} found`;
      }

      const slice = items.slice(0, visibleLimit);
      if (loadMoreBtn) {
        loadMoreBtn.style.display = items.length > visibleLimit ? 'inline-flex' : 'none';
      }

      if (slice.length === 0) {
        grid.innerHTML = `
          <div class="col-12 text-center py-5">
            <p class="rw-lead mx-auto mb-3">No rental pieces matched your current filters.</p>
            <button type="button" class="rw-btn rw-btn--secondary" id="rwRentEmptyReset">
              <span>Clear All Filters</span>
              <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-counterclockwise"></i></span>
            </button>
          </div>`;
        document.getElementById('rwRentEmptyReset')?.addEventListener('click', clearAll);
        return;
      }

      grid.innerHTML = slice
        .map((item) => {
          const liked = wishlist.includes(item.id);
          return `
            <div class="col-12 col-sm-6 col-lg-4 col-xl-3 rw-col-item">
              <article class="rw-col-card">
                <div class="rw-col-card__media">
                  <img src="${item.image}" alt="${item.alt}" class="rw-col-card__img-main" loading="lazy" />
                  <div class="rw-col-card__badges">
                    <span class="rw-badge-pill rw-badge-pill--rent">${item.available ? 'Available' : 'Reserved'}</span>
                  </div>
                  <div class="rw-col-card__wish">
                    <button type="button" class="rw-mini-icon-btn rw-rent-wish ${liked ? 'is-liked' : ''}" data-id="${item.id}" aria-label="Wishlist ${item.name}">
                      <i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i>
                    </button>
                  </div>
                </div>
                <div class="rw-col-card__body">
                  <span class="rw-col-card__meta">${item.category} • ${item.gender}</span>
                  <h3 class="rw-col-card__title">${item.name}</h3>
                  <p class="rw-col-card__sizes mb-1">Sizes: ${item.sizes.join(', ')}</p>
                  <p class="small mb-3" style="color: var(--rw-text-muted);">Durations: ${item.durations.join(' / ')} Days</p>

                  <div class="rw-col-card__prices">
                    <div>
                      <span class="rw-price-box__label">Rent From (3d)</span>
                      <span class="rw-price-box__value">₹${item.basePrice3Days.toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span class="rw-price-box__label">Retail Ref.</span>
                      <span class="rw-rent-retail-strike">₹${item.retailPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <div class="row g-2 mb-2">
                    <div class="col-6">
                      <select class="form-select form-select-sm rw-rent-card-size" data-id="${item.id}" aria-label="Select size for ${item.name}" style="background: var(--rw-bg-elevated); color: var(--rw-text-heading); border-color: var(--rw-border-subtle); font-size: 0.78rem;">
                        <option value="">Size</option>
                        ${item.sizes.map((s) => `<option value="${s}">${s}</option>`).join('')}
                      </select>
                    </div>
                    <div class="col-6">
                      <select class="form-select form-select-sm rw-rent-card-dur" data-id="${item.id}" aria-label="Select duration for ${item.name}" style="background: var(--rw-bg-elevated); color: var(--rw-text-heading); border-color: var(--rw-border-subtle); font-size: 0.78rem;">
                        <option value="">Days</option>
                        ${item.durations.map((d) => `<option value="${d}">${d} Days</option>`).join('')}
                      </select>
                    </div>
                  </div>

                  <div class="d-flex flex-column gap-2">
                    <div class="d-flex gap-2">
                      <button type="button" class="rw-btn rw-btn--primary flex-grow-1 justify-content-center rw-rent-add-btn" data-id="${item.id}" style="padding: 0.45rem 0.75rem; font-size: 0.8rem;">
                        <span>Add to Cart</span>
                      </button>
                      <button type="button" class="rw-btn rw-btn--outline flex-grow-1 justify-content-center rw-rent-book-btn" data-id="${item.id}" style="padding: 0.45rem 0.75rem; font-size: 0.8rem;">
                        <span>Book Now</span>
                      </button>
                    </div>
                    <button type="button" class="rw-btn rw-btn--secondary w-100 rw-rent-quick-btn" data-id="${item.id}">
                      <span>Quick View</span>
                      <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-eye"></i></span>
                    </button>
                  </div>
                </div>
              </article>
            </div>`;
        })
        .join('');

      grid.querySelectorAll('.rw-rent-wish').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nowLiked = toggleWishlist(btn.getAttribute('data-id'));
          btn.classList.toggle('is-liked', nowLiked);
          btn.querySelector('i').className = `bi ${nowLiked ? 'bi-heart-fill' : 'bi-heart'}`;
        });
      });

      grid.querySelectorAll('.rw-rent-add-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const item = data.RENTAL_CATALOGUE.find((x) => x.id === id);
          if (!item || !global.ReWearCart) return;
          const card = btn.closest('.rw-col-card');
          const size = card?.querySelector('.rw-rent-card-size')?.value || '';
          const daysVal = card?.querySelector('.rw-rent-card-dur')?.value || '';
          const days = daysVal ? parseInt(daysVal, 10) : null;
          const price = days ? global.ReWearCalcRentalPrice(item.basePrice3Days, days) : item.basePrice3Days;
          global.ReWearCart.addItem({
            productId: item.id,
            productType: 'rental',
            name: item.name,
            image: item.image,
            price,
            size,
            quantity: 1,
            rentalDuration: days,
            availability: item.available ? 'Available' : 'Unavailable'
          });
        });
      });

      grid.querySelectorAll('.rw-rent-book-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const item = data.RENTAL_CATALOGUE.find((x) => x.id === id);
          if (!item) return;
          if (!item.available) {
            if (global.ReWearCart) {
              global.ReWearCart.showToast('This item is no longer available.', 'warn');
            }
            return;
          }
          const card = btn.closest('.rw-col-card');
          const size = card?.querySelector('.rw-rent-card-size')?.value || item.sizes[0];
          const daysVal = card?.querySelector('.rw-rent-card-dur')?.value || '';
          const days = daysVal ? parseInt(daysVal, 10) : item.durations[0];
          const price = global.ReWearCalcRentalPrice(item.basePrice3Days, days);

          let existingCustomer = { fullName: 'ReWear Rental Guest', email: '', phone: '' };
          let existingAddress = { house: 'Direct Rental Booking (Demo)', street: '', city: '', state: '', pinCode: '', landmark: '' };
          try {
            const prev = JSON.parse(localStorage.getItem('rewear-demo-checkout') || 'null');
            if (prev?.customer?.fullName) existingCustomer = prev.customer;
            if (prev?.address?.house) existingAddress = prev.address;
          } catch {
            /* ignore */
          }

          const checkoutPayload = {
            status: 'processing',
            createdAt: new Date().toISOString(),
            customer: existingCustomer,
            address: existingAddress,
            items: [
              {
                productId: item.id,
                productType: 'rental',
                name: item.name,
                image: item.image,
                price,
                size,
                quantity: 1,
                rentalDuration: days,
                availability: 'Available'
              }
            ],
            summary: {
              totalQty: 1,
              rentalSubtotal: price,
              resaleSubtotal: 0,
              collectionSubtotal: 0,
              itemsSubtotal: price,
              deliveryFee: 0,
              additionalCharges: 0,
              grandTotal: price
            }
          };

          try {
            localStorage.setItem('rewear-demo-checkout', JSON.stringify(checkoutPayload));
          } catch {
            /* ignore */
          }

          window.location.href = 'order-processing.html';
        });
      });

      grid.querySelectorAll('.rw-rent-quick-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = data.RENTAL_CATALOGUE.find((x) => x.id === btn.getAttribute('data-id'));
          if (item) openRentQuickModal(item);
        });
      });
    }

    function openRentQuickModal(item) {
      const modalEl = document.getElementById('rwRentQuickModal');
      if (!modalEl || typeof bootstrap === 'undefined') return;

      let chosenSize = item.sizes[0];
      let chosenDays = item.durations[0];

      document.getElementById('rwRentModalImg').src = item.image;
      document.getElementById('rwRentModalImg').alt = item.alt;
      document.getElementById('rwRentModalCat').textContent = `${item.category} • ${item.gender}`;
      document.getElementById('rwRentModalTitle').textContent = item.name;
      document.getElementById('rwRentModalNote').textContent = item.note;
      document.getElementById('rwRentModalRetail').textContent = `₹${item.retailPrice.toLocaleString('en-IN')}`;

      function syncModalControls() {
        const price = global.ReWearCalcRentalPrice(item.basePrice3Days, chosenDays);
        document.getElementById('rwRentModalPrice').textContent = `₹${price.toLocaleString('en-IN')} (${chosenDays} Days)`;

        const sizesWrap = document.getElementById('rwRentModalSizes');
        sizesWrap.innerHTML = item.sizes
          .map((s) => `<button type="button" class="rw-chip-btn ${s === chosenSize ? 'is-active' : ''}" data-s="${s}">${s}</button>`)
          .join('');
        sizesWrap.querySelectorAll('button').forEach((b) => {
          b.addEventListener('click', () => {
            chosenSize = b.getAttribute('data-s');
            syncModalControls();
          });
        });

        const dursWrap = document.getElementById('rwRentModalDurs');
        dursWrap.innerHTML = item.durations
          .map((d) => `<button type="button" class="rw-chip-btn ${d === chosenDays ? 'is-active' : ''}" data-d="${d}">${d} Days</button>`)
          .join('');
        dursWrap.querySelectorAll('button').forEach((b) => {
          b.addEventListener('click', () => {
            chosenDays = parseInt(b.getAttribute('data-d'), 10);
            syncModalControls();
          });
        });
      }

      syncModalControls();

      const addBtn = document.getElementById('rwRentModalAddBtn');
      const newAddBtn = addBtn.cloneNode(true);
      addBtn.parentNode.replaceChild(newAddBtn, addBtn);
      newAddBtn.addEventListener('click', () => {
        const price = global.ReWearCalcRentalPrice(item.basePrice3Days, chosenDays);
        if (global.ReWearCart) {
          global.ReWearCart.addItem({
            productId: item.id,
            productType: 'rental',
            name: item.name,
            image: item.image,
            price,
            size: chosenSize,
            quantity: 1,
            rentalDuration: chosenDays,
            availability: item.available ? 'Available' : 'Unavailable'
          });
        }
      });

      const bookBtn = document.getElementById('rwRentModalBookBtn');
      if (bookBtn) {
        const newBookBtn = bookBtn.cloneNode(true);
        bookBtn.parentNode.replaceChild(newBookBtn, bookBtn);
        newBookBtn.addEventListener('click', () => {
          const price = global.ReWearCalcRentalPrice(item.basePrice3Days, chosenDays);
          bootstrap.Modal.getInstance(modalEl)?.hide();
          if (global.ReWearCart) {
            global.ReWearCart.openBookNow({
              productId: item.id,
              productType: 'rental',
              name: item.name,
              image: item.image,
              price,
              basePrice3Days: item.basePrice3Days,
              sizes: item.sizes,
              size: chosenSize,
              durationOptions: item.durations,
              rentalDuration: chosenDays,
              availability: item.available ? 'Available' : 'Unavailable'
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
      if (occSelect) occSelect.value = 'all';
      if (sizeSelect) sizeSelect.value = 'all';
      if (durSelect) durSelect.value = '0';
      if (sortSelect) sortSelect.value = 'recommended';
      if (priceRange) {
        priceRange.value = '2500';
        if (priceValEl) priceValEl.textContent = '₹2,500';
      }
      visibleLimit = 8;
      renderCards();
    }

    [searchInput, genderSelect, catSelect, occSelect, sizeSelect, durSelect, sortSelect].forEach((el) => {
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
     SECTION 5: RENTAL DURATION TIMELINE CALCULATOR
     ------------------------------------------------------------------------ */
  function initDurationTimeline() {
    const data = global.ReWearRentData;
    if (!data?.RENTAL_DURATIONS || !data?.RENTAL_CATALOGUE) return;

    const timeline = document.getElementById('rwDurationTimeline');
    const indicator = document.getElementById('rwDurationIndicator');
    const garmentSelect = document.getElementById('rwDurGarmentSelect');
    const priceOut = document.getElementById('rwDurPriceOut');
    const summaryOut = document.getElementById('rwDurSummaryOut');
    const noteOut = document.getElementById('rwDurNoteOut');
    if (!timeline || !indicator || !garmentSelect || !priceOut) return;

    let activeIdx = 0;
    const sampleItems = data.RENTAL_CATALOGUE.slice(0, 5);

    garmentSelect.innerHTML = sampleItems
      .map((item, i) => `<option value="${i}">${item.name} (Base ₹${item.basePrice3Days})</option>`)
      .join('');

    function updateCalculator() {
      const dur = data.RENTAL_DURATIONS[activeIdx];
      const item = sampleItems[parseInt(garmentSelect.value || '0', 10)];
      const calcPrice = global.ReWearCalcRentalPrice(item.basePrice3Days, dur.days);
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';

      indicator.style.transform = `translateX(${isRtl ? -activeIdx * 100 : activeIdx * 100}%)`;

      timeline.querySelectorAll('.rw-duration-btn').forEach((btn, i) => {
        btn.classList.toggle('is-active', i === activeIdx);
      });

      priceOut.textContent = `₹${calcPrice.toLocaleString('en-IN')}`;
      if (summaryOut) summaryOut.textContent = `${item.name} • ${dur.label}`;
      if (noteOut) noteOut.textContent = dur.note;
    }

    timeline.querySelectorAll('.rw-duration-btn').forEach((btn, i) => {
      btn.addEventListener('click', () => {
        activeIdx = i;
        updateCalculator();
      });
    });

    garmentSelect.addEventListener('change', updateCalculator);
    document.getElementById('rwDirToggle')?.addEventListener('click', () => setTimeout(updateCalculator, 30));
    updateCalculator();
  }

  /* ------------------------------------------------------------------------
     SECTION 6 & 8: HOW RENTAL WORKS TIMELINE + FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function initStepsAndFaq() {
    const line = document.getElementById('rwRentStepsLine');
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

    const faqMount = document.getElementById('rwRentFaqAccordion');
    const faqs = global.ReWearRentData?.RENTAL_FAQS;
    if (faqMount && faqs) {
      faqMount.innerHTML = faqs
        .map(
          (item, i) => `
          <div class="accordion-item rw-faq-item">
            <h3 class="accordion-header" id="rwFaqHead${i}">
              <button
                class="accordion-button rw-faq-btn ${i !== 0 ? 'collapsed' : ''}"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#rwFaqCol${i}"
                aria-expanded="${i === 0}"
                aria-controls="rwFaqCol${i}"
              >
                ${item.q}
              </button>
            </h3>
            <div
              id="rwFaqCol${i}"
              class="accordion-collapse collapse ${i === 0 ? 'show' : ''}"
              aria-labelledby="rwFaqHead${i}"
              data-bs-parent="#rwRentFaqAccordion"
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
    renderSelectionDrawer();
    initOccasions();
    initRentalCatalogue();
    initDurationTimeline();
    initStepsAndFaq();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
