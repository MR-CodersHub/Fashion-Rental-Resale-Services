/* ==========================================================================
   ReWear – Reusable Footer Component
   Injected into #rewear-footer across all pages
   ========================================================================== */

(function () {
  function initFooter() {
    const mount = document.getElementById('rewear-footer');
    if (!mount) return;

    const root = mount.getAttribute('data-root') || './';
    const year = new Date().getFullYear();

    mount.innerHTML = `
      <footer class="rw-footer-wrap">
        <div class="rw-footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
            <path d="M0,48 L0,24 C240,48 480,0 720,22 C960,44 1200,4 1440,26 L1440,48 Z"></path>
          </svg>
        </div>

        <div class="container rw-footer">
          <div class="row g-4 g-lg-5">
            <div class="col-lg-4">
              <a href="${root}index.html" class="rw-footer__brand d-inline-flex align-items-center gap-2">
                <img src="${root}assets/images/logo.png" alt="" width="36" height="36" style="border-radius:50%;object-fit:cover;" />
                <span>ReWear</span>
              </a>
              <p class="rw-footer__tagline">Wear More. Waste Less.</p>
              <p class="rw-footer__intro">
                A thoughtful fashion marketplace where you can rent, discover, and resell clothing.
              </p>
              <div class="rw-footer__socials" aria-label="Social Media Links">
                <a href="#instagram" class="rw-social-btn" aria-label="ReWear on Instagram"><i class="bi bi-instagram"></i></a>
                <a href="#pinterest" class="rw-social-btn" aria-label="ReWear on Pinterest"><i class="bi bi-pinterest"></i></a>
                <a href="#twitter" class="rw-social-btn" aria-label="ReWear on X"><i class="bi bi-twitter-x"></i></a>
                <a href="#youtube" class="rw-social-btn" aria-label="ReWear on YouTube"><i class="bi bi-youtube"></i></a>
              </div>
            </div>

            <div class="col-6 col-md-4 col-lg-2">
              <h3 class="rw-footer__heading">Explore</h3>
              <ul class="rw-footer__list">
                <li><a href="${root}index.html" class="rw-footer__link">Home</a></li>
                <li><a href="${root}pages/about.html" class="rw-footer__link">About</a></li>
                <li><a href="${root}pages/collection.html" class="rw-footer__link">Clothing Collection</a></li>
                <li><a href="${root}pages/rental.html" class="rw-footer__link">Rental Marketplace</a></li>
                <li><a href="${root}pages/resale.html" class="rw-footer__link">Resale Marketplace</a></li>
              </ul>
            </div>

            <div class="col-6 col-md-4 col-lg-3">
              <h3 class="rw-footer__heading">Information</h3>
              <ul class="rw-footer__list">
                <li><a href="${root}pages/how-it-works.html" class="rw-footer__link">How It Works</a></li>
                <li><a href="${root}pages/contact.html" class="rw-footer__link">Contact</a></li>
                <li><a href="${root}pages/how-it-works.html#faqs" class="rw-footer__link">FAQs</a></li>
                <li><a href="${root}pages/rental.html#guidelines" class="rw-footer__link">Rental Guidelines</a></li>
                <li><a href="${root}pages/resale.html#guidelines" class="rw-footer__link">Resale Guidelines</a></li>
              </ul>
            </div>

            <div class="col-md-4 col-lg-3">
              <h3 class="rw-footer__heading">Contact</h3>
              <ul class="rw-footer__list">
                <li><a href="mailto:hello@rewear.in" class="rw-footer__link">hello@rewear.in</a></li>
                <li><a href="tel:+919820000000" class="rw-footer__link">+91 98200 00000</a></li>
                <li><span class="rw-footer__link" style="opacity:0.75;">Mumbai • Bengaluru • New Delhi</span></li>
              </ul>
            </div>
          </div>

          <div class="rw-newsletter-card">
            <div class="row align-items-center g-3">
              <div class="col-lg-5">
                <h4 class="h5 mb-1 text-white font-display">Join the Circular Wardrobe</h4>
                <p class="mb-0 small" style="color: var(--rw-beige);">
                  Receive curated style edits, new rental drops, and resale highlights.
                </p>
              </div>
              <div class="col-lg-7">
                <form class="rw-newsletter-form" id="rwNewsletterForm" novalidate>
                  <label for="rwNewsletterEmail" class="visually-hidden">Email address</label>
                  <input
                    type="email"
                    id="rwNewsletterEmail"
                    class="rw-newsletter-input"
                    placeholder="Enter your email address"
                    required
                  />
                  <button type="submit" class="rw-btn rw-btn--light">
                    <span>Subscribe</span>
                    <span class="rw-btn__icon" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>
                  </button>
                </form>
                <div class="rw-newsletter-feedback" id="rwNewsletterFeedback" role="status" aria-live="polite"></div>
              </div>
            </div>
          </div>

          <div class="rw-footer__bottom">
            <p class="mb-0">&copy; ${year} ReWear. Wear More. Waste Less.</p>
            <div class="rw-footer__legal">
              <a href="${root}pages/contact.html#privacy" class="rw-footer__link">Privacy Policy</a>
              <a href="${root}pages/contact.html#terms" class="rw-footer__link">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    // Newsletter validation & demo state
    const form = document.getElementById('rwNewsletterForm');
    const emailInput = document.getElementById('rwNewsletterEmail');
    const feedback = document.getElementById('rwNewsletterFeedback');

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
          feedback.textContent = 'Please enter a valid email address.';
          feedback.className = 'rw-newsletter-feedback is-error';
          emailInput.focus();
          return;
        }

        feedback.textContent = 'Thank you for subscribing to the ReWear editorial list.';
        feedback.className = 'rw-newsletter-feedback is-success';
        form.reset();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFooter);
  } else {
    initFooter();
  }
})();
