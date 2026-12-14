/**
 * ReWear Order Success Page Logic
 * Displays the completed demonstration order details and clears the active cart
 * only once the success stage is reached.
 */
(function () {
  'use strict';

  var ORDER_SUCCESS_KEY = 'rewear-demo-order';
  var CART_KEY = 'rewear-cart';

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

  function clearActiveCartSilently() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify([]));
    } catch (e) {
      /* ignore */
    }
    var badge = document.getElementById('rwCartBadge');
    if (badge) {
      badge.textContent = '';
      badge.classList.add('is-empty');
      badge.setAttribute('aria-hidden', 'true');
    }
  }

  function initOrderSuccess() {
    var wrap = document.getElementById('rwSuccessWrap');
    var fallback = document.getElementById('rwSuccessFallback');
    if (!wrap || !fallback) return;

    var order = null;
    try {
      var raw = localStorage.getItem(ORDER_SUCCESS_KEY);
      order = raw ? JSON.parse(raw) : null;
    } catch (e) {
      order = null;
    }

    if (!order || !order.orderRef || !Array.isArray(order.items) || !order.items.length) {
      wrap.classList.add('d-none');
      fallback.classList.remove('d-none');
      return;
    }

    /* Clear active cart only after reaching the completed Order Success stage */
    clearActiveCartSilently();

    document.getElementById('rwSuccessOrderRef').textContent = order.orderRef;
    document.getElementById('rwSuccessRefMeta').textContent = order.orderRef;

    var cust = order.customer || {};
    document.getElementById('rwSuccessCustomer').textContent =
      (cust.fullName || 'Guest') + (cust.email ? ' (' + cust.email + ')' : '');

    var addr = order.address || {};
    var addrParts = [addr.house, addr.street, addr.landmark, addr.city, addr.state, addr.pinCode].filter(Boolean);
    document.getElementById('rwSuccessAddress').textContent = addrParts.join(', ');

    var itemsMount = document.getElementById('rwSuccessItems');
    itemsMount.innerHTML = order.items.map(function (item) {
      var qty = Math.max(1, Number(item.quantity) || 1);
      var lineTotal = (Number(item.price) || 0) * qty;
      var typeLabel = item.productType === 'rental' ? 'Rental' : (item.productType === 'resale' ? 'Resale' : 'Collection');
      return (
        '<div class="rw-summary-item">' +
          '<img class="rw-summary-item__img" src="' + resolveImg(item.image) + '" alt="' + escapeHtml(item.name) + '" />' +
          '<div>' +
            '<span class="rw-cart-item__type rw-cart-item__type--' + escapeHtml(item.productType) + '">' + typeLabel + '</span>' +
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

    var summary = order.summary || {};
    var totalsMount = document.getElementById('rwSuccessTotals');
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
    if (summary.deliveryFee > 0) {
      totalsHtml += '<div class="rw-summary-row"><span>Delivery Fee</span><strong>' + formatMoney(summary.deliveryFee) + '</strong></div>';
    }
    if (summary.additionalCharges > 0) {
      totalsHtml += '<div class="rw-summary-row"><span>Additional Charges</span><strong>' + formatMoney(summary.additionalCharges) + '</strong></div>';
    }
    totalsHtml += '<div class="rw-summary-row rw-summary-row--grand"><span>Order Total</span><span>' + formatMoney(summary.grandTotal || 0) + '</span></div>';
    totalsMount.innerHTML = totalsHtml;
  }

  document.addEventListener('rewear:navbar-ready', clearActiveCartSilently);
  document.addEventListener('DOMContentLoaded', initOrderSuccess);
})();
