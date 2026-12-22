# Angel Beauty salon — Website Demo

Static React + Vite + Tailwind CSS + React Router demo website built exclusively for **Angel Beauty salon - Pooja Pandya** (Women Only Salon, Thaltej, Ahmedabad).

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Edit All Salon Content in One File

All editable details live in [`src/data/salon.js`](./src/data/salon.js):
- Salon name, address, phone numbers, WhatsApp number, email placeholder, social links
- Opening hours & booking time slots
- Service categories, descriptions, durations, prices, and poster notes
- Seasonal offer posters & waxing combo tiers
- Team members (neutral monogram placeholders — replace with real portraits & bios)
- Verbatim Google Maps reviews & rating breakdown
- FAQ items, image paths, and demo sample bookings

## Demo Owner Portal

- Route: `/owner/login` → `/owner/dashboard`
- **Demo email:** `owner@angelsalon.demo`
- **Demo password:** `Angel@123`
- **Important:** This is client-side demo access only (not real security). New bookings created in the site are saved in `localStorage` in the same browser.
- **Payments:** Checkout is demo-only (`Demo payment — no money is charged`). No card or UPI details are collected.

## Deploying to Static Hosts

SPA deep-link routing is pre-configured:

- **Vercel:** [`vercel.json`](./vercel.json) rewrites all routes to `/index.html`.
  - Keep `base: '/'` in [`vite.config.js`](./vite.config.js).
- **Netlify:** [`public/_redirects`](./public/_redirects) serves `/index.html` with status `200`.
  - Keep `base: '/'` in [`vite.config.js`](./vite.config.js).
- **GitHub Pages:** [`public/404.html`](./public/404.html) saves the requested route in `sessionStorage` and redirects back to `index.html`, where `SpaRedirectHandler` restores it.
  - If deploying to a project subpath like `https://<user>.github.io/<repo>/`, update `base: '/<repo>/'` in [`vite.config.js`](./vite.config.js) before running `npm run build`.
  - If deploying to a custom domain or user root site (`https://<user>.github.io/`), keep `base: '/'`.

## Image Attribution

- **Google Maps photos** (real salon imagery):
  - `public/images/angel-beauty-salon-interior-maps-01.jpg`
  - `public/images/angel-beauty-salon-menu-hair-maps-01.jpg`
  - `public/images/angel-beauty-salon-menu-waxing-maps-01.jpg`
- **Sample images** (AI-generated mood visuals clearly labeled *Sample Image* on the site — replace with real salon photography when available):
  - `angel-beauty-salon-hero-editorial-01.jpg`
  - `angel-beauty-salon-hair-highlights-01.jpg`
  - `angel-beauty-salon-hair-spa-01.jpg`
  - `angel-beauty-salon-hair-updo-01.jpg`
  - `angel-beauty-salon-nanoplastia-01.jpg`
  - `angel-beauty-salon-makeup-occasion-01.jpg`
  - `angel-beauty-salon-skin-cleanup-01.jpg`
  - `angel-beauty-salon-waxing-care-01.jpg`
