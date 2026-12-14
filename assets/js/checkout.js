/**
 * ReWear Checkout Page Logic
 * Validates customer & delivery details, renders grouped Rental/Resale/Collection summary,
 * and saves temporary demonstration state before navigating to order-processing.html.
 */
(function () {
  'use strict';

  var CHECKOUT_STATE_KEY = 'rewear-demo-checkout';

  /* Configurable checkout rules (do not invent fees unless configured > 0) */
  var CHECKOUT_CONFIG = {
    allowMixedCart: true,
    deliveryFee: 0,
    additionalCharges: 0
  };

  function formatMoney(val) {
    if (window.ReWearCart && typeof window.ReWearCart.formatMoney === 'function') {
      return window.ReWearCart.formatMoney(val);
    }
    return '\u20B9' + (Number(val) || 0).toLocaleString('en-IN');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveImg(src) {
    if (window.ReWearCart && typeof window.ReWearCart.resolveImagePath === 'function') {
      return window.ReWearCart.resolveImagePath(src);
    }
    return src || '';
  }

  function computeSummary(items) {
    var rentalSubtotal = 0;
    var resaleSubtotal = 0;
    var collectionSubtotal = 0;
    var totalQty = 0;

    items.forEach(function (item) {
      var qty = Math.max(1, Number(item.quantity) || 1);
      var line = (Number(item.price) || 0) * qty;
      totalQty += qty;
      if (item.productType === 'rental') rentalSubtotal += line;
      else if (item.productType === 'resale') resaleSubtotal += line;
      else collectionSubtotal += line;
    });

    var itemsSubtotal = rentalSubtotal + resaleSubtotal + collectionSubtotal;
    var deliveryFee = CHECKOUT_CONFIG.deliveryFee > 0 ? CHECKOUT_CONFIG.deliveryFee : 0;
    var additionalCharges = CHECKOUT_CONFIG.additionalCharges > 0 ? CHECKOUT_CONFIG.additionalCharges : 0;
    var grandTotal = itemsSubtotal + deliveryFee + additionalCharges;

    return {
      totalQty: totalQty,
      rentalSubtotal: rentalSubtotal,
      resaleSubtotal: resaleSubtotal,
      collectionSubtotal: collectionSubtotal,
      itemsSubtotal: itemsSubtotal,
      deliveryFee: deliveryFee,
      additionalCharges: additionalCharges,
      grandTotal: grandTotal
    };
  }

  function renderSummary(items) {
    var itemsMount = document.getElementById('rwSummaryItems');
    var totalsMount = document.getElementById('rwSummaryTotals');
    var countEl = document.getElementById('rwSummaryCount');
    if (!itemsMount || !totalsMount) return;

    var summary = computeSummary(items);
    if (countEl) {
      countEl.textContent = summary.totalQty + (summary.totalQty === 1 ? ' item' : ' items');
    }

    var groups = [
      { key: 'rental', label: 'Rental Pieces', list: items.filter(function (i) { return i.productType === 'rental'; }) },
      { key: 'resale', label: 'Pre-Loved Resale Pieces', list: items.filter(function (i) { return i.productType === 'resale'; }) },
      { key: 'collection', label: 'Collection Selections', list: items.filter(function (i) { return i.productType !== 'rental' && i.productType !== 'resale'; }) }
    ].filter(function (g) { return g.list.length > 0; });

    itemsMount.innerHTML = groups.map(function (group) {
      var rows = group.list.map(function (item) {
        var qty = Math.max(1, Number(item.quantity) || 1);
        var lineTotal = (Number(item.price) || 0) * qty;
        return (
          '<div class="rw-summary-item">' +
            '<img class="rw-summary-item__img" src="' + resolveImg(item.image) + '" alt="' + escapeHtml(item.name) + '" />' +
            '<div>' +
              '<h3 class="rw-summary-item__name">' + escapeHtml(item.name) + '</h3>' +
              '<div class="rw-summary-item__meta">' +
                '<span>Size: <strong>' + escapeHtml(item.size) + '</strong></span>' +
                (item.rentalDuration ? '<span>Duration: <strong>' + item.rentalDuration + ' Days</strong></span>' : '') +
                '<span>Qty: <strong>' + qty + '</strong></span>' +
              '</div>' +
            '</div>' +
            '<div class="rw-summary-item__price">' + formatMoney(lineTotal) + '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="rw-summary-group">' +
          '<span class="rw-summary-group__label">' + group.label + '</span>' +
          rows +
        '</div>'
      );
    }).join('');

    var totalsHtml = '';
    if (summary.rentalSubtotal > 0) {
      totalsHtml += '<div class="rw-summary-row"><span>Rental Subtotal</span><strong>' + formatMoney(summary.rentalSubtotal) + '</strong></div>';
    }
    if (summary.resaleSubtotal > 0) {
      totalsHtml += '<div class="rw-summary-row"><span>Resale Subtotal</span><strong>' + formatMoney(summary.resaleSubtotal) + '</strong></div>';
    }
    if (summary.collectionSubtotal > 0) {
      totalsHtml += '<div class="rw-summary-row"><span>Collection Subtotal</span><strong>' + formatMoney(summary.collectionSubtotal) + '</strong></div>';
    }
    totalsHtml += '<div class="rw-summary-row"><span>Items Subtotal</span><strong>' + formatMoney(summary.itemsSubtotal) + '</strong></div>';
    if (summary.deliveryFee > 0) {
      totalsHtml += '<div class="rw-summary-row"><span>Delivery Fee</span><strong>' + formatMoney(summary.deliveryFee) + '</strong></div>';
    }
    if (summary.additionalCharges > 0) {
      totalsHtml += '<div class="rw-summary-row"><span>Additional Charges</span><strong>' + formatMoney(summary.additionalCharges) + '</strong></div>';
    }
    totalsHtml += '<div class="rw-summary-row rw-summary-row--grand"><span>Total</span><span>' + formatMoney(summary.grandTotal) + '</span></div>';

    totalsMount.innerHTML = totalsHtml;
    return summary;
  }

  function validateField(input) {
    if (!input) return true;
    var val = input.value.trim();
    var valid = true;

    if (input.id === 'rwCustName') {
      valid = val.length >= 2;
    } else if (input.id === 'rwCustEmail') {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
    } else if (input.id === 'rwCustPhone') {
      var digits = val.replace(/\D/g, '');
      valid = digits.length >= 10 && digits.length <= 15;
    } else if (input.id === 'rwAddrPin') {
      valid = /^[A-Za-z0-9\s-]{4,10}$/.test(val);
    } else if (input.hasAttribute('required')) {
      valid = val.length >= 2;
    }

    input.classList.toggle('is-invalid', !valid);
    return valid;
  }

  function prefillSavedDetails() {
    try {
      var raw = localStorage.getItem(CHECKOUT_STATE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (!saved || !saved.customer || !saved.address) return;
      var map = {
        rwCustName: saved.customer.fullName,
        rwCustEmail: saved.customer.email,
        rwCustPhone: saved.customer.phone,
        rwAddrHouse: saved.address.house,
        rwAddrStreet: saved.address.street,
        rwAddrCity: saved.address.city,
        rwAddrState: saved.address.state,
        rwAddrPin: saved.address.pinCode,
        rwAddrLandmark: saved.address.landmark
      };
      Object.keys(map).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && map[id] && !el.value) el.value = map[id];
      });
    } catch (e) {
      /* ignore */
    }
  }

  function initCheckout() {
    var emptyEl = document.getElementById('rwCheckoutEmpty');
    var contentEl = document.getElementById('rwCheckoutContent');
    var form = document.getElementById('rwCheckoutForm');
    if (!emptyEl || !contentEl || !form) return;

    var items = window.ReWearCart ? window.ReWearCart.getItems() : [];
    if (!items.length) {
      emptyEl.classList.remove('d-none');
      contentEl.classList.add('d-none');
      return;
    }

    if (!CHECKOUT_CONFIG.allowMixedCart) {
      var types = Array.from(new Set(items.map(function (i) { return i.productType; })));
      if (types.length > 1 && window.ReWearCart) {
        window.ReWearCart.showToast('Please check out rental and resale items separately.', 'warn');
      }
    }

    emptyEl.classList.add('d-none');
    contentEl.classList.remove('d-none');
    renderSummary(items);
    prefillSavedDetails();

    var fields = Array.from(form.querySelectorAll('.rw-form-control'));
    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) validateField(field);
      });
    });

    document.getElementById('rwBackToCartBtn')?.addEventListener('click', function () {
      if (window.ReWearCart) window.ReWearCart.openDrawer();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var currentItems = window.ReWearCart ? window.ReWearCart.getItems() : [];
      if (!currentItems.length) {
        emptyEl.classList.remove('d-none');
        contentEl.classList.add('d-none');
        return;
      }

      var allValid = true;
      var firstInvalid = null;
      fields.forEach(function (field) {
        if (!validateField(field)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      var alertBox = document.getElementById('rwCheckoutFormAlert');
      if (!allValid) {
        if (alertBox) alertBox.classList.remove('d-none');
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      if (alertBox) alertBox.classList.add('d-none');

      var summary = computeSummary(currentItems);
      var payload = {
        status: 'processing',
        createdAt: new Date().toISOString(),
        customer: {
          fullName: document.getElementById('rwCustName').value.trim(),
          email: document.getElementById('rwCustEmail').value.trim(),
          phone: document.getElementById('rwCustPhone').value.trim()
        },
        address: {
          house: document.getElementById('rwAddrHouse').value.trim(),
          street: document.getElementById('rwAddrStreet').value.trim(),
          city: document.getElementById('rwAddrCity').value.trim(),
          state: document.getElementById('rwAddrState').value.trim(),
          pinCode: document.getElementById('rwAddrPin').value.trim(),
          landmark: document.getElementById('rwAddrLandmark').value.trim()
        },
        items: currentItems,
        summary: summary
      };

      try {
        localStorage.setItem(CHECKOUT_STATE_KEY, JSON.stringify(payload));
      } catch (err) {
        /* ignore */
      }

      window.location.href = 'order-processing.html';
    });
  }

  document.addEventListener('DOMContentLoaded', initCheckout);
})();
