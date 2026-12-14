# ReWear – Clothing Rental & Resale Marketplace

**Tagline:** *Wear More. Waste Less.*

An editorial, gender-neutral sustainable fashion rental and resale marketplace built with **HTML5, CSS3, Vanilla JavaScript, and Bootstrap 5**.

## Planned Project Structure

```
ReWear/
├── index.html                  # Home Page (Implemented)
├── components/
│   ├── navbar.js               # Reusable Navbar Component
│   └── footer.js               # Reusable Footer Component
├── assets/
│   ├── css/
│   │   ├── style.css           # Design system tokens, typography, buttons, sections
│   │   ├── navbar.css          # Navbar & mobile drawer styles
│   │   ├── footer.css          # Curved footer & newsletter styles
│   │   ├── animations.css      # Keyframes, scroll reveals, reduced-motion support
│   │   └── responsive.css      # Breakpoints (320px to 1920px+)
│   ├── js/
│   │   ├── main.js             # Featured picks & quick-view modal
│   │   ├── theme.js            # Light / Dark mode toggle + persistence
│   │   ├── direction.js        # LTR / RTL toggle + persistence
│   │   └── animations.js       # IntersectionObserver & subtle parallax
│   └── images/
│       └── image-fallbacks.css # Graceful fallback surfaces
└── pages/                      # Planned upcoming pages
```

## Key Features Implemented on Home Page
- **Brand Color System:** Cream (`#F6F0E5`), Beige (`#DCCDB8`), Pista Green (`#B8CBA5`), Sage Green (`#71866A`), Deep Olive (`#3D4939`), Warm Charcoal (`#403C35`).
- **Editorial Typography:** Playfair Display headings + DM Sans UI & body copy.
- **Reusable Components:** `navbar.js` and `footer.js` support `data-root` relative path resolution for future `/pages/*.html` files.
- **Theme & Direction Controls:** Working Light/Dark mode and LTR/RTL toggles persisted in `localStorage`.
- **Responsive Design:** Thoughtfully adapted layouts from 320px mobile up to 1920px+ desktops.
