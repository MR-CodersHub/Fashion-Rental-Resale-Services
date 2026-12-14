/* ==========================================================================
   ReWear – Theme Controller (Light / Dark Mode)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'rewear-theme';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);

    const icon = document.getElementById('rwThemeIcon');
    const btn = document.getElementById('rwThemeToggle');
    if (icon && btn) {
      if (theme === 'dark') {
        icon.className = 'bi bi-sun';
        btn.setAttribute('aria-label', 'Switch to light mode');
        btn.setAttribute('title', 'Switch to Light Mode');
      } else {
        icon.className = 'bi bi-moon-stars';
        btn.setAttribute('aria-label', 'Switch to dark mode');
        btn.setAttribute('title', 'Switch to Dark Mode');
      }
    }
  }

  function bindThemeToggle() {
    const saved = localStorage.getItem(STORAGE_KEY) || 'light';
    applyTheme(saved);

    const btn = document.getElementById('rwThemeToggle');
    if (btn && !btn.dataset.bound) {
      btn.dataset.bound = 'true';
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  }

  // Apply saved theme immediately to prevent flash
  const initialTheme = localStorage.getItem(STORAGE_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', initialTheme);

  document.addEventListener('rewear:navbar-ready', bindThemeToggle);
  document.addEventListener('DOMContentLoaded', bindThemeToggle);
})();
