/* ==========================================================================
   ReWear – About Page Interactive Storytelling & Animations
   ========================================================================== */

(function () {
  function initStoryThread() {
    const path = document.getElementById('rwStoryThreadPath');
    if (!path) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      path.classList.add('is-drawn');
      return;
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              path.classList.add('is-drawn');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      obs.observe(path);
    } else {
      path.classList.add('is-drawn');
    }
  }

  function initExperienceStrip() {
    const items = document.querySelectorAll('.rw-exp-item');
    if (!items.length) return;

    items.forEach((item) => {
      item.addEventListener('click', () => {
        const wasActive = item.classList.contains('is-active');
        items.forEach((el) => el.classList.remove('is-active'));
        if (!wasActive) {
          item.classList.add('is-active');
        }
      });

      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });
  }

  function handleImageFallbacks() {
    document.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', function () {
        this.classList.add('rw-img-broken');
      });
    });
  }

  function init() {
    initStoryThread();
    initExperienceStrip();
    handleImageFallbacks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
