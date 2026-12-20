# OBJECT // 00 — Dark Artisanal Atelier

Bilingual (`RU / EN`) avant-garde clothing brand e-commerce storefront designed in the **Dark Artisanal Lab** aesthetic (inspired by Isaac Sellam Experience, Boris Bidjan Saberi, Rick Owens, and Balenciaga).

## Key Features
- **Design System**: Deep obsidian & graphite palette (`#0B0B0B`, `#151515`, `#040404`), strict `0px` corners, `1px solid #282828` architectural hairlines, rare oxide-red (`#C92A2A`) status accents, `Saira + Jura` (Latin + squared Cyrillic) and `IBM Plex Mono` typography.
- **Inaugural Collection (`FW26 // MONO-00`)**: 10 garments across two lines (`OBJECT // 00` mainline & `00 // RAW` diffusion) with bespoke studio photography, engraved metallic plaque logo, measurements table (`cm`), and HS customs classification codes.
- **Editorial Interactions & Motion (Framer Motion)**:
  - Monochrome macro horsehide hero with scroll parallax & `SCROLL DOWN` trigger
  - Isaac Sellam-style horizontal hover photo scrubbing with segmented top progress bar
  - Asymmetric `2×2` product + tall brutalist lookbook split
  - Interactive `LAB` material & process switcher
  - Catalog `2 / 3 / 4` column density toggle + Rick Owens `SILHOUETTE` mode
- **Cart & International Country-Based Ordering**:
  - 12 countries (`RU`, `FR`, `DE`, `IT`, `US`, `GB`, `SG`, `JP`, `CH`, `AE`, `KZ`, `KR`) with automatic currency conversion (`RUB`, `EUR`, `USD`, `GBP`, `SGD`, `JPY`, `CHF`, `AED`, `KZT`, `KRW`)
  - Live server-side DDP / DDU (DAP) / EU VAT customs & shipping calculation (`/api/shipping/quote`)
  - Adaptive country address fields, phone prefixes, regional payment options (`MIR / SBP`, `Visa/MC/Amex`, `Apple Pay`, `SEPA`, `SWIFT`)
  - Promo codes (`ARCHIVE10`, `LAB00`), persistent order registration (`/api/orders`), Commercial Invoice confirmation, and Order Tracking lookup (`/api/orders/:orderNumber`).

## Instant Standalone Preview (No Setup Required)

Download or open [`preview.html`](./preview.html) directly in any browser (Zen, Chrome, Safari, Firefox) — it is a completely self-contained single-file build with all styles, Framer Motion animations, RU/EN localization, embedded collection photography, cart, and 12-country DDP/DDU checkout working offline.

## Local Setup & Run

```bash
# Install dependencies (Node.js 20+ or Bun)
npm install
# or: bun install

# Build production frontend bundle
npm run build

# Start production server (serves frontend + REST API on http://localhost:8080)
npm start
```

For development with hot reload:
```bash
# Terminal 1: API server on port 8080
node server.js

# Terminal 2: Vite dev server on port 5173 (proxies /api to 8080)
npm run dev
```

## Reference Research
Design analysis of the 4 reference fashion sites and extracted design tokens are saved in:
- `docs/reference-analysis.md`
- `docs/design-system-tokens.json`
