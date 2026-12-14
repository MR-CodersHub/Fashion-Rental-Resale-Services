/**
 * ReWear Admin Dashboard – Unified Page Controller
 * Handles Overview, Listings, Rentals, Resale Orders, Customers,
 * Inventory, Transactions, Reports (with CSV export), and Settings.
 */
(function (global) {
  'use strict';

  var PAGE_TITLES = {
    overview: 'Overview',
    listings: 'Clothing Listings',
    rentals: 'Rental Requests',
    resale: 'Resale Orders',
    customers: 'Customers',
    inventory: 'Inventory',
    transactions: 'Transactions',
    reports: 'Reports & Insights',
    settings: 'Settings'
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function money(v) {
    return global.ReWearAdminStore.formatMoney(v);
  }

  function statusClass(status) {
    var s = String(status || '').toLowerCase();
    if (['active', 'approved', 'available', 'completed', 'returned', 'confirmed'].indexOf(s) !== -1) return 'rw-status-pill--ok';
    if (['pending', 'processing', 'low stock', 'reserved', 'new', 'ready for dispatch', 'return pending'].indexOf(s) !== -1) return 'rw-status-pill--warn';
    if (['rejected', 'cancelled', 'suspended', 'unavailable', 'failed'].indexOf(s) !== -1) return 'rw-status-pill--danger';
    return 'rw-status-pill--muted';
  }

  function animateCounters() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('[data-count-to]').forEach(function (el) {
      var target = Number(el.getAttribute('data-count-to')) || 0;
      var isMoney = el.getAttribute('data-count-money') === '1';
      if (reduced || target === 0) {
        el.textContent = isMoney ? money(target) : String(target);
        return;
      }
      var start = 0;
      var steps = 20;
      var cur = 0;
      var timer = setInterval(function () {
        cur++;
        var val = Math.round(start + (target - start) * (cur / steps));
        el.textContent = isMoney ? money(val) : String(val);
        if (cur >= steps) clearInterval(timer);
      }, 18);
    });
  }

  /* ========================================================================
     1. OVERVIEW PAGE
     ======================================================================== */
  function initOverview(store) {
    var dateEl = document.getElementById('rwAdminToday');
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString('en-IN', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      });
    }

    var totalInv = store.inventory.reduce(function (s, i) { return s + (Number(i.totalQty) || 0); }, 0);
    var txnTotal = store.transactions.reduce(function (s, t) { return s + (Number(t.amount) || 0); }, 0);
    var activeRentals = store.rentals.filter(function (r) {
      return ['Pending', 'Approved', 'Active'].indexOf(r.status) !== -1;
    }).length;

    var cards = [
      { icon: 'bi-tags', label: 'Total Clothing Listings', val: store.listings.length, sub: 'Sample Catalogue' },
      { icon: 'bi-calendar2-check', label: 'Active Rental Requests', val: activeRentals, sub: 'Sample Queue' },
      { icon: 'bi-bag-check', label: 'Resale Orders', val: store.resaleOrders.length, sub: 'Sample Orders' },
      { icon: 'bi-people', label: 'Registered Customers', val: store.customers.length, sub: 'Sample Profiles' },
      { icon: 'bi-box-seam', label: 'Total Inventory Items', val: totalInv, sub: 'Across ' + store.inventory.length + ' SKUs' },
      { icon: 'bi-currency-rupee', label: 'Transaction Value', val: txnTotal, money: true, sub: 'Sample Demo Total' }
    ];

    var grid = document.getElementById('rwOverviewStats');
    if (grid) {
      grid.innerHTML = cards.map(function (c) {
        return (
          '<div class="col-6 col-md-4 col-xl-2">' +
            '<div class="rw-stat-card">' +
              '<span class="rw-stat-card__icon" aria-hidden="true"><i class="bi ' + c.icon + '"></i></span>' +
              '<div class="rw-stat-card__val" data-count-to="' + c.val + '"' + (c.money ? ' data-count-money="1"' : '') + '>0</div>' +
              '<div class="rw-stat-card__label">' + c.label + '</div>' +
              '<div class="rw-stat-card__sub">' + c.sub + '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
      animateCounters();
    }

    global.ReWearAdminCharts.renderActivityBars('rwOverviewActivityChart', store.monthlySeries);

    var catCounts = {};
    store.listings.forEach(function (l) {
      catCounts[l.category] = (catCounts[l.category] || 0) + 1;
    });
    var palette = ['#3D4939', '#71866A', '#B8CBA5', '#DCCDB8', '#403C35'];
    var distItems = Object.keys(catCounts).map(function (k, idx) {
      return { label: k, value: catCounts[k], color: palette[idx % palette.length] };
    });
    global.ReWearAdminCharts.renderDistributionDonut('rwOverviewDistChart', distItems);

    var actMount = document.getElementById('rwOverviewActivityList');
    if (actMount) {
      actMount.innerHTML = store.activityLog.map(function (a) {
        return (
          '<li class="rw-timeline-item">' +
            '<span class="rw-timeline-dot" aria-hidden="true"></span>' +
            '<div>' +
              '<div class="fw-medium">' + esc(a.text) + '</div>' +
              '<div class="small" style="color:var(--rw-text-muted);">' + esc(a.time) + '</div>' +
            '</div>' +
          '</li>'
        );
      }).join('');
    }

    var txnMount = document.getElementById('rwOverviewTxnBody');
    if (txnMount) {
      txnMount.innerHTML = store.transactions.slice(0, 5).map(function (t) {
        return (
          '<tr>' +
            '<td><strong>' + esc(t.id) + '</strong></td>' +
            '<td>' + esc(t.customer) + '</td>' +
            '<td>' + esc(t.type) + '</td>' +
            '<td>' + esc(t.date) + '</td>' +
            '<td><strong>' + money(t.amount) + '</strong></td>' +
            '<td><span class="rw-status-pill ' + statusClass(t.status) + '">' + esc(t.status) + '</span></td>' +
          '</tr>'
        );
      }).join('');
    }
  }

  /* ========================================================================
     2. CLOTHING LISTINGS MANAGEMENT
     ======================================================================== */
  function initListings(store) {
    var tbody = document.getElementById('rwListingsBody');
    var searchEl = document.getElementById('rwListSearch');
    var catEl = document.getElementById('rwListCat');
    var typeEl = document.getElementById('rwListType');
    var availEl = document.getElementById('rwListAvail');
    var statusEl = document.getElementById('rwListStatus');
    if (!tbody) return;

    store.settings.categories.forEach(function (c) {
      var o = document.createElement('option');
      o.value = c;
      o.textContent = c;
      catEl?.appendChild(o);
    });

    function render() {
      var q = (searchEl?.value || '').trim().toLowerCase();
      var cat = catEl?.value || 'all';
      var type = typeEl?.value || 'all';
      var avail = availEl?.value || 'all';
      var st = statusEl?.value || 'all';

      var filtered = store.listings.filter(function (l) {
        if (q && l.name.toLowerCase().indexOf(q) === -1 && l.id.toLowerCase().indexOf(q) === -1) return false;
        if (cat !== 'all' && l.category !== cat) return false;
        if (type !== 'all' && l.listingType !== type) return false;
        if (avail !== 'all' && l.availability !== avail) return false;
        if (st !== 'all' && l.status !== st) return false;
        return true;
      });

      tbody.innerHTML = filtered.length ? filtered.map(function (l) {
        var priceText = l.listingType === 'Rental'
          ? money(l.rentalPrice) + ' / ' + l.rentalDuration + 'd'
          : (l.listingType === 'Resale'
            ? money(l.resalePrice)
            : money(l.rentalPrice) + ' / ' + money(l.resalePrice));
        return (
          '<tr>' +
            '<td><div class="d-flex align-items-center gap-2">' +
              '<img class="rw-admin-thumb" src="' + esc(l.image) + '" alt="' + esc(l.name) + '" />' +
              '<div><div class="fw-semibold">' + esc(l.name) + '</div><div class="small" style="color:var(--rw-text-muted);">' + esc(l.id) + '</div></div>' +
            '</div></td>' +
            '<td>' + esc(l.category) + '</td>' +
            '<td>' + esc(l.gender) + '</td>' +
            '<td>' + esc(l.listingType) + '</td>' +
            '<td>' + esc(l.size) + '</td>' +
            '<td><strong>' + priceText + '</strong></td>' +
            '<td><span class="rw-status-pill ' + statusClass(l.availability) + '">' + esc(l.availability) + '</span></td>' +
            '<td><span class="rw-status-pill ' + statusClass(l.status) + '">' + esc(l.status) + '</span></td>' +
            '<td><div class="d-flex gap-1">' +
              '<button type="button" class="btn btn-sm btn-outline-secondary" data-view-lst="' + esc(l.id) + '" title="View"><i class="bi bi-eye"></i></button>' +
              '<button type="button" class="btn btn-sm btn-outline-secondary" data-edit-lst="' + esc(l.id) + '" title="Edit"><i class="bi bi-pencil"></i></button>' +
              '<button type="button" class="btn btn-sm btn-outline-danger" data-arch-lst="' + esc(l.id) + '" title="Archive"><i class="bi bi-archive"></i></button>' +
            '</div></td>' +
          '</tr>'
        );
      }).join('') : '<tr><td colspan="9" class="text-center py-4">No matching listings found.</td></tr>';

      tbody.querySelectorAll('[data-view-lst]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = store.listings.find(function (x) { return x.id === b.getAttribute('data-view-lst'); });
          if (!item) return;
          global.ReWearAdminUI.openDetailModal(item.name,
            '<div class="row g-3 align-items-center">' +
              '<div class="col-md-4"><img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" class="w-100 rounded-3 object-fit-cover" style="max-height:260px;" /></div>' +
              '<div class="col-md-8">' +
                '<p class="small mb-1"><strong>ID:</strong> ' + esc(item.id) + '</p>' +
                '<p class="small mb-1"><strong>Category:</strong> ' + esc(item.category) + ' • ' + esc(item.gender) + '</p>' +
                '<p class="small mb-1"><strong>Brand / Fabric:</strong> ' + esc(item.brand || '—') + ' • ' + esc(item.fabric || '—') + '</p>' +
                '<p class="small mb-1"><strong>Colour / Condition:</strong> ' + esc(item.colour) + ' • ' + esc(item.condition) + '</p>' +
                '<p class="small mb-2">' + esc(item.description) + '</p>' +
                '<span class="rw-status-pill ' + statusClass(item.availability) + '">' + esc(item.availability) + '</span> ' +
                '<span class="rw-status-pill ' + statusClass(item.status) + '">' + esc(item.status) + '</span>' +
              '</div>' +
            '</div>');
        });
      });

      tbody.querySelectorAll('[data-edit-lst]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = store.listings.find(function (x) { return x.id === b.getAttribute('data-edit-lst'); });
          if (item) openListingFormModal(item);
        });
      });

      tbody.querySelectorAll('[data-arch-lst]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = store.listings.find(function (x) { return x.id === b.getAttribute('data-arch-lst'); });
          if (!item) return;
          global.ReWearAdminUI.openConfirm('Archive Listing', 'Archive "' + item.name + '" in this demonstration session?', function () {
            item.status = 'Archived';
            item.availability = 'Unavailable';
            global.ReWearAdminStore.save(store);
            render();
            global.ReWearAdminUI.showToast('Listing archived (demo).');
          });
        });
      });
    }

    function openListingFormModal(existing) {
      var isEdit = Boolean(existing);
      var l = existing || {
        id: 'RW-LST-' + (100 + store.listings.length + 1),
        name: '', description: '', category: store.settings.categories[0], gender: 'Women',
        brand: '', size: 'M', colour: '', fabric: '', condition: 'Like New',
        image: '../assets/images/showroom/dress-front.png', listingType: 'Both',
        rentalPrice: 1200, rentalDuration: 5, resalePrice: 3500, availability: 'Available', status: 'Active'
      };

      var html =
        '<form id="rwListingModalForm" class="row g-3" novalidate>' +
          '<div class="col-md-6"><label class="form-label small fw-semibold">Product Name *</label><input type="text" class="rw-admin-input" id="fLstName" value="' + esc(l.name) + '" required /></div>' +
          '<div class="col-md-3"><label class="form-label small fw-semibold">Category</label><select class="rw-admin-select" id="fLstCat">' +
            store.settings.categories.map(function (c) { return '<option value="' + esc(c) + '"' + (c === l.category ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="col-md-3"><label class="form-label small fw-semibold">Gender</label><select class="rw-admin-select" id="fLstGender">' +
            ['Women', 'Men', 'Unisex'].map(function (g) { return '<option' + (g === l.gender ? ' selected' : '') + '>' + g + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="col-12"><label class="form-label small fw-semibold">Description *</label><textarea class="rw-admin-input" id="fLstDesc" rows="2" required>' + esc(l.description) + '</textarea></div>' +
          '<div class="col-md-4"><label class="form-label small fw-semibold">Brand (Optional)</label><input type="text" class="rw-admin-input" id="fLstBrand" value="' + esc(l.brand) + '" /></div>' +
          '<div class="col-md-2"><label class="form-label small fw-semibold">Size</label><select class="rw-admin-select" id="fLstSize">' +
            store.settings.sizes.map(function (s) { return '<option' + (s === l.size ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="col-md-3"><label class="form-label small fw-semibold">Colour *</label><input type="text" class="rw-admin-input" id="fLstColor" value="' + esc(l.colour) + '" required /></div>' +
          '<div class="col-md-3"><label class="form-label small fw-semibold">Condition</label><select class="rw-admin-select" id="fLstCond">' +
            ['Like New', 'Excellent', 'Good', 'Fair'].map(function (c) { return '<option' + (c === l.condition ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="col-md-4"><label class="form-label small fw-semibold">Listing Type</label><select class="rw-admin-select" id="fLstType">' +
            ['Rental', 'Resale', 'Both'].map(function (t) { return '<option' + (t === l.listingType ? ' selected' : '') + '>' + t + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="col-md-4" id="fRentPriceWrap"><label class="form-label small fw-semibold">Rental Price (₹)</label><input type="number" class="rw-admin-input" id="fLstRentPrice" value="' + (l.rentalPrice || 0) + '" min="0" /></div>' +
          '<div class="col-md-4" id="fResalePriceWrap"><label class="form-label small fw-semibold">Resale Price (₹)</label><input type="number" class="rw-admin-input" id="fLstResalePrice" value="' + (l.resalePrice || 0) + '" min="0" /></div>' +
          '<div class="col-md-4"><label class="form-label small fw-semibold">Availability</label><select class="rw-admin-select" id="fLstAvail">' +
            ['Available', 'Reserved', 'Unavailable'].map(function (a) { return '<option' + (a === l.availability ? ' selected' : '') + '>' + a + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="col-md-4"><label class="form-label small fw-semibold">Status</label><select class="rw-admin-select" id="fLstStatus">' +
            ['Active', 'Draft', 'Archived'].map(function (s) { return '<option' + (s === l.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="col-md-4"><label class="form-label small fw-semibold">Image Path</label><input type="text" class="rw-admin-input" id="fLstImg" value="' + esc(l.image) + '" /></div>' +
          '<div class="col-12 d-flex justify-content-end gap-2 mt-3">' +
            '<button type="button" class="rw-btn rw-btn--outline" data-bs-dismiss="modal">Cancel</button>' +
            '<button type="submit" class="rw-btn rw-btn--primary"><span>' + (isEdit ? 'Save Changes' : 'Add Listing') + '</span></button>' +
          '</div>' +
        '</form>';

      global.ReWearAdminUI.openDetailModal(isEdit ? 'Edit Listing — ' + l.id : 'Add New Clothing Listing', html);

      var typeSel = document.getElementById('fLstType');
      var rentWrap = document.getElementById('fRentPriceWrap');
      var resaleWrap = document.getElementById('fResalePriceWrap');
      function syncConditionalFields() {
        var v = typeSel.value;
        rentWrap.style.display = (v === 'Rental' || v === 'Both') ? '' : 'none';
        resaleWrap.style.display = (v === 'Resale' || v === 'Both') ? '' : 'none';
      }
      typeSel.addEventListener('change', syncConditionalFields);
      syncConditionalFields();

      document.getElementById('rwListingModalForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('fLstName').value.trim();
        var desc = document.getElementById('fLstDesc').value.trim();
        var color = document.getElementById('fLstColor').value.trim();
        if (!name || !desc || !color) {
          global.ReWearAdminUI.showToast('Please fill in all required listing fields.', true);
          return;
        }
        var updated = {
          id: l.id,
          name: name,
          description: desc,
          category: document.getElementById('fLstCat').value,
          gender: document.getElementById('fLstGender').value,
          brand: document.getElementById('fLstBrand').value.trim(),
          size: document.getElementById('fLstSize').value,
          colour: color,
          fabric: l.fabric || 'Natural Blend',
          condition: document.getElementById('fLstCond').value,
          image: document.getElementById('fLstImg').value.trim() || '../assets/images/showroom/dress-front.png',
          listingType: typeSel.value,
          rentalPrice: Number(document.getElementById('fLstRentPrice').value) || 0,
          rentalDuration: l.rentalDuration || 5,
          resalePrice: Number(document.getElementById('fLstResalePrice').value) || 0,
          availability: document.getElementById('fLstAvail').value,
          status: document.getElementById('fLstStatus').value
        };
        if (isEdit) {
          var idx = store.listings.findIndex(function (x) { return x.id === l.id; });
          if (idx !== -1) store.listings[idx] = updated;
        } else {
          store.listings.unshift(updated);
        }
        global.ReWearAdminStore.save(store);
        global.ReWearAdminUI.closeDetailModal();
        render();
        global.ReWearAdminUI.showToast((isEdit ? 'Listing updated' : 'Listing added') + ' (demo session).');
      });
    }

    document.getElementById('rwAddListingBtn')?.addEventListener('click', function () {
      openListingFormModal(null);
    });
    [searchEl, catEl, typeEl, availEl, statusEl].forEach(function (el) {
      el?.addEventListener('input', render);
      el?.addEventListener('change', render);
    });
    render();
  }

  /* ========================================================================
     3. RENTAL REQUESTS MANAGEMENT
     ======================================================================== */
  function initRentals(store) {
    var tbody = document.getElementById('rwRentalsBody');
    var searchEl = document.getElementById('rwRentSearch');
    var statusEl = document.getElementById('rwRentStatus');
    if (!tbody) return;

    var statuses = ['Pending', 'Approved', 'Rejected', 'Active', 'Return Pending', 'Returned', 'Cancelled'];

    function render() {
      var q = (searchEl?.value || '').trim().toLowerCase();
      var st = statusEl?.value || 'all';
      var list = store.rentals.filter(function (r) {
        if (q && r.id.toLowerCase().indexOf(q) === -1 && r.customerName.toLowerCase().indexOf(q) === -1 && r.garmentName.toLowerCase().indexOf(q) === -1) return false;
        if (st !== 'all' && r.status !== st) return false;
        return true;
      });

      tbody.innerHTML = list.length ? list.map(function (r) {
        return (
          '<tr>' +
            '<td><strong>' + esc(r.id) + '</strong></td>' +
            '<td>' + esc(r.customerName) + '</td>' +
            '<td><div class="d-flex align-items-center gap-2"><img class="rw-admin-thumb" src="' + esc(r.image) + '" alt="' + esc(r.garmentName) + '" /><span>' + esc(r.garmentName) + '</span></div></td>' +
            '<td>' + esc(r.size) + ' • ' + r.duration + 'd</td>' +
            '<td><strong>' + money(r.price) + '</strong></td>' +
            '<td>' + esc(r.requestDate) + '<div class="small" style="color:var(--rw-text-muted);">Start: ' + esc(r.startDate || '—') + '</div></td>' +
            '<td><span class="rw-status-pill ' + statusClass(r.status) + '">' + esc(r.status) + '</span></td>' +
            '<td><div class="d-flex flex-wrap gap-1">' +
              '<button type="button" class="btn btn-sm btn-outline-secondary" data-view-rnt="' + esc(r.id) + '" title="Details"><i class="bi bi-eye"></i></button>' +
              '<select class="rw-admin-select form-select-sm py-1 px-2" style="width:auto;" data-stat-rnt="' + esc(r.id) + '" aria-label="Update status for ' + esc(r.id) + '">' +
                statuses.map(function (s) { return '<option' + (s === r.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
              '</select>' +
            '</div></td>' +
          '</tr>'
        );
      }).join('') : '<tr><td colspan="8" class="text-center py-4">No rental requests match your filters.</td></tr>';

      tbody.querySelectorAll('[data-view-rnt]').forEach(function (b) {
        b.addEventListener('click', function () {
          var r = store.rentals.find(function (x) { return x.id === b.getAttribute('data-view-rnt'); });
          if (!r) return;
          var cust = store.customers.find(function (c) { return c.id === r.customerId; });
          var txn = store.transactions.find(function (t) { return t.id === r.transactionId; });
          global.ReWearAdminUI.openDetailModal('Rental Request — ' + r.id,
            '<p class="small mb-1"><strong>Garment:</strong> ' + esc(r.garmentName) + ' (Size ' + esc(r.size) + ', ' + r.duration + ' Days)</p>' +
            '<p class="small mb-1"><strong>Customer:</strong> ' + esc(r.customerName) + (cust ? ' (' + esc(cust.email) + ')' : '') + '</p>' +
            '<p class="small mb-1"><strong>Start Date:</strong> ' + esc(r.startDate || 'Not specified') + '</p>' +
            '<p class="small mb-1"><strong>Associated Transaction:</strong> ' + (txn ? esc(txn.id) + ' — ' + money(txn.amount) + ' (' + esc(txn.status) + ')' : '—') + '</p>');
        });
      });

      tbody.querySelectorAll('[data-stat-rnt]').forEach(function (sel) {
        sel.addEventListener('change', function () {
          var id = sel.getAttribute('data-stat-rnt');
          var r = store.rentals.find(function (x) { return x.id === id; });
          var nextStatus = sel.value;
          if (!r) return;
          global.ReWearAdminUI.openConfirm('Update Rental Status', 'Change ' + r.id + ' status from "' + r.status + '" to "' + nextStatus + '"?', function () {
            r.status = nextStatus;
            global.ReWearAdminStore.save(store);
            render();
            global.ReWearAdminUI.showToast('Rental ' + r.id + ' updated to ' + nextStatus + ' (demo).');
          });
          render();
        });
      });
    }

    searchEl?.addEventListener('input', render);
    statusEl?.addEventListener('change', render);
    render();
  }

  /* ========================================================================
     4. RESALE ORDERS MANAGEMENT
     ======================================================================== */
  function initResaleOrders(store) {
    var tbody = document.getElementById('rwResaleBody');
    var searchEl = document.getElementById('rwResaleSearch');
    var statusEl = document.getElementById('rwResaleStatus');
    if (!tbody) return;

    var orderStatuses = ['New', 'Confirmed', 'Processing', 'Ready for Dispatch', 'Completed', 'Cancelled'];

    function render() {
      var q = (searchEl?.value || '').trim().toLowerCase();
      var st = statusEl?.value || 'all';
      var list = store.resaleOrders.filter(function (o) {
        if (q && o.id.toLowerCase().indexOf(q) === -1 && o.customerName.toLowerCase().indexOf(q) === -1 && o.productName.toLowerCase().indexOf(q) === -1) return false;
        if (st !== 'all' && o.orderStatus !== st) return false;
        return true;
      });

      tbody.innerHTML = list.length ? list.map(function (o) {
        return (
          '<tr>' +
            '<td><strong>' + esc(o.id) + '</strong></td>' +
            '<td><div class="d-flex align-items-center gap-2"><img class="rw-admin-thumb" src="' + esc(o.image) + '" alt="' + esc(o.productName) + '" /><span>' + esc(o.productName) + '</span></div></td>' +
            '<td>' + esc(o.customerName) + '</td>' +
            '<td>' + esc(o.condition) + '</td>' +
            '<td><strong>' + money(o.price) + '</strong></td>' +
            '<td>' + esc(o.orderDate) + '</td>' +
            '<td><span class="rw-status-pill ' + statusClass(o.paymentStatus) + '">' + esc(o.paymentStatus) + '</span></td>' +
            '<td><span class="rw-status-pill ' + statusClass(o.orderStatus) + '">' + esc(o.orderStatus) + '</span></td>' +
            '<td><div class="d-flex gap-1">' +
              '<button type="button" class="btn btn-sm btn-outline-secondary" data-view-rsl="' + esc(o.id) + '" title="Details"><i class="bi bi-eye"></i></button>' +
              '<select class="rw-admin-select form-select-sm py-1 px-2" style="width:auto;" data-stat-rsl="' + esc(o.id) + '" aria-label="Order status for ' + esc(o.id) + '">' +
                orderStatuses.map(function (s) { return '<option' + (s === o.orderStatus ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
              '</select>' +
            '</div></td>' +
          '</tr>'
        );
      }).join('') : '<tr><td colspan="9" class="text-center py-4">No resale orders found.</td></tr>';

      tbody.querySelectorAll('[data-view-rsl]').forEach(function (b) {
        b.addEventListener('click', function () {
          var o = store.resaleOrders.find(function (x) { return x.id === b.getAttribute('data-view-rsl'); });
          if (!o) return;
          var txn = store.transactions.find(function (t) { return t.id === o.transactionId; });
          global.ReWearAdminUI.openDetailModal('Resale Order — ' + o.id,
            '<p class="small mb-1"><strong>Piece:</strong> ' + esc(o.productName) + ' (' + esc(o.condition) + ')</p>' +
            '<p class="small mb-1"><strong>Customer:</strong> ' + esc(o.customerName) + '</p>' +
            '<p class="small mb-1"><strong>Price:</strong> ' + money(o.price) + '</p>' +
            '<p class="small mb-0"><strong>Transaction:</strong> ' + (txn ? esc(txn.id) + ' (' + esc(txn.status) + ')' : '—') + '</p>');
        });
      });

      tbody.querySelectorAll('[data-stat-rsl]').forEach(function (sel) {
        sel.addEventListener('change', function () {
          var o = store.resaleOrders.find(function (x) { return x.id === sel.getAttribute('data-stat-rsl'); });
          var nextStatus = sel.value;
          if (!o) return;
          global.ReWearAdminUI.openConfirm('Update Resale Order', 'Change order ' + o.id + ' status to "' + nextStatus + '"?', function () {
            o.orderStatus = nextStatus;
            global.ReWearAdminStore.save(store);
            render();
            global.ReWearAdminUI.showToast('Order ' + o.id + ' updated (demo).');
          });
          render();
        });
      });
    }

    searchEl?.addEventListener('input', render);
    statusEl?.addEventListener('change', render);
    render();
  }

  /* ========================================================================
     5. CUSTOMERS MANAGEMENT
     ======================================================================== */
  function initCustomers(store) {
    var tbody = document.getElementById('rwCustomersBody');
    var searchEl = document.getElementById('rwCustSearch');
    var statusEl = document.getElementById('rwCustStatus');
    var sortEl = document.getElementById('rwCustSort');
    if (!tbody) return;

    function render() {
      var q = (searchEl?.value || '').trim().toLowerCase();
      var st = statusEl?.value || 'all';
      var sort = sortEl?.value || 'newest';

      var list = store.customers.filter(function (c) {
        if (q && c.name.toLowerCase().indexOf(q) === -1 && c.id.toLowerCase().indexOf(q) === -1 && c.email.toLowerCase().indexOf(q) === -1) return false;
        if (st !== 'all' && c.status !== st) return false;
        return true;
      });

      list.sort(function (a, b) {
        if (sort === 'name') return a.name.localeCompare(b.name);
        return b.joined.localeCompare(a.joined);
      });

      tbody.innerHTML = list.length ? list.map(function (c) {
        var initials = c.name.split(' ').map(function (n) { return n[0]; }).join('').slice(0, 2).toUpperCase();
        return (
          '<tr>' +
            '<td><div class="d-flex align-items-center gap-2"><span class="rw-admin-avatar">' + esc(initials) + '</span><div><div class="fw-semibold">' + esc(c.name) + '</div><div class="small" style="color:var(--rw-text-muted);">' + esc(c.id) + '</div></div></div></td>' +
            '<td><div>' + esc(c.email) + '</div><div class="small" style="color:var(--rw-text-muted);">' + esc(c.phone) + '</div></td>' +
            '<td>' + esc(c.joined) + '</td>' +
            '<td>' + c.rentalsCount + ' Rentals • ' + c.resaleCount + ' Resale</td>' +
            '<td><span class="rw-status-pill ' + statusClass(c.status) + '">' + esc(c.status) + '</span></td>' +
            '<td><div class="d-flex gap-1">' +
              '<button type="button" class="btn btn-sm btn-outline-secondary" data-view-cus="' + esc(c.id) + '" title="Profile"><i class="bi bi-eye"></i></button>' +
              '<button type="button" class="btn btn-sm btn-outline-secondary" data-tog-cus="' + esc(c.id) + '" title="Toggle Status"><i class="bi bi-arrow-repeat"></i></button>' +
            '</div></td>' +
          '</tr>'
        );
      }).join('') : '<tr><td colspan="6" class="text-center py-4">No customers found.</td></tr>';

      tbody.querySelectorAll('[data-view-cus]').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = store.customers.find(function (x) { return x.id === b.getAttribute('data-view-cus'); });
          if (!c) return;
          var rnts = store.rentals.filter(function (r) { return r.customerId === c.id; });
          var rsls = store.resaleOrders.filter(function (o) { return o.customerId === c.id; });
          global.ReWearAdminUI.openDetailModal(c.name + ' (' + c.id + ')',
            '<p class="small mb-1"><strong>Email:</strong> ' + esc(c.email) + '</p>' +
            '<p class="small mb-1"><strong>Phone:</strong> ' + esc(c.phone) + '</p>' +
            '<p class="small mb-3"><strong>Joined:</strong> ' + esc(c.joined) + '</p>' +
            '<h3 class="h6 font-display">Rental History (' + rnts.length + ')</h3>' +
            '<ul class="small mb-3">' + (rnts.length ? rnts.map(function (r) { return '<li>' + esc(r.id) + ' — ' + esc(r.garmentName) + ' (' + esc(r.status) + ')</li>'; }).join('') : '<li>None</li>') + '</ul>' +
            '<h3 class="h6 font-display">Resale History (' + rsls.length + ')</h3>' +
            '<ul class="small mb-0">' + (rsls.length ? rsls.map(function (o) { return '<li>' + esc(o.id) + ' — ' + esc(o.productName) + ' (' + esc(o.orderStatus) + ')</li>'; }).join('') : '<li>None</li>') + '</ul>');
        });
      });

      tbody.querySelectorAll('[data-tog-cus]').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = store.customers.find(function (x) { return x.id === b.getAttribute('data-tog-cus'); });
          if (!c) return;
          var next = c.status === 'Active' ? 'Suspended' : 'Active';
          global.ReWearAdminUI.openConfirm('Update Account Status', 'Set ' + c.name + ' to "' + next + '"?', function () {
            c.status = next;
            global.ReWearAdminStore.save(store);
            render();
            global.ReWearAdminUI.showToast('Customer status updated (demo).');
          });
        });
      });
    }

    [searchEl, statusEl, sortEl].forEach(function (el) {
      el?.addEventListener('input', render);
      el?.addEventListener('change', render);
    });
    render();
  }

  /* ========================================================================
     6. INVENTORY MANAGEMENT
     ======================================================================== */
  function initInventory(store) {
    var tbody = document.getElementById('rwInvBody');
    var searchEl = document.getElementById('rwInvSearch');
    var statusEl = document.getElementById('rwInvStatus');
    if (!tbody) return;

    function computeInvStatus(inv) {
      if (inv.totalQty <= 0 || inv.availableQty <= 0 && inv.rentedQty === 0 && inv.reservedQty === 0) return 'Unavailable';
      if (inv.reservedQty > 0 && inv.availableQty === 0) return 'Reserved';
      if (inv.availableQty === 0 && inv.rentedQty > 0) return 'Fully Rented';
      if (inv.availableQty === 1) return 'Low Stock';
      return 'Available';
    }

    function render() {
      var q = (searchEl?.value || '').trim().toLowerCase();
      var st = statusEl?.value || 'all';
      var list = store.inventory.filter(function (i) {
        if (q && i.name.toLowerCase().indexOf(q) === -1 && i.id.toLowerCase().indexOf(q) === -1) return false;
        if (st !== 'all' && i.status !== st) return false;
        return true;
      });

      tbody.innerHTML = list.length ? list.map(function (i) {
        return (
          '<tr>' +
            '<td><div class="d-flex align-items-center gap-2"><img class="rw-admin-thumb" src="' + esc(i.image) + '" alt="' + esc(i.name) + '" /><div><div class="fw-semibold">' + esc(i.name) + '</div><div class="small" style="color:var(--rw-text-muted);">' + esc(i.id) + '</div></div></div></td>' +
            '<td>' + esc(i.category) + '</td>' +
            '<td>' + esc(i.size) + '</td>' +
            '<td>' + esc(i.condition) + '</td>' +
            '<td><strong>' + i.totalQty + '</strong></td>' +
            '<td>' + i.availableQty + '</td>' +
            '<td>' + i.rentedQty + '</td>' +
            '<td>' + i.reservedQty + '</td>' +
            '<td><span class="rw-status-pill ' + statusClass(i.status) + '">' + esc(i.status) + '</span></td>' +
            '<td><button type="button" class="btn btn-sm btn-outline-secondary" data-edit-inv="' + esc(i.id) + '"><i class="bi bi-pencil me-1"></i>Adjust</button></td>' +
          '</tr>'
        );
      }).join('') : '<tr><td colspan="10" class="text-center py-4">No inventory items found.</td></tr>';

      tbody.querySelectorAll('[data-edit-inv]').forEach(function (b) {
        b.addEventListener('click', function () {
          var inv = store.inventory.find(function (x) { return x.id === b.getAttribute('data-edit-inv'); });
          if (!inv) return;
          global.ReWearAdminUI.openDetailModal('Adjust Inventory — ' + inv.name,
            '<form id="rwInvAdjustForm" class="row g-3">' +
              '<div class="col-6"><label class="form-label small fw-semibold">Total Quantity</label><input type="number" class="rw-admin-input" id="fInvTotal" value="' + inv.totalQty + '" min="0" /></div>' +
              '<div class="col-6"><label class="form-label small fw-semibold">Rented Quantity</label><input type="number" class="rw-admin-input" id="fInvRented" value="' + inv.rentedQty + '" min="0" /></div>' +
              '<div class="col-6"><label class="form-label small fw-semibold">Reserved Quantity</label><input type="number" class="rw-admin-input" id="fInvReserved" value="' + inv.reservedQty + '" min="0" /></div>' +
              '<div class="col-6"><label class="form-label small fw-semibold">Condition</label><select class="rw-admin-select" id="fInvCond">' +
                ['Like New', 'Excellent', 'Good', 'Fair'].map(function (c) { return '<option' + (c === inv.condition ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
              '</select></div>' +
              '<div class="col-12 d-flex justify-content-end gap-2"><button type="button" class="rw-btn rw-btn--outline" data-bs-dismiss="modal">Cancel</button><button type="submit" class="rw-btn rw-btn--primary"><span>Save</span></button></div>' +
            '</form>');

          document.getElementById('rwInvAdjustForm').addEventListener('submit', function (e) {
            e.preventDefault();
            var tot = Math.max(0, Number(document.getElementById('fInvTotal').value) || 0);
            var rnt = Math.max(0, Number(document.getElementById('fInvRented').value) || 0);
            var res = Math.max(0, Number(document.getElementById('fInvReserved').value) || 0);
            if (rnt + res > tot) {
              global.ReWearAdminUI.showToast('Rented + Reserved cannot exceed Total Quantity.', true);
              return;
            }
            inv.totalQty = tot;
            inv.rentedQty = rnt;
            inv.reservedQty = res;
            inv.availableQty = tot - rnt - res;
            inv.condition = document.getElementById('fInvCond').value;
            inv.status = computeInvStatus(inv);
            global.ReWearAdminStore.save(store);
            global.ReWearAdminUI.closeDetailModal();
            render();
            global.ReWearAdminUI.showToast('Inventory updated (demo).');
          });
        });
      });
    }

    searchEl?.addEventListener('input', render);
    statusEl?.addEventListener('change', render);
    render();
  }

  /* ========================================================================
     7. TRANSACTIONS MANAGEMENT
     ======================================================================== */
  function initTransactions(store) {
    var tbody = document.getElementById('rwTxnBody');
    var searchEl = document.getElementById('rwTxnSearch');
    var typeEl = document.getElementById('rwTxnType');
    var statusEl = document.getElementById('rwTxnStatus');
    if (!tbody) return;

    function render() {
      var q = (searchEl?.value || '').trim().toLowerCase();
      var tp = typeEl?.value || 'all';
      var st = statusEl?.value || 'all';
      var list = store.transactions.filter(function (t) {
        if (q && t.id.toLowerCase().indexOf(q) === -1 && t.refId.toLowerCase().indexOf(q) === -1 && t.customer.toLowerCase().indexOf(q) === -1) return false;
        if (tp !== 'all' && t.type !== tp) return false;
        if (st !== 'all' && t.status !== st) return false;
        return true;
      });

      tbody.innerHTML = list.length ? list.map(function (t) {
        return (
          '<tr>' +
            '<td><strong>' + esc(t.id) + '</strong></td>' +
            '<td>' + esc(t.refId) + '</td>' +
            '<td>' + esc(t.customer) + '</td>' +
            '<td>' + esc(t.type) + '</td>' +
            '<td>' + esc(t.date) + '</td>' +
            '<td><strong>' + money(t.amount) + '</strong></td>' +
            '<td>' + esc(t.method) + '</td>' +
            '<td><span class="rw-status-pill ' + statusClass(t.status) + '">' + esc(t.status) + '</span></td>' +
            '<td><button type="button" class="btn btn-sm btn-outline-secondary" data-view-txn="' + esc(t.id) + '"><i class="bi bi-eye"></i></button></td>' +
          '</tr>'
        );
      }).join('') : '<tr><td colspan="9" class="text-center py-4">No transactions found.</td></tr>';

      tbody.querySelectorAll('[data-view-txn]').forEach(function (b) {
        b.addEventListener('click', function () {
          var t = store.transactions.find(function (x) { return x.id === b.getAttribute('data-view-txn'); });
          if (!t) return;
          global.ReWearAdminUI.openDetailModal('Transaction — ' + t.id,
            '<p class="small mb-1"><strong>Related Reference:</strong> ' + esc(t.refId) + '</p>' +
            '<p class="small mb-1"><strong>Customer:</strong> ' + esc(t.customer) + '</p>' +
            '<p class="small mb-1"><strong>Type / Status:</strong> ' + esc(t.type) + ' • ' + esc(t.status) + '</p>' +
            '<p class="small mb-1"><strong>Amount:</strong> ' + money(t.amount) + '</p>' +
            '<p class="small mb-0 fst-italic" style="color:var(--rw-text-muted);">Demonstration record only. No real payment credentials are stored.</p>');
        });
      });
    }

    [searchEl, typeEl, statusEl].forEach(function (el) {
      el?.addEventListener('input', render);
      el?.addEventListener('change', render);
    });
    render();
  }

  /* ========================================================================
     8. REPORTS & CSV EXPORT
     ======================================================================== */
  function initReports(store) {
    global.ReWearAdminCharts.renderActivityBars('rwReportActivityChart', store.monthlySeries);
    var rentCount = store.rentals.length;
    var resaleCount = store.resaleOrders.length;
    global.ReWearAdminCharts.renderDistributionDonut('rwReportSplitChart', [
      { label: 'Rental Requests', value: rentCount, color: '#3D4939' },
      { label: 'Resale Orders', value: resaleCount, color: '#B8CBA5' }
    ]);

    document.getElementById('rwExportCsvBtn')?.addEventListener('click', function () {
      var rows = [['Transaction ID', 'Reference', 'Customer', 'Type', 'Date', 'Amount', 'Status']];
      store.transactions.forEach(function (t) {
        rows.push([t.id, t.refId, t.customer, t.type, t.date, String(t.amount), t.status]);
      });
      var csv = rows.map(function (r) {
        return r.map(function (cell) { return '"' + String(cell).replace(/"/g, '""') + '"'; }).join(',');
      }).join('\n');

      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'rewear-demo-report.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      global.ReWearAdminUI.showToast('Sample report CSV exported.');
    });
  }

  /* ========================================================================
     9. SETTINGS
     ======================================================================== */
  function initSettings(store) {
    var form = document.getElementById('rwSettingsForm');
    if (!form) return;

    document.getElementById('sMarketName').value = store.settings.marketplaceName;
    document.getElementById('sTagline').value = store.settings.tagline;
    document.getElementById('sEmail').value = store.settings.contactEmail;
    document.getElementById('sPhone').value = store.settings.contactPhone;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      store.settings.marketplaceName = document.getElementById('sMarketName').value.trim() || 'ReWear';
      store.settings.tagline = document.getElementById('sTagline').value.trim();
      store.settings.contactEmail = document.getElementById('sEmail').value.trim();
      store.settings.contactPhone = document.getElementById('sPhone').value.trim();
      global.ReWearAdminStore.save(store);
      global.ReWearAdminUI.showToast('Demo settings saved locally.');
    });

    document.getElementById('rwResetDemoBtn')?.addEventListener('click', function () {
      global.ReWearAdminUI.openConfirm('Reset Demo Data', 'Restore all sample listings, orders, and inventory to their initial demonstration values?', function () {
        global.ReWearAdminStore.reset();
        global.ReWearAdminUI.showToast('Sample demonstration data restored.');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-admin-page') || 'overview';
    var title = PAGE_TITLES[page] || 'Admin Dashboard';
    global.ReWearAdminUI.renderShell(page, title);

    var store = global.ReWearAdminStore.load();
    if (page === 'overview') initOverview(store);
    else if (page === 'listings') initListings(store);
    else if (page === 'rentals') initRentals(store);
    else if (page === 'resale') initResaleOrders(store);
    else if (page === 'customers') initCustomers(store);
    else if (page === 'inventory') initInventory(store);
    else if (page === 'transactions') initTransactions(store);
    else if (page === 'reports') initReports(store);
    else if (page === 'settings') initSettings(store);
  });
})(window);
