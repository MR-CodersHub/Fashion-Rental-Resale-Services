/* ==========================================================================
   ReWear – Fabric-Inspired Editorial Animations
   Handles fabric-mask reveals, sequential principles, and subtle fabric drift
   ========================================================================== */

(function () {
  function initFabricAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fabricEls = document.querySelectorAll('.rw-fabric-reveal, .rw-phil-principle');

    if (prefersReducedMotion) {
      fabricEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.14,
          rootMargin: '0px 0px -30px 0px'
        }
      );

      fabricEls.forEach((el) => observer.observe(el));
    } else {
      fabricEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFabricAnimations);
  } else {
    initFabricAnimations();
  }
})();
