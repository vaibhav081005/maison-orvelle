# Maison Orvélle — Haute Joaillerie · Paris

**Live Demo:** [maison-orvelle-three.vercel.app](https://maison-orvelle-three.vercel.app/)  
**Repository:** [github.com/vaibhav081005/maison-orvelle](https://github.com/vaibhav081005/maison-orvelle)

An ultra-modernist luxury jewellery e-commerce UI & animation showcase crafted for **The UI Challenge**. Built around a luminous pearl-lavender silk, Carrara marble, deep royal-plum, champagne-gold, and nocturnal amethyst palette with bespoke campaign visuals and real-time 60fps interactive showcases.

## Signature Features & Animations

- **Velvet Curtain Preloader** — SVG diamond crest line-drawing, rotating sparkle compass, and smooth upward clip-path reveal.
- **Full-Bleed Campaign Hero & Scroll-Zoom Dive** — Seamless edge-blended macro solitaire hero with scroll-linked zoom dive, draggable miniature 3D crystal crest, masked kinetic headline reveal, and **Pearl / Dusk / Nocturne** lighting modes.
- **Interactive 12-Hour Light Dial** — Drag or tap around a brushed-gold watch dial with a spring-animated hand to explore matched Parisian creations for every hour from dawn to midnight.
- **Real-Time 3D Brilliant-Cut Diamond (`<canvas>`)** — Zero-dependency 3D projection engine with z-sorting, specular reflections, violet/gold chromatic dispersion, starburst flares, and drag-to-orbit momentum synced to the light angle slider.
- **Blueprint X-Ray → Brilliance Split Curtain** — Interactive draggable vertical divider slicing between CAD/X-ray blueprint overlays and final haute joaillerie photography.
- **Pinned Vertical-to-Horizontal Grand Runway** — Scroll-driven exhibition runway featuring five numbered, arch-topped archive vitrines (`I`–`V`) with counter-parallax typography and a hairline progress indicator.
- **Swipeable Physics Card Deck ("Find Your Obsession")** — Drag-right-to-acquire / drag-left-to-skip stacked deck with spring tilt, glowing velvet stamps, keyboard arrow support, and animated demo wobble.
- **Engraved Hallmark & Provenance Medallion** — Rotating SVG gold-and-amethyst assay coin (`18K · 750` / `950 · PT`) with live animated alloy composition bar.
- **Fanned Solstice Edit Carousel** — Curved radial arc of haute-joaillerie salon cards with click-to-focus depth choreography.
- **3D-Tilt Arched Collection Vitrines** — `layoutId` pill category filters, pointer-tracking glare sweeps, live metal finish swatches, sparkle-burst wishlist hearts, and hover quick actions.
- **Atelier Timeline & Editorial Lookbook Hotspots** — Interactive 4-stage Place Vendôme loupe crosshair and pulsing golden star pins aligned directly on the editorial silhouette.
- **Interactive 3D Velvet Coffret Reveal** — Customize velvet shade, nested creation, embossed gold-foil monogram, and card inscription, then click to hinge open the 3D lid with silk satin lining and a golden sparkle burst.
- **Kinetic Liquid-Wave Wordmark & Debossed Gold-Inlay Footer** — Per-letter spring wave on `Heirloom`, plus a physically debossed SVG marble letterpress `Orvélle` footer signature revealing molten champagne-gold and royal-amethyst inlay under the cursor spotlight.
- **Custom Diamond Reticle, Dust Wake & Crystal Sound Engine** — Spring-lagged orbital reticle, `<canvas>` starlight cursor trail, and opt-in Web Audio API glass-harp synthesizer (muted by default).
- **Atelier Quick-View 2.3× Optical Loupe & Drawers** — Interactive cursor-following magnifier, metal/size/engraving controls, Velvet Bag drawer, Wishlist drawer, and instant Search overlay with `Escape` dismissal.

## Tech Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion 12** (scroll choreography, spring physics, `layoutId`, `AnimatePresence`)
- **HTML5 Canvas** (3D diamond projection, silk caustic ribbons, diamond-dust cursor trail)
- **Web Audio API** (procedural crystal soundscape)
- **Lucide React** (minimal hairline icons)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Notes

- All 12 studio and editorial jewellery campaign visuals are bundled locally inside `src/assets/` — zero external hotlinks or broken images.
- Pure UI & animation showcase; checkout and newsletter submission display client-side preview states only.
