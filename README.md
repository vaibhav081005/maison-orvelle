# Maison Orvélle — Haute Joaillerie · Paris

**Live Demo:** [maison-orvelle-three.vercel.app](https://maison-orvelle-three.vercel.app/)  
**Repository:** [github.com/vaibhav081005/maison-orvelle](https://github.com/vaibhav081005/maison-orvelle)

An ultra-modernist luxury jewellery e-commerce UI & animation showcase crafted for **The UI Challenge**. Built around a luminous pearl-lavender silk, Carrara marble, deep royal-plum, champagne-gold, and nocturnal amethyst palette with bespoke campaign visuals and real-time 60fps interactive showcases.

## Signature Features & Animations

- **Velvet Curtain Preloader** — SVG diamond crest line-drawing, rotating sparkle compass, and smooth upward clip-path reveal.
- **Custom Diamond Reticle & Dust Wake** — Spring-lagged orbital reticle with contextual labels (`INSPECT`, `LIGHT`, `SPIN`, `DRAG`, `UNBOX`) plus a lightweight `<canvas>` diamond-dust cursor trail.
- **Interactive Hero & Lighting Mood Switcher** — Scroll-linked parallax layers, swaying pear-cut pendant, draggable miniature 3D crystal crest, orbital ellipses, architectural hairline grid, and live **Morning Pearl / Lavender Dusk / Velvet Nocturne** lighting modes.
- **Real-Time 3D Brilliant-Cut Diamond (`<canvas>`)** — Zero-dependency 3D projection engine with z-sorting, specular reflections, violet/gold chromatic dispersion, starburst flares, and drag-to-orbit momentum synced to the light angle slider.
- **Blueprint X-Ray → Brilliance Split Curtain** — Interactive draggable vertical divider slicing between CAD/X-ray blueprint overlays and final haute joaillerie photography.
- **Pinned Vertical-to-Horizontal Grand Runway** — Scroll-driven exhibition runway featuring five numbered, arch-topped archive vitrines (`I`–`V`) with counter-parallax typography and a hairline progress indicator.
- **3D-Tilt Arched Collection Vitrines** — `layoutId` pill category filters, pointer-tracking glare sweeps, live metal finish swatches, sparkle-burst wishlist hearts, and hover quick actions.
- **Scroll-Illuminated Manifesto & Velocity-Skew Marquee** — Word-by-word scroll-linked opacity reveal and kinetic `useVelocity` marquee tilt.
- **Atelier Timeline & Editorial Lookbook Hotspots** — Interactive 4-stage Place Vendôme loupe crosshair and pulsing golden star pins aligned directly on the editorial silhouette.
- **Interactive 3D Velvet Coffret Reveal** — Customize velvet shade, nested creation, embossed gold-foil monogram, and card inscription, then click to hinge open the 3D lid with silk satin lining and a golden sparkle burst.
- **Opt-In Crystal Sound Engine** — Zero-dependency Web Audio API glass-harp synthesizer (muted by default; toggle in bottom-left pill).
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
