/* ==========================================================================
   ReWear – Reusable Navbar Component
   Injected into #rewear-navbar across all pages
   ========================================================================== */

(function () {
  function initNavbar() {
    const mount = document.getElementById('rewear-navbar');
    if (!mount) return;

    // Determine relative base path ('./' on root index.html, '../' inside /pages/)
    const root = mount.getAttribute('data-root') || './';
    const activePage = mount.getAttribute('data-active') || 'home';

    const navItems = [
      { id: 'home', label: 'Home', href: `${root}index.html` },
      { id: 'about', label: 'About', href: `${root}pages/about.html` },
      { id: 'collection', label: 'Collection', href: `${root}pages/collection.html` },
      { id: 'rent', label: 'Rent', href: `${root}pages/rental.html` },
      { id: 'resale', label: 'Resale', href: `${root}pages/resale.html` },
      { id: 'how-it-works', label: 'How It Works', href: `${root}pages/how-it-works.html` },
      { id: 'contact', label: 'Contact', href: `${root}pages/contact.html` }
    ];

    const linksHtml = navItems
      .map(
        (item) => `
        <li>
          <a href="${item.href}" class="rw-nav-link ${item.id === activePage ? 'is-active' : ''}" ${
          item.id === activePage ? 'aria-current="page"' : ''
        }>
            ${item.label}
          </a>
        </li>`
      )
      .join('');

    const mobileLinksHtml = navItems
      .map(
        (item) => `
        <li>
          <a href="${item.href}" class="rw-mobile-nav-link ${item.id === activePage ? 'is-active' : ''}">
            <span>${item.label}</span>
            <i class="bi bi-arrow-up-right"></i>
          </a>
        </li>`
      )
      .join('');

    mount.innerHTML = `
      <header class="rw-navbar-wrap" id="rwNavbarWrap">
        <nav class="rw-navbar" aria-label="Main navigation">
          <a href="${root}index.html" class="rw-brand" aria-label="ReWear Home">
            <span class="rw-brand__mark" aria-hidden="true">
              <img src="${root}assets/images/logo.png" alt="" class="rw-brand__logo" />
            </span>
            <span>ReWear</span>
          </a>

          <ul class="rw-nav-links">
            ${linksHtml}
          </ul>

          <div class="rw-nav-actions">
            <button type="button" class="rw-icon-toggle rw-cart-btn" id="rwCartToggle" aria-label="Open shopping cart" title="Shopping Cart">
              <i class="bi bi-bag" aria-hidden="true"></i>
              <span class="rw-cart-badge is-empty" id="rwCartBadge" aria-hidden="true"></span>
            </button>
            <button type="button" class="rw-icon-toggle" id="rwThemeToggle" aria-label="Toggle light or dark theme" title="Toggle Light / Dark Mode">
              <i class="bi bi-moon-stars" id="rwThemeIcon"></i>
            </button>
            <div class="rw-profile-dropdown" id="rwProfileDropdown">
              <button
                type="button"
                class="rw-btn rw-btn--primary rw-profile-btn"
                id="rwProfileToggle"
                aria-haspopup="true"
                aria-expanded="false"
                aria-controls="rwProfileMenu"
              >
                <i class="bi bi-person" aria-hidden="true"></i>
                <span>Profile</span>
                <i class="bi bi-chevron-down rw-profile-btn__chev" aria-hidden="true"></i>
              </button>
              <div class="rw-profile-menu" id="rwProfileMenu" role="menu" aria-label="Profile options">
                <a href="${root}pages/login.html" class="rw-profile-menu__item" role="menuitem">
                  <i class="bi bi-box-arrow-in-right" aria-hidden="true"></i>
                  <span>Login</span>
                </a>
                <a href="${root}pages/signup.html" class="rw-profile-menu__item" role="menuitem">
                  <i class="bi bi-person-plus" aria-hidden="true"></i>
                  <span>Sign Up</span>
                </a>
                <a href="${root}pages/admin-dashboard.html" class="rw-profile-menu__item rw-profile-menu__item--admin" role="menuitem">
                  <i class="bi bi-shield-lock" aria-hidden="true"></i>
                  <span>Admin</span>
                </a>
              </div>
            </div>
            <button type="button" class="rw-menu-btn" id="rwMenuToggle" aria-label="Open navigation menu" aria-expanded="false" aria-controls="rwMobileDrawer">
              <span class="rw-menu-btn__line"></span>
              <span class="rw-menu-btn__line"></span>
              <span class="rw-menu-btn__line"></span>
            </button>
          </div>
        </nav>
      </header>

      <div class="rw-mobile-drawer" id="rwMobileDrawer" aria-hidden="true">
        <div class="rw-mobile-drawer__panel" role="dialog" aria-label="Mobile Navigation">
          <ul class="rw-mobile-nav-list">
            ${mobileLinksHtml}
          </ul>
          <div class="rw-mobile-profile-group">
            <span class="rw-mobile-profile-label">Profile</span>
            <div class="d-grid gap-2">
              <a href="${root}pages/login.html" class="rw-btn rw-btn--primary w-100 justify-content-between">
                <span><i class="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>Login</span>
                <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>
              </a>
              <a href="${root}pages/signup.html" class="rw-btn rw-btn--outline w-100 justify-content-between">
                <span><i class="bi bi-person-plus me-2" aria-hidden="true"></i>Sign Up</span>
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
              <a href="${root}pages/admin-dashboard.html" class="rw-btn rw-btn--outline w-100 justify-content-between">
                <span><i class="bi bi-shield-lock me-2" aria-hidden="true"></i>Admin</span>
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    // Scroll sticky state
    const navWrap = document.getElementById('rwNavbarWrap');
    const onScroll = () => {
      if (window.scrollY > 24) {
        navWrap.classList.add('is-scrolled');
      } else {
        navWrap.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile drawer logic
    const menuBtn = document.getElementById('rwMenuToggle');
    const drawer = document.getElementById('rwMobileDrawer');

    const toggleDrawer = (open) => {
      const isOpen = typeof open === 'boolean' ? open : !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', isOpen);
      drawer.setAttribute('aria-hidden', String(!isOpen));
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    menuBtn.addEventListener('click', () => toggleDrawer());
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) toggleDrawer(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        toggleDrawer(false);
        menuBtn.focus();
      }
    });

    // Profile dropdown logic
    const profileWrap = document.getElementById('rwProfileDropdown');
    const profileBtn = document.getElementById('rwProfileToggle');
    const profileMenu = document.getElementById('rwProfileMenu');

    const toggleProfileMenu = (open) => {
      if (!profileWrap || !profileBtn) return;
      const isOpen = typeof open === 'boolean' ? open : !profileWrap.classList.contains('is-open');
      profileWrap.classList.toggle('is-open', isOpen);
      profileBtn.setAttribute('aria-expanded', String(isOpen));
    };

    if (profileBtn && profileWrap) {
      profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleProfileMenu();
      });

      profileMenu?.querySelectorAll('.rw-profile-menu__item').forEach((item) => {
        item.addEventListener('click', () => toggleProfileMenu(false));
      });

      document.addEventListener('click', (e) => {
        if (profileWrap.classList.contains('is-open') && !profileWrap.contains(e.target)) {
          toggleProfileMenu(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && profileWrap.classList.contains('is-open')) {
          toggleProfileMenu(false);
          profileBtn.focus();
        }
      });
    }

    // Notify theme & direction modules that navbar controls are now in the DOM
    document.dispatchEvent(new CustomEvent('rewear:navbar-ready'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavbar);
  } else {
    initNavbar();
  }
})();
