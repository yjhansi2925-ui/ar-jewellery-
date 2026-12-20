# CALYSSE — Maison de Haute Joaillerie (Web & Mobile App)

A luminous luxury jewellery e-commerce **Web storefront** and **interactive Mobile App boutique (installable PWA)** created for *The UI Challenge*.

## Highlights

- **Bespoke Lavender Silk & Champagne Gold Art Direction** — Pearl alabaster canvas, royal plum typography (`Cormorant Garamond` + `Plus Jakarta Sans`), veined marble podium imagery, and midnight amethyst editorial contrast sections.
- **Creative UI & 60fps Animations**
  - Silk curtain preloader with orbital ring & diamond star glyph
  - Ambient HTML5 diamond sparkle particle canvas
  - Cursor-reactive parallax floating hero frames & scroll depth
  - Sweeping elliptical SVG orbit animation framing oversized italic serif typography
  - 3D perspective tilt product cards with dynamic specular light sheen & live metal swatch warmth switching
  - Spring-animated `layoutId` category filters, Midnight Nocturne chapter spotlight, sticky savoir-faire storytelling, and hairline press quote switcher
- **Interactive Web Storefront + Mobile App Studio**
  - Switch instantly between **Web** and **App** modes from the floating pill navbar
  - Interactive **iPhone Studio Preview** with `Pearl Light` / `Midnight Amethyst` theme toggle, fullscreen app mode, 5 live screens (`Discover`, `Collections`, `Product Story`, `Concierge`, `Bag`), and synced bag/wishlist
  - Installable **Progressive Web App (PWA)** (`manifest.json`, SVG icon, `sw.js`) with native mobile bottom tab bar on phones
- **Rich Boutique Interactions** (client-side UI showcase)
  - Quick View drawer with **1.65× hover magnifier zoom**, metal & size selectors, and **live velvet-box engraving preview**
  - Shopping Bag drawer with quantity steppers, silk card gift note, live currency switcher (`USD` / `EUR` / `INR`), and simulated confirmation
  - Wishlist curation, Search overlay, and Private Salon booking modal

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
