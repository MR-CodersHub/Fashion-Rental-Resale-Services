/* ==========================================================================
   ReWear – Scroll Reveal & Subtle Parallax Animations
   ========================================================================== */

(function () {
  function initAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = document.querySelectorAll('.rw-reveal, .rw-reveal-scale');

    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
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
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px'
        }
      );

      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Subtle scroll parallax on desktop for background shapes
    const parallaxEls = document.querySelectorAll('.rw-parallax');
    if (parallaxEls.length > 0 && window.innerWidth >= 992) {
      let ticking = false;
      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            window.requestAnimationFrame(() => {
              const scrollY = window.scrollY;
              parallaxEls.forEach((el) => {
                const speed = parseFloat(el.getAttribute('data-speed') || '0.08');
                el.style.transform = `translate3d(0, ${Math.round(scrollY * speed)}px, 0)`;
              });
              ticking = false;
            });
            ticking = true;
          }
        },
        { passive: true }
      );
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
  } else {
    initAnimations();
  }
})();
