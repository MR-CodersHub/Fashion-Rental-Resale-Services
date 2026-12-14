/**
 * ReWear Dummy Order Processing Simulation
 * Simulates 3-stage order preparation (~3.4s), generates a unique demo order reference,
 * saves the completed demonstration order, and redirects to order-success.html.
 */
(function () {
  'use strict';

  var CHECKOUT_STATE_KEY = 'rewear-demo-checkout';
  var ORDER_SUCCESS_KEY = 'rewear-demo-order';
  var RING_CIRCUMFERENCE = 427.26;

  function generateDemoRef() {
    var year = new Date().getFullYear();
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var suffix = '';
    for (var i = 0; i < 5; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return 'RW-DEMO-' + year + '-' + suffix;
  }

  function setProgress(percent, activeStep) {
    var fill = document.getElementById('rwProcRingFill');
    if (fill) {
      var offset = RING_CIRCUMFERENCE * (1 - percent / 100);
      fill.style.strokeDashoffset = String(offset);
    }

    var steps = document.querySelectorAll('#rwProcSteps .rw-proc-step');
    steps.forEach(function (stepEl, idx) {
      var dot = stepEl.querySelector('.rw-proc-step__dot');
      if (idx < activeStep) {
        stepEl.classList.remove('is-active');
        stepEl.classList.add('is-done');
        if (dot) dot.innerHTML = '<i class="bi bi-check2"></i>';
      } else if (idx === activeStep) {
        stepEl.classList.add('is-active');
        stepEl.classList.remove('is-done');
      } else {
        stepEl.classList.remove('is-active', 'is-done');
      }
    });
  }

  function initOrderProcessing() {
    var card = document.getElementById('rwProcCard');
    var fallback = document.getElementById('rwProcFallback');

    var checkoutData = null;
    try {
      var raw = localStorage.getItem(CHECKOUT_STATE_KEY);
      checkoutData = raw ? JSON.parse(raw) : null;
    } catch (e) {
      checkoutData = null;
    }

    if (!checkoutData || !Array.isArray(checkoutData.items) || !checkoutData.items.length) {
      if (card) card.classList.add('d-none');
      if (fallback) fallback.classList.remove('d-none');
      return;
    }

    if (checkoutData.status === 'completed') {
      window.location.replace('order-success.html');
      return;
    }

    setProgress(28, 0);

    setTimeout(function () {
      setProgress(64, 1);
    }, 1100);

    setTimeout(function () {
      setProgress(100, 2);
    }, 2300);

    setTimeout(function () {
      var completedOrder = {
        orderRef: generateDemoRef(),
        completedAt: new Date().toISOString(),
        customer: checkoutData.customer,
        address: checkoutData.address,
        items: checkoutData.items,
        summary: checkoutData.summary,
        isDemo: true
      };

      try {
        localStorage.setItem(ORDER_SUCCESS_KEY, JSON.stringify(completedOrder));
        checkoutData.status = 'completed';
        localStorage.setItem(CHECKOUT_STATE_KEY, JSON.stringify(checkoutData));
      } catch (err) {
        /* ignore */
      }

      window.location.replace('order-success.html');
    }, 3400);
  }

  document.addEventListener('DOMContentLoaded', initOrderProcessing);
})();
