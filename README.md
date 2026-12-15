# Bungata · Bunga Kita — Makassar Flower Gallery

> **Discover the beauty of South Sulawesi, one flower at a time.**

Bungata (Bunga Kita — *"our flowers"*) is a static, interactive botanical gallery
dedicated to flowers and plants associated with **Makassar City** and the
surrounding **South Sulawesi** region, Indonesia. It is built for local
communities, students and researchers, tourists, and anyone curious about
Indonesian flora.

Each entry weaves together three threads:

1. **Botanical information** — scientific names, physical characteristics, colours,
   fragrance and growing environments.
2. **Local identity** — local and common names, and reported growing areas.
3. **Cultural heritage** — traditional uses, cultural meanings and ceremonial
   associations, **clearly labelled** where evidence is thin.

---

## Features

- **Homepage** with a welcoming hero, tagline and explanation of "Bungata — Bunga Kita".
- **Interactive flower gallery** — consistent cards with real photographs, local
  name, scientific name, short description and an *Explore details* action.
- **Detail modal** for each species: botanical description, physical
  characteristics, flower colours, fragrance, growing environment, distribution,
  cultural significance, traditional/ceremonial use and cultural status.
- **Search** by local name, common name, scientific name, description or
  geographical area (live, debounced).
- **Filters** (multi-select, OR within a group, AND across groups):
  - **Colour** using Makassar terms — *Eja* (Red), *Pute* (White), *Kuning* (Yellow), Pink, Orange, Green, Other/Dark.
  - **Fragrance** — Strong / Moderate / Mild / Little or none.
  - **Cultural status** — Documented traditional use / Cultural association / General ornamental / Not yet verified.
  - **Reported growing area** — Makassar, Tamalate, Panakkukang, Biringkanaya, Manggala, Tamalanrea, Mariso, Mamajang, Rappocini, Tallo, Ujung Tanah, Gowa, Maros, Malino, Takalar, Galesong.
  - **Clear filters** button + empty-state with a reset action.
- **Image fallback system** — if a photograph fails to load, the card shows a
  clearly labelled fallback (flower name + retry button); the layout never breaks.
- **Original Bungata logo** (SVG) — a five-petal flower mark + wordmark,
  independent of any supplied reference photograph.
- **Subtle batik-inspired decoration** — only thin floral flourishes and small
  corner accents (SVG), never a dominant background or logo source.
- **Responsive** — desktop, tablet and mobile (hamburger nav, fluid grids,
  full-width buttons on narrow screens).
- **Accessible** — skip link, semantic landmarks, ARIA roles on the modal,
  keyboard-operable cards (Enter / Space), focus trap and Escape-to-close in the
  modal, visible focus rings, alt text on every photo.

---

## Technology

Plain, dependency-free front end — no build step, no framework, no bundler.

- **HTML5** semantic markup
- **CSS3** custom properties, grid, flexbox
- **Vanilla JavaScript (ES5-safe)** — no external libraries
- **SVG** logo, favicon and decorative motifs
- Google Fonts (Baloo 2 + Nunito) loaded via `<link>`

---

## Project structure

```
Bungata/
├── index.html                       # Single-page site
├── css/
│   └── style.css                    # All styling
├── js/
│   ├── flowers.js                   # Flower data + filter option definitions
│   └── main.js                      # Gallery, filters, modal, fallback, a11y
├── assets/
│   ├── images/
│   │   ├── hibiscus.jpg             # Hibiscus rosa-sinensis
│   │   ├── champaca.jpg             # Magnolia champaca
│   │   ├── jasmine.jpg              # Jasminum sambac
│   │   ├── ylang-ylang.jpg          # Cananga odorata
│   │   ├── black-orchid.jpg         # Coelogyne pandurata
│   │   └── palmyra-palm.jpg         # Borassus flabellifer
│   ├── logo/
│   │   ├── bungata-logo.svg         # Main wordmark logo
│   │   └── bungata-favicon.svg      # Favicon mark
│   └── batik-motifs/
│       ├── flourish.svg             # Subtle section separator
│       └── corner.svg               # Small corner accent
├── README.md                        # This file
└── LICENSES-AND-ATTRIBUTION.md      # Image credits & licensing notes
```

