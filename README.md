# AR — Maison de Haute Joaillerie (Web & Mobile App)

A luminous luxury jewellery e-commerce **Web storefront** and **interactive Mobile App boutique (installable PWA)** with a scalable 24-category catalogue, full Product Details Page, advanced filtering, and live cart/wishlist flows.

## Highlights

- **Bespoke Lavender Silk & Champagne Gold Art Direction** — Pearl alabaster canvas, royal plum typography (`Cormorant Garamond` + `Plus Jakarta Sans`), sculpted `AR` SVG crest, bespoke editorial muse photography, and midnight amethyst contrast sections.
- **Scalable 24-Category Luxury Collection + Imitation Edition** — **39 Fine Jewellery** creations + **12 transparently labeled Real-Look Imitation Edition** twins (1-gram gold plated, American Diamond CZ, antique matte temple collars) plus **Unlimited Vault** endless generation and the **Add Unlimited Jewellery** studio modal (upload photo, URL, or preset).
- **Spot The Real — Fine vs Imitation Lab** — interactive side-by-side comparison and eye-score challenge pairing fine heirlooms against their visually matched imitation twins, with clear `Fine Jewellery` vs `Imitation Edition` seals on cards, detail pages, quick view, and shopping bag.
- **Advanced Shopping & Discovery**
  - Live search, 24-category & group filters, Material multi-filter, Max Price range slider with presets
  - Sort by Featured, Popularity, Price (Low → High / High → Low), Rating, New Arrivals, and Highest Discount
  - Highlight tabs: `New Arrivals`, `Best Sellers`, `Trending`
  - Progress **gold scroll bar** & floating chapter rail (`ScrollProgressGold`)
  - Interactive **Bespoke Atelier Lab** — customize Bangles, Rings, Chokers, or Gala Drops live (metal finish, gemstone, prestige tier slider, fit size, live engraving, multi-currency valuation, and add directly to bag!)
  - **Complete the Look Suite Stylist** — occasion-paired 4-piece ensembles (*Royal Bridal*, *Parisian Soirée*, *Modern Everyday*) with 10% Suite Privilege savings and one-click add-all-to-bag
  - Progressive **Load More** pagination & optional **Auto-Load** infinite scroll backed by a DB-ready `ProductDataAdapter` (`src/data/productRepository.ts`) with deduplication
- **Full Product Details Page & Quick View**
  - Breadcrumb navigation, image gallery with **1.72× hover magnifier zoom**, SKU, ratings & reviews, availability badge, savings callout, metal/colour/size selectors, live velvet-box engraving preview, quantity stepper, tabbed Description / Specs / Delivery panels, and 4 Related Creations
- **Shopping Bag, Wishlist & Multi-Currency**
  - Persistent `localStorage` wishlist & shopping bag with quantity steppers, catalog savings, promo code `AR10` (extra 10% off), insured shipping calculation, silk card gift note, and **20-currency live switcher** (`USD`, `INR`, `EUR`, `GBP`, `AED`, and more)
- **Interactive Web Storefront + Mobile App Studio**
  - Switch instantly between **Web** and **App** modes from the floating pill navbar
  - Interactive **iPhone Studio Preview** with `Pearl Light` / `Midnight Amethyst` theme toggle, fullscreen app mode, 5 live screens, and synced bag/wishlist
  - Installable **Progressive Web App (PWA)** (`manifest.json`, SVG icon, `sw.js` cache `ar-pwa-v12`) with mobile bottom navigation bar

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

This repository includes turnkey deployment configs for:
- **GitHub Pages**: Push to `main` and enable *Settings → Pages → Source: GitHub Actions* (`.github/workflows/deploy.yml`).
- **Vercel**: Import the repo in Vercel (uses `vercel.json`).
- **Netlify**: Import the repo in Netlify (uses `netlify.toml`).
