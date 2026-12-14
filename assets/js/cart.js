/**
 * ReWear Shared Shopping Cart, Toast Notifications & Book Now Flow
 * Persists across Home, About, Collection, Rental, and Resale pages.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'rewear-cart';
  var rootPath = './';

  function detectRoot() {
    var navHost = document.getElementById('rewear-navbar');
    if (navHost && navHost.getAttribute('data-root')) {
      return navHost.getAttribute('data-root');
    }
    return window.location.pathname.indexOf('/pages/') !== -1 ? '../' : './';
  }

  function resolveImagePath(img) {
    if (!img) return '';
    if (/^(https?:|data:|\/)/i.test(img)) return img;
    if (img.indexOf('../') === 0 || img.indexOf('./') === 0) return img;
    return rootPath + img;
  }

  function formatMoney(num) {
    var val = Number(num) || 0;
    return '\u20B9' + val.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  function readCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function isUnavailable(availability) {
    if (!availability) return false;
    var text = String(availability).toLowerCase();
    return text.indexOf('unavailable') !== -1 ||
      text.indexOf('sold out') !== -1 ||
      text.indexOf('out of stock') !== -1 ||
      text === 'booked';
  }

  function showToast(message, type) {
    var container = document.getElementById('rwToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'rwToastContainer';
      container.className = 'rw-toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }

    var toast = document.createElement('div');
    toast.className = 'rw-toast-item' + (type === 'warn' ? ' rw-toast-item--warn' : '');
    toast.setAttribute('role', 'status');

    var iconClass = type === 'warn' ? 'bi-exclamation-circle' : 'bi-check2';
    toast.innerHTML =
      '<span class="rw-toast-item__icon" aria-hidden="true"><i class="bi ' + iconClass + '"></i></span>' +
      '<span class="rw-toast-item__msg"></span>' +
      '<button type="button" class="rw-toast-item__close" aria-label="Dismiss notification"><i class="bi bi-x"></i></button>';

    toast.querySelector('.rw-toast-item__msg').textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(function () {
      toast.classList.add('is-visible');
    });

    var remove = function () {
      toast.classList.remove('is-visible');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 280);
    };

    toast.querySelector('.rw-toast-item__close').addEventListener('click', remove);
    setTimeout(remove, 3200);
  }

  function getTotalQuantity(items) {
    return items.reduce(function (sum, item) {
      return sum + Math.max(1, Number(item.quantity) || 1);
    }, 0);
  }

  function pulseBadge() {
    var badge = document.getElementById('rwCartBadge');
    if (!badge) return;
    badge.classList.remove('is-pop');
    void badge.offsetWidth;
    badge.classList.add('is-pop');
  }

  function updateBadge() {
    var badge = document.getElementById('rwCartBadge');
    if (!badge) return;
    var total = getTotalQuantity(readCart());
    if (total <= 0) {
      badge.textContent = '';
      badge.classList.add('is-empty');
      badge.setAttribute('aria-hidden', 'true');
    } else {
      badge.textContent = total > 9 ? '9+' : String(total);
      badge.classList.remove('is-empty');
      badge.removeAttribute('aria-hidden');
    }
  }

  function addItem(payload) {
    if (!payload || !payload.productId) return false;
    var productType = payload.productType || 'collection';

    if (isUnavailable(payload.availability)) {
      showToast('This item is no longer available.', 'warn');
      return false;
    }

    if (!payload.size) {
      showToast('Please select a size first.', 'warn');
      return false;
    }

    if (productType === 'rental' && !payload.rentalDuration) {
      showToast('Please select a rental duration.', 'warn');
      return false;
    }

    var items = readCart();
    var matchIndex = items.findIndex(function (it) {
      return (
        it.productId === payload.productId &&
        it.productType === productType &&
        String(it.size) === String(payload.size) &&
        String(it.rentalDuration || '') === String(payload.rentalDuration || '')
      );
    });

    if (matchIndex !== -1) {
      if (productType === 'resale' && (payload.maxQuantity === 1 || payload.maxQuantity === undefined)) {
        showToast('This pre-loved piece is a single available unit already in your cart.', 'warn');
        return false;
      }
      items[matchIndex].quantity = (Number(items[matchIndex].quantity) || 1) + (Number(payload.quantity) || 1);
      writeCart(items);
      renderDrawer();
      updateBadge();
      pulseBadge();
      showToast('Cart updated.');
      return true;
    }

    items.push({
      productId: String(payload.productId),
      productType: productType,
      name: payload.name || 'ReWear Garment',
      image: resolveImagePath(payload.image || ''),
      price: Number(payload.price) || 0,
      size: String(payload.size),
      quantity: productType === 'resale' ? 1 : Math.max(1, Number(payload.quantity) || 1),
      rentalDuration: productType === 'rental' ? Number(payload.rentalDuration) : null,
      availability: payload.availability || 'Available',
      maxQuantity: productType === 'resale' ? 1 : (payload.maxQuantity || 10)
    });

    writeCart(items);
    renderDrawer();
    updateBadge();
    pulseBadge();
    showToast('Added to your cart.');
    return true;
  }

  function removeItem(index) {
    var items = readCart();
    if (index < 0 || index >= items.length) return;
    items.splice(index, 1);
    writeCart(items);
    renderDrawer();
    updateBadge();
    showToast('Item removed from cart.');
  }

  function updateQuantity(index, delta) {
    var items = readCart();
    var item = items[index];
    if (!item) return;

    var next = (Number(item.quantity) || 1) + delta;
    if (next <= 0) {
      removeItem(index);
      return;
    }

    var maxQty = item.productType === 'resale' ? 1 : (item.maxQuantity || 10);
    if (next > maxQty) {
      showToast(
        item.productType === 'resale'
          ? 'Only 1 pre-loved unit is available for this listing.'
          : 'Maximum quantity reached.',
        'warn'
      );
      return;
    }

    item.quantity = next;
    writeCart(items);
    renderDrawer();
    updateBadge();
    showToast('Cart updated.');
  }

  function clearCart() {
    writeCart([]);
    renderDrawer();
    updateBadge();
    showToast('Cart updated.');
  }

  function ensureDrawerMarkup() {
    if (document.getElementById('rwCartDrawer')) return;
    var el = document.createElement('div');
    el.className = 'offcanvas offcanvas-end rw-cart-drawer';
    el.tabIndex = -1;
    el.id = 'rwCartDrawer';
    el.setAttribute('aria-labelledby', 'rwCartDrawerLabel');
    el.innerHTML =
      '<div class="offcanvas-header rw-cart-drawer__header">' +
        '<div>' +
          '<span class="rw-cart-drawer__eyebrow">REWEAR SELECTION</span>' +
          '<h2 class="rw-cart-drawer__title" id="rwCartDrawerLabel">Your Cart</h2>' +
        '</div>' +
        '<button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close cart"></button>' +
      '</div>' +
      '<div class="offcanvas-body rw-cart-drawer__body" id="rwCartBody"></div>' +
      '<div class="rw-cart-drawer__footer d-none" id="rwCartFooter">' +
        '<div class="rw-cart-summary-rows" id="rwCartSummaryRows"></div>' +
        '<div class="rw-cart-actions-stack">' +
          '<button type="button" class="rw-btn rw-btn--primary w-100 justify-content-between" id="rwCartCheckoutBtn">' +
            '<span>Proceed to Checkout</span>' +
            '<span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>' +
          '</button>' +
          '<div class="rw-cart-actions-row">' +
            '<button type="button" class="rw-btn rw-btn--outline w-100 justify-content-center" data-bs-dismiss="offcanvas">Continue Shopping</button>' +
            '<button type="button" class="rw-cart-clear-btn" id="rwCartClearBtn">Clear</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);

    document.getElementById('rwCartClearBtn').addEventListener('click', clearCart);
    document.getElementById('rwCartCheckoutBtn').addEventListener('click', function () {
      var items = readCart();
      if (!items.length) {
        showToast('Your cart is empty. Add an item before proceeding to checkout.', 'warn');
        return;
      }
      var blocked = items.some(function (it) { return isUnavailable(it.availability); });
      if (blocked) {
        showToast('An item in your cart is no longer available.', 'warn');
        return;
      }
      window.location.href = rootPath + 'pages/checkout.html';
    });
  }

  function renderDrawer() {
    ensureDrawerMarkup();
    var body = document.getElementById('rwCartBody');
    var footer = document.getElementById('rwCartFooter');
    var summaryRows = document.getElementById('rwCartSummaryRows');
    if (!body || !footer || !summaryRows) return;

    var items = readCart();
    if (!items.length) {
      footer.classList.add('d-none');
      body.innerHTML =
        '<div class="rw-cart-empty">' +
          '<div class="rw-cart-empty__icon" aria-hidden="true"><i class="bi bi-bag"></i></div>' +
          '<h3 class="rw-cart-empty__title">Your cart is waiting for something special.</h3>' +
          '<p class="rw-cart-empty__desc">Explore curated rentals and pre-loved pieces ready for their next chapter.</p>' +
          '<a href="' + rootPath + 'pages/collection.html" class="rw-btn rw-btn--primary">' +
            '<span>Explore Collection</span>' +
            '<span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>' +
          '</a>' +
        '</div>';
      return;
    }

    footer.classList.remove('d-none');
    var rentalSubtotal = 0;
    var resaleSubtotal = 0;
    var collectionSubtotal = 0;

    body.innerHTML = items.map(function (item, idx) {
      var qty = Math.max(1, Number(item.quantity) || 1);
      var lineTotal = (Number(item.price) || 0) * qty;
      if (item.productType === 'rental') rentalSubtotal += lineTotal;
      else if (item.productType === 'resale') resaleSubtotal += lineTotal;
      else collectionSubtotal += lineTotal;

      var typeLabel = item.productType === 'rental' ? 'Rental' : (item.productType === 'resale' ? 'Resale' : 'Collection');
      var isSingleUnit = item.productType === 'resale';

      return (
        '<div class="rw-cart-item" data-cart-index="' + idx + '">' +
          '<img class="rw-cart-item__img" src="' + resolveImagePath(item.image) + '" alt="' + escapeHtml(item.name) + '" />' +
          '<div>' +
            '<div class="rw-cart-item__top">' +
              '<div>' +
                '<span class="rw-cart-item__type rw-cart-item__type--' + escapeHtml(item.productType) + '">' + typeLabel + '</span>' +
                '<h3 class="rw-cart-item__name">' + escapeHtml(item.name) + '</h3>' +
              '</div>' +
              '<button type="button" class="rw-cart-item__remove" data-remove-idx="' + idx + '" aria-label="Remove ' + escapeHtml(item.name) + '">' +
                '<i class="bi bi-trash3"></i>' +
              '</button>' +
            '</div>' +
            '<div class="rw-cart-item__meta">' +
              '<span>Size: <strong>' + escapeHtml(item.size) + '</strong></span>' +
              (item.rentalDuration ? '<span>Duration: <strong>' + item.rentalDuration + ' Days</strong></span>' : '') +
              '<span>Unit: ' + formatMoney(item.price) + '</span>' +
            '</div>' +
            '<div class="rw-cart-item__bottom">' +
              '<div class="rw-cart-qty" aria-label="Quantity controls">' +
                '<button type="button" class="rw-cart-qty__btn" data-qty-idx="' + idx + '" data-delta="-1" aria-label="Decrease quantity"><i class="bi bi-dash"></i></button>' +
                '<span class="rw-cart-qty__val">' + qty + '</span>' +
                '<button type="button" class="rw-cart-qty__btn" data-qty-idx="' + idx + '" data-delta="1" aria-label="Increase quantity"' + (isSingleUnit ? ' disabled title="Single pre-loved unit"' : '') + '><i class="bi bi-plus"></i></button>' +
              '</div>' +
              '<div class="text-end">' +
                '<div class="rw-cart-item__price">' + formatMoney(lineTotal) + '</div>' +
                (isSingleUnit ? '<div class="rw-cart-item__unit-note">Single pre-loved piece</div>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    body.querySelectorAll('[data-remove-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeItem(Number(btn.getAttribute('data-remove-idx')));
      });
    });

    body.querySelectorAll('[data-qty-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateQuantity(Number(btn.getAttribute('data-qty-idx')), Number(btn.getAttribute('data-delta')));
      });
    });

    var rowsHtml = '';
    if (rentalSubtotal > 0) {
      rowsHtml += '<div class="rw-cart-summary-row"><span>Rental Subtotal</span><strong>' + formatMoney(rentalSubtotal) + '</strong></div>';
    }
    if (resaleSubtotal > 0) {
      rowsHtml += '<div class="rw-cart-summary-row"><span>Resale Subtotal</span><strong>' + formatMoney(resaleSubtotal) + '</strong></div>';
    }
    if (collectionSubtotal > 0) {
      rowsHtml += '<div class="rw-cart-summary-row"><span>Collection Subtotal</span><strong>' + formatMoney(collectionSubtotal) + '</strong></div>';
    }
    var grandTotal = rentalSubtotal + resaleSubtotal + collectionSubtotal;
    rowsHtml += '<div class="rw-cart-summary-row rw-cart-summary-row--total"><span>Estimated Subtotal</span><span>' + formatMoney(grandTotal) + '</span></div>';
    summaryRows.innerHTML = rowsHtml;
  }

  function openDrawer() {
    renderDrawer();
    var el = document.getElementById('rwCartDrawer');
    if (el && window.bootstrap && window.bootstrap.Offcanvas) {
      window.bootstrap.Offcanvas.getOrCreateInstance(el).show();
    }
  }

  /* ========================================================================
     BOOK NOW FLOW (Rental Booking Summary & Resale Purchase Summary)
     ======================================================================== */
  function ensureBookModal() {
    if (document.getElementById('rwBookNowModal')) return;
    var modal = document.createElement('div');
    modal.className = 'modal fade rw-book-modal';
    modal.id = 'rwBookNowModal';
    modal.tabIndex = -1;
    modal.setAttribute('aria-labelledby', 'rwBookNowTitle');
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML =
      '<div class="modal-dialog modal-dialog-centered modal-lg">' +
        '<div class="modal-content">' +
          '<div class="modal-header border-0 pb-0 pt-4 px-4">' +
            '<div>' +
              '<span class="rw-cart-drawer__eyebrow" id="rwBookNowEyebrow">REWEAR BOOKING</span>' +
              '<h2 class="rw-cart-drawer__title" id="rwBookNowTitle">Review Selection</h2>' +
            '</div>' +
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
          '</div>' +
          '<div class="modal-body p-4" id="rwBookNowBody"></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
  }

  function computeRentalPrice(item, days) {
    if (typeof window.ReWearCalcRentalPrice === 'function' && item.basePrice3Days) {
      return window.ReWearCalcRentalPrice(item.basePrice3Days, days);
    }
    if (item.durations && item.durations[days]) {
      return Number(item.durations[days]);
    }
    var base = Number(item.basePrice3Days || item.price) || 0;
    return Math.round(base * (Number(days) || 3) / 3);
  }

  function openBookNow(config) {
    if (!config || !config.productId) return;
    if (isUnavailable(config.availability)) {
      showToast('This item is no longer available.', 'warn');
      return;
    }

    ensureBookModal();
    var isRental = config.productType === 'rental';
    var eyebrow = document.getElementById('rwBookNowEyebrow');
    var title = document.getElementById('rwBookNowTitle');
    var body = document.getElementById('rwBookNowBody');

    eyebrow.textContent = isRental ? 'RENTAL BOOKING FLOW' : 'RESALE PURCHASE FLOW';
    title.textContent = isRental ? 'Rental Booking Summary' : 'Pre-Loved Order Summary';

    var sizes = Array.isArray(config.sizes) && config.sizes.length ? config.sizes : [config.size || 'One Size'];
    var selectedSize = config.size && sizes.indexOf(config.size) !== -1 ? config.size : sizes[0];
    var durationOptions = Array.isArray(config.durationOptions) && config.durationOptions.length
      ? config.durationOptions
      : [3, 5, 7, 10, 15];
    var selectedDuration = isRental ? (Number(config.rentalDuration) || durationOptions[0]) : null;
    var startDate = config.startDate || '';

    function currentPrice() {
      return isRental ? computeRentalPrice(config, selectedDuration) : (Number(config.price) || 0);
    }

    function renderModalBody() {
      var price = currentPrice();
      var sizeChips = sizes.map(function (sz) {
        return '<button type="button" class="rw-book-chip' + (sz === selectedSize ? ' is-active' : '') + '" data-book-size="' + escapeHtml(sz) + '">' + escapeHtml(sz) + '</button>';
      }).join('');

      var durationHtml = '';
      if (isRental) {
        var durChips = durationOptions.map(function (d) {
          return '<button type="button" class="rw-book-chip' + (Number(d) === Number(selectedDuration) ? ' is-active' : '') + '" data-book-dur="' + d + '">' + d + ' Days</button>';
        }).join('');
        durationHtml =
          '<div class="mt-3">' +
            '<label class="form-label small fw-semibold text-uppercase">Rental Duration</label>' +
            '<div class="rw-book-chip-group">' + durChips + '</div>' +
          '</div>' +
          '<div class="mt-3">' +
            '<label class="form-label small fw-semibold text-uppercase" for="rwBookStartDate">Preferred Start Date (Optional)</label>' +
            '<input type="date" id="rwBookStartDate" class="rw-book-date-input" value="' + escapeHtml(startDate) + '" />' +
          '</div>';
      }

      body.innerHTML =
        '<div class="row g-4 align-items-start">' +
          '<div class="col-md-5">' +
            '<img class="rw-book-modal__img" src="' + resolveImagePath(config.image) + '" alt="' + escapeHtml(config.name) + '" />' +
          '</div>' +
          '<div class="col-md-7">' +
            '<span class="rw-cart-item__type rw-cart-item__type--' + (isRental ? 'rental' : 'resale') + '">' +
              (isRental ? 'Rental Piece' : 'Pre-Loved Resale') +
            '</span>' +
            '<h3 class="mt-1 mb-1" style="font-family:var(--font-display);font-size:1.55rem;color:var(--rw-text-heading);">' + escapeHtml(config.name) + '</h3>' +
            (config.condition ? '<p class="small mb-2" style="color:var(--rw-text-muted);">Condition: <strong>' + escapeHtml(config.condition) + '</strong></p>' : '') +
            '<div class="mt-2">' +
              '<label class="form-label small fw-semibold text-uppercase">Select Size</label>' +
              '<div class="rw-book-chip-group">' + sizeChips + '</div>' +
            '</div>' +
            durationHtml +
            '<div class="rw-book-summary">' +
              '<div class="rw-book-summary__row"><span>Size</span><strong>' + escapeHtml(selectedSize) + '</strong></div>' +
              (isRental
                ? '<div class="rw-book-summary__row"><span>Duration</span><strong>' + selectedDuration + ' Days</strong></div>' +
                  (startDate ? '<div class="rw-book-summary__row"><span>Start Date</span><strong>' + escapeHtml(startDate) + '</strong></div>' : '')
                : '<div class="rw-book-summary__row"><span>Quantity</span><strong>1 (Single Pre-Loved Unit)</strong></div>') +
              '<div class="rw-book-summary__row rw-book-summary__row--total"><span>' + (isRental ? 'Rental Summary Total' : 'Order Summary Total') + '</span><span>' + formatMoney(price) + '</span></div>' +
            '</div>' +
            '<div class="d-flex flex-wrap gap-2 mt-3">' +
              '<button type="button" class="rw-btn rw-btn--primary" id="rwBookConfirmBtn">' +
                '<span>' + (isRental ? 'Add Booking to Cart' : 'Add to Cart & Review Order') + '</span>' +
                '<span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>' +
              '</button>' +
              '<button type="button" class="rw-btn rw-btn--outline" data-bs-dismiss="modal">Cancel</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      body.querySelectorAll('[data-book-size]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedSize = btn.getAttribute('data-book-size');
          renderModalBody();
        });
      });

      body.querySelectorAll('[data-book-dur]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedDuration = Number(btn.getAttribute('data-book-dur'));
          renderModalBody();
        });
      });

      var dateEl = document.getElementById('rwBookStartDate');
      if (dateEl) {
        dateEl.addEventListener('change', function () {
          startDate = dateEl.value;
          renderModalBody();
        });
      }

      document.getElementById('rwBookConfirmBtn').addEventListener('click', function () {
        var added = addItem({
          productId: config.productId,
          productType: isRental ? 'rental' : 'resale',
          name: config.name,
          image: config.image,
          price: currentPrice(),
          size: selectedSize,
          quantity: 1,
          rentalDuration: isRental ? selectedDuration : null,
          availability: config.availability || 'Available',
          maxQuantity: isRental ? 10 : 1
        });
        if (added) {
          var modalEl = document.getElementById('rwBookNowModal');
          if (modalEl && window.bootstrap && window.bootstrap.Modal) {
            window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
          }
          openDrawer();
        }
      });
    }

    renderModalBody();
    var modalEl = document.getElementById('rwBookNowModal');
    if (modalEl && window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function bindNavbarCart() {
    rootPath = detectRoot();
    updateBadge();
    var toggle = document.getElementById('rwCartToggle');
    if (toggle && !toggle.dataset.cartBound) {
      toggle.dataset.cartBound = '1';
      toggle.addEventListener('click', openDrawer);
    }
  }

  document.addEventListener('rewear:navbar-ready', bindNavbarCart);
  document.addEventListener('DOMContentLoaded', function () {
    rootPath = detectRoot();
    ensureDrawerMarkup();
    bindNavbarCart();
  });

  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) {
      updateBadge();
      renderDrawer();
    }
  });

  window.ReWearCart = {
    getItems: readCart,
    addItem: addItem,
    removeItem: removeItem,
    updateQuantity: updateQuantity,
    clearCart: clearCart,
    openDrawer: openDrawer,
    openBookNow: openBookNow,
    showToast: showToast,
    formatMoney: formatMoney,
    isUnavailable: isUnavailable,
    resolveImagePath: resolveImagePath,
    getTotalQuantity: function () { return getTotalQuantity(readCart()); }
  };
})();