---

## Running the project locally

No server is required, but a local web server is **recommended** because some
browsers restrict `file://` loading of deferred scripts and images.

### Option A — double-click (simplest)
1. Unzip the archive.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).

### Option B — local static server (recommended)
From inside the unzipped `Bungata/` folder, run any one of:

```bash
# Python 3 (built in)
python3 -m http.server 8000

# Node (if you have it)
npx serve .

# PHP (if you have it)
php -S localhost:8000
```

Then visit **http://localhost:8000** in your browser.

---

## The six species in the catalogue

| Local name | Common name | Scientific name |
| --- | --- | --- |
| Bunga Eja | Hibiscus / Chinese Hibiscus | *Hibiscus rosa-sinensis* |
| Bunga Campaga | Yellow Champaca | *Magnolia champaca* |
| Bunga Pute | Arabian Jasmine | *Jasminum sambac* |
| Bunga Kenanga | Ylang-Ylang | *Cananga odorata* |
| Anggrek Hitam | Black Orchid | *Coelogyne pandurata* |
| Bunga Lontara / Siwalan | Palmyra Palm | *Borassus flabellifer* |

---

## Content accuracy & cultural sensitivity

This website represents the botanical and cultural identity of Makassar and
South Sulawesi. The following rules were applied while writing the content:

- **No invented facts.** Where reliable documentation could not be confirmed,
  entries are labelled *"Further research required"* or *"Not yet verified"*.
- **Makassar customs are not conflated with general Indonesian traditions.**
  Pan-Indonesian uses are stated as such; specific Makassar / South Sulawesi
  customs are flagged when they need primary-source verification.
- **Scientific names follow accepted botanical usage.** Local names are kept
  distinct from common Indonesian names.
- **Growing areas are research references**, not confirmed natural habitats for
  every species. Each entry states its *habitat type* (natural habitat /
  commonly cultivated / conservation collection).
- The **black orchid** (*Coelogyne pandurata*) entry explicitly distinguishes its
  confirmed native range (primarily Borneo, Sumatra, Malay Peninsula) from
  unverified Sulawesi reports, and warns against confusing it with other
  "black orchid" species.
- The **Palmyra palm** entry is presented as botanical heritage (a livelihood
  palm) rather than an ornamental flower, and keeps the botanical information
  about its flowers separate from the cultural significance of the palm as a
  whole.

See `LICENSES-AND-ATTRIBUTION.md` for image sources and licensing notes.

---

## Testing checklist

- [x] Homepage hero, tagline and "What is Bungata" section render.
- [x] Featured flowers section shows highlighted cards.
- [x] Gallery renders all six flower cards with real photographs.
- [x] Search filters live by name / scientific name / description / area.
- [x] Colour, fragrance, cultural-status and area filters all work (OR within
      a group, AND across groups).
- [x] "Clear filters" button resets every control.
- [x] Empty state appears with a reset button when nothing matches.
- [x] Clicking a card (or pressing Enter/Space on a focused card) opens the
      detail modal with the full profile.
- [x] Modal closes via the × button, the backdrop, or the Escape key.
- [x] Image fallback shows a labelled state with a Retry button when a photo
      fails to load.
- [x] Mobile hamburger navigation opens and closes; links close it.
- [x] Layout is responsive at desktop, tablet and mobile widths (375px
      viewport checked — no horizontal overflow).
- [x] Credits table lists source and licence note per flower.
- [x] No console errors; all asset paths resolve.

---

## Browser support

Modern evergreen browsers: Chrome / Edge 90+, Firefox 88+, Safari 14+.
Uses CSS custom properties, CSS grid, `aspect-ratio`, and the `:has()` selector
(for the checked-chip styling) — falls back gracefully on browsers without
`:has()` (the chip still toggles, just without the deep-green fill).
