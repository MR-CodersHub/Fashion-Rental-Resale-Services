/* ==========================================================================
   ReWear – Direction Controller (LTR / RTL)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'rewear-dir';

  function applyDirection(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem(STORAGE_KEY, dir);

    const btn = document.getElementById('rwDirToggle');
    if (btn) {
      btn.textContent = dir.toUpperCase();
      btn.setAttribute('aria-label', `Current direction ${dir.toUpperCase()}. Click to switch.`);
    }
  }

  function bindDirToggle() {
    const saved = localStorage.getItem(STORAGE_KEY) || 'ltr';
    applyDirection(saved);

    const btn = document.getElementById('rwDirToggle');
    if (btn && !btn.dataset.bound) {
      btn.dataset.bound = 'true';
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('dir') || 'ltr';
        applyDirection(current === 'rtl' ? 'ltr' : 'rtl');
      });
    }
  }

  const initialDir = localStorage.getItem(STORAGE_KEY) || 'ltr';
  document.documentElement.setAttribute('dir', initialDir);

  document.addEventListener('rewear:navbar-ready', bindDirToggle);
  document.addEventListener('DOMContentLoaded', bindDirToggle);
})();
