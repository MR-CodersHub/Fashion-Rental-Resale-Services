/**
 * ReWear Admin Dashboard – Reusable Layout Shell, Modals & Toasts
 * Renders Sidebar, Top Header, Notifications, Theme Toggle, Confirm & Detail Modals.
 */
(function (global) {
  'use strict';

  var NAV_ITEMS = [
    { key: 'overview', label: 'Overview', href: 'admin-dashboard.html', icon: 'bi-grid-1x2' },
    { key: 'listings', label: 'Clothing Listings', href: 'admin-listings.html', icon: 'bi-tags' },
    { key: 'rentals', label: 'Rental Requests', href: 'admin-rentals.html', icon: 'bi-calendar2-check' },
    { key: 'resale', label: 'Resale Orders', href: 'admin-resale-orders.html', icon: 'bi-bag-check' },
    { key: 'customers', label: 'Customers', href: 'admin-customers.html', icon: 'bi-people' },
    { key: 'inventory', label: 'Inventory', href: 'admin-inventory.html', icon: 'bi-box-seam' },
    { key: 'transactions', label: 'Transactions', href: 'admin-transactions.html', icon: 'bi-receipt' },
    { key: 'reports', label: 'Reports', href: 'admin-reports.html', icon: 'bi-bar-chart-line' },
    { key: 'settings', label: 'Settings', href: 'admin-settings.html', icon: 'bi-sliders' }
  ];

  function showToast(msg, isWarn) {
    var box = document.getElementById('rwAdminToastBox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'rwAdminToastBox';
      box.className = 'rw-admin-toast-box';
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    var item = document.createElement('div');
    item.className = 'rw-admin-toast';
    item.innerHTML =
      '<i class="bi ' + (isWarn ? 'bi-exclamation-circle text-warning' : 'bi-check2-circle') + '" style="color:var(--rw-accent-primary);"></i>' +
      '<span></span>';
    item.querySelector('span').textContent = msg;
    box.appendChild(item);
    setTimeout(function () {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 3000);
  }

  function ensureModals() {
    if (!document.getElementById('rwAdminDetailModal')) {
      var detail = document.createElement('div');
      detail.className = 'modal fade rw-admin-modal';
      detail.id = 'rwAdminDetailModal';
      detail.tabIndex = -1;
      detail.innerHTML =
        '<div class="modal-dialog modal-dialog-centered modal-lg">' +
          '<div class="modal-content">' +
            '<div class="modal-header border-0 px-4 pt-4">' +
              '<h2 class="h4 font-display mb-0" id="rwAdminDetailTitle" style="color:var(--rw-text-heading);">Details</h2>' +
              '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
            '</div>' +
            '<div class="modal-body px-4 pb-4" id="rwAdminDetailBody"></div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(detail);
    }

    if (!document.getElementById('rwAdminConfirmModal')) {
      var confirmEl = document.createElement('div');
      confirmEl.className = 'modal fade rw-admin-modal';
      confirmEl.id = 'rwAdminConfirmModal';
      confirmEl.tabIndex = -1;
      confirmEl.innerHTML =
        '<div class="modal-dialog modal-dialog-centered">' +
          '<div class="modal-content">' +
            '<div class="modal-header border-0 px-4 pt-4">' +
              '<h2 class="h5 font-display mb-0" id="rwAdminConfirmTitle" style="color:var(--rw-text-heading);">Confirm Action</h2>' +
              '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
            '</div>' +
            '<div class="modal-body px-4">' +
              '<p class="mb-0 small" id="rwAdminConfirmMsg" style="color:var(--rw-text-muted);"></p>' +
            '</div>' +
            '<div class="modal-footer border-0 px-4 pb-4">' +
              '<button type="button" class="rw-btn rw-btn--outline" data-bs-dismiss="modal">Cancel</button>' +
              '<button type="button" class="rw-btn rw-btn--primary" id="rwAdminConfirmOk"><span>Confirm</span></button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(confirmEl);
    }
  }

  function openDetailModal(title, html) {
    ensureModals();
    document.getElementById('rwAdminDetailTitle').textContent = title;
    document.getElementById('rwAdminDetailBody').innerHTML = html;
    var el = document.getElementById('rwAdminDetailModal');
    if (el && global.bootstrap) {
      global.bootstrap.Modal.getOrCreateInstance(el).show();
    }
  }

  function closeDetailModal() {
    var el = document.getElementById('rwAdminDetailModal');
    if (el && global.bootstrap) {
      global.bootstrap.Modal.getInstance(el)?.hide();
    }
  }

  function openConfirm(title, message, onConfirm) {
    ensureModals();
    document.getElementById('rwAdminConfirmTitle').textContent = title;
    document.getElementById('rwAdminConfirmMsg').textContent = message;
    var okBtn = document.getElementById('rwAdminConfirmOk');
    var cloned = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(cloned, okBtn);
    var modalEl = document.getElementById('rwAdminConfirmModal');
    cloned.addEventListener('click', function () {
      global.bootstrap.Modal.getInstance(modalEl)?.hide();
      if (typeof onConfirm === 'function') onConfirm();
    });
    global.bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function renderShell(activeKey, pageTitle) {
    var sidebarHost = document.getElementById('rwAdminSidebarMount');
    var headerHost = document.getElementById('rwAdminHeaderMount');
    var shell = document.getElementById('rwAdminShell');
    var store = global.ReWearAdminStore ? global.ReWearAdminStore.load() : null;

    if (sidebarHost) {
      var links = NAV_ITEMS.map(function (item) {
        var active = item.key === activeKey;
        return (
          '<li>' +
            '<a href="' + item.href + '" class="rw-admin-nav__link' + (active ? ' is-active' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' +
              '<i class="bi ' + item.icon + '" aria-hidden="true"></i>' +
              '<span class="rw-admin-nav__label">' + item.label + '</span>' +
            '</a>' +
          '</li>'
        );
      }).join('');

      sidebarHost.innerHTML =
        '<div class="rw-admin-sidebar__top">' +
          '<a href="admin-dashboard.html" class="rw-admin-brand">' +
            '<span class="rw-admin-brand__mark" aria-hidden="true" style="overflow:hidden;"><img src="../assets/images/logo.png" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" /></span>' +
            '<span class="rw-admin-brand__text">' +
              '<span class="rw-admin-brand__name">ReWear</span>' +
              '<span class="rw-admin-brand__sub">Administration</span>' +
            '</span>' +
          '</a>' +
        '</div>' +
        '<ul class="rw-admin-nav" aria-label="Admin Navigation">' + links + '</ul>' +
        '<div class="rw-admin-sidebar__bottom">' +
          '<div class="rw-admin-profile">' +
            '<span class="rw-admin-avatar" aria-hidden="true">AD</span>' +
            '<div class="rw-admin-profile__info">' +
              '<span class="rw-admin-profile__name">Studio Admin</span>' +
              '<span class="rw-admin-profile__role">Demo Control Centre</span>' +
            '</div>' +
          '</div>' +
          '<a href="../index.html" class="rw-admin-logout" title="Return to Customer Storefront">' +
            '<i class="bi bi-box-arrow-left" aria-hidden="true"></i>' +
            '<span>Exit Admin</span>' +
          '</a>' +
        '</div>';
    }

    if (headerHost) {
      var pendingRentals = store ? store.rentals.filter(function (r) { return r.status === 'Pending'; }).length : 0;
      var newOrders = store ? store.resaleOrders.filter(function (o) { return o.orderStatus === 'New'; }).length : 0;
      var notifCount = pendingRentals + newOrders;

      headerHost.innerHTML =
        '<div class="rw-admin-header__left">' +
          '<button type="button" class="rw-icon-toggle d-lg-none" id="rwAdminMobileToggle" aria-label="Open admin menu">' +
            '<i class="bi bi-list"></i>' +
          '</button>' +
          '<button type="button" class="rw-icon-toggle d-none d-lg-inline-flex" id="rwAdminCollapseToggle" aria-label="Collapse sidebar">' +
            '<i class="bi bi-layout-sidebar-inset"></i>' +
          '</button>' +
          '<div>' +
            '<span class="rw-admin-breadcrumb">ReWear Admin / ' + pageTitle + '</span>' +
            '<h1 class="rw-admin-page-title">' + pageTitle + '</h1>' +
          '</div>' +
        '</div>' +
        '<div class="rw-admin-header__right">' +
          '<div class="rw-admin-search">' +
            '<i class="bi bi-search" aria-hidden="true"></i>' +
            '<input type="search" id="rwAdminGlobalSearch" placeholder="Search marketplace..." aria-label="Search marketplace" />' +
          '</div>' +
          '<div class="rw-notif-wrap">' +
            '<button type="button" class="rw-icon-toggle" id="rwAdminNotifBtn" aria-label="Notifications">' +
              '<i class="bi bi-bell"></i>' +
              (notifCount > 0 ? '<span class="rw-notif-badge">' + notifCount + '</span>' : '') +
            '</button>' +
            '<div class="rw-notif-panel" id="rwAdminNotifPanel">' +
              '<div class="d-flex justify-content-between align-items-center mb-2">' +
                '<strong class="small">Demo Notifications</strong>' +
                '<span class="badge rounded-pill" style="background:rgba(184,203,165,0.3);color:var(--rw-text-heading);">' + notifCount + ' active</span>' +
              '</div>' +
              '<div class="rw-notif-item">' + pendingRentals + ' pending rental request(s) awaiting review.</div>' +
              '<div class="rw-notif-item">' + newOrders + ' new resale order(s) in queue.</div>' +
              '<div class="rw-notif-item">All records are sample demonstration data.</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="rw-icon-toggle" id="rwAdminThemeBtn" aria-label="Toggle light or dark theme">' +
            '<i class="bi bi-moon-stars" id="rwAdminThemeIcon"></i>' +
          '</button>' +
          '<a href="../index.html" class="rw-admin-avatar text-decoration-none" title="View Public Storefront">RW</a>' +
        '</div>';
    }

    var backdrop = document.getElementById('rwAdminBackdrop');
    document.getElementById('rwAdminCollapseToggle')?.addEventListener('click', function () {
      shell?.classList.toggle('is-collapsed');
    });

    document.getElementById('rwAdminMobileToggle')?.addEventListener('click', function () {
      shell?.classList.add('is-mobile-open');
      backdrop?.classList.add('is-visible');
    });

    backdrop?.addEventListener('click', function () {
      shell?.classList.remove('is-mobile-open');
      backdrop?.classList.remove('is-visible');
    });

    /* Notifications toggle */
    var notifBtn = document.getElementById('rwAdminNotifBtn');
    var notifPanel = document.getElementById('rwAdminNotifPanel');
    if (notifBtn && notifPanel) {
      notifBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        notifPanel.classList.toggle('is-open');
      });
      document.addEventListener('click', function (e) {
        if (!notifPanel.contains(e.target) && e.target !== notifBtn) {
          notifPanel.classList.remove('is-open');
        }
      });
    }

    /* Theme toggle synced with shared rewear-theme */
    var themeBtn = document.getElementById('rwAdminThemeBtn');
    var themeIcon = document.getElementById('rwAdminThemeIcon');
    function syncThemeIcon() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (themeIcon) themeIcon.className = dark ? 'bi bi-sun' : 'bi bi-moon-stars';
    }
    syncThemeIcon();
    themeBtn?.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('rewear-theme', next); } catch (e) {}
      syncThemeIcon();
    });

    /* Global search hooks into page-level filter input if present */
    var globalSearch = document.getElementById('rwAdminGlobalSearch');
    if (globalSearch) {
      globalSearch.addEventListener('input', function () {
        var pageSearch = document.querySelector('[data-page-search]');
        if (pageSearch) {
          pageSearch.value = globalSearch.value;
          pageSearch.dispatchEvent(new Event('input'));
        }
      });
    }

    ensureModals();
  }

  global.ReWearAdminUI = {
    renderShell: renderShell,
    showToast: showToast,
    openDetailModal: openDetailModal,
    closeDetailModal: closeDetailModal,
    openConfirm: openConfirm
  };
})(window);
