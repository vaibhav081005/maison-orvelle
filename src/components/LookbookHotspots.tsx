import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Plus, Sparkles } from 'lucide-react';
import { CAMPAIGN_MEDIA, LOOKBOOK_HOTSPOTS } from '../data/catalogue';
import { SparkleStar } from './BrandMark';
import type { JewelleryPiece, MetalFinish } from '../types';

export function LookbookHotspots({
  pieces,
  onInspect,
  onAddToBag,
  onCursor,
}: {
  pieces: JewelleryPiece[];
  onInspect: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onAddToBag: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onCursor: (label: string | null) => void;
}) {
  const [selectedSpotId, setSelectedSpotId] = useState(LOOKBOOK_HOTSPOTS[1].id);
  const activeSpot =
    LOOKBOOK_HOTSPOTS.find((h) => h.id === selectedSpotId) || LOOKBOOK_HOTSPOTS[0];
  const activePiece = pieces.find((p) => p.id === activeSpot.pieceId);

  return (
    <section
      id="lookbook"
      className="relative overflow-hidden bg-gradient-to-b from-[#fbf9fd] to-[#efe7f8] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5 text-[10px] font-medium tracking-[0.34em] text-[#987236] uppercase">
              <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
              <span>Chapter VI · Editorial Silhouette</span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.7rem)] leading-[0.96] font-light text-[#1b0d2e]">
              Worn in <span className="italic text-plum-velvet">Soft Light</span>
            </h2>
          </div>

          <p className="flex items-center gap-2 text-[12px] tracking-[0.14em] text-[#614b78]">
            <Sparkles className="h-3.5 w-3.5 text-[#c9a46b]" />
            Select the pulsing golden stars to discover each creation worn below.
          </p>
        </div>

        {/* Full-Width Lookbook Hotspot Stage */}
        <div className="relative overflow-hidden rounded-[2.4rem] border border-white/85 bg-white p-2.5 shadow-[0_40px_100px_-34px_rgba(36,16,64,0.28)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.95rem]">
            <img
              src={CAMPAIGN_MEDIA.lookbook}
              alt="Editorial woman draped in pale lilac silk wearing Orvélle diamond pendant, drop earrings, and solitaire ring"
              className="h-full w-full object-cover"
            />

            {/* Soft luxury edge vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1b0d2e]/35 via-transparent to-transparent" />

            {/* Interactive Pulsing Hotspots */}
            {LOOKBOOK_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === selectedSpotId;
              return (
                <button
                  key={spot.id}
                  onClick={() => setSelectedSpotId(spot.id)}
                  onMouseEnter={() => {
                    setSelectedSpotId(spot.id);
                    onCursor('VIEW');
                  }}
                  onMouseLeave={() => onCursor(null)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`Inspect ${spot.label}`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                >
                  <span className="animate-hotspot-ping absolute inset-0 rounded-full bg-[#f5e2b5]" />
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'scale-[1.15] border-[#f5e2b5] bg-[#1b0d2e] text-[#f5e2b5] shadow-[0_0_24px_rgba(245,226,181,0.75)]'
                        : 'border-white bg-white/85 text-[#1b0d2e] hover:scale-110'
                    }`}
                  >
                    <SparkleStar className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}

            {/* Floating Active Piece Frosted Card (Desktop Corner) */}
            <AnimatePresence mode="wait">
              {activePiece && (
                <motion.div
                  key={activePiece.id}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-pearl absolute right-5 bottom-5 hidden w-[320px] overflow-hidden rounded-[1.8rem] p-3 md:block"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={activePiece.image}
                      alt={activePiece.alt}
                      className="h-20 w-20 rounded-2xl object-cover shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] tracking-[0.22em] text-[#987236] uppercase">
                        In This Look · {activePiece.code}
                      </p>
                      <h3 className="font-display truncate text-xl font-medium italic text-[#1b0d2e]">
                        {activePiece.name}
                      </h3>
                      <p className="font-display text-base font-medium text-[#341a55] tabular-nums">
                        €{activePiece.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => onInspect(activePiece, activePiece.defaultMetal)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#341a55]/15 bg-white/80 py-2 text-[9.5px] font-medium tracking-[0.18em] text-[#1b0d2e] uppercase transition-colors hover:bg-white"
                    >
                      <Eye className="h-3 w-3" />
                      Inspect
                    </button>
                    <button
                      onClick={() => onAddToBag(activePiece, activePiece.defaultMetal)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1b0d2e] py-2 text-[9.5px] font-medium tracking-[0.18em] text-[#fbf9fd] uppercase transition-colors hover:bg-[#341a55]"
                    >
                      <Plus className="h-3 w-3" />
                      Add to Bag
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Quick Selector Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {LOOKBOOK_HOTSPOTS.map((spot, idx) => {
            const piece = pieces.find((p) => p.id === spot.pieceId);
            if (!piece) return null;
            const active = spot.id === selectedSpotId;
            return (
              <button
                key={spot.id}
                onClick={() => setSelectedSpotId(spot.id)}
                className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-[10.5px] tracking-[0.18em] uppercase transition-all ${
                  active
                    ? 'border-[#1b0d2e] bg-[#1b0d2e] text-[#fbf9fd]'
                    : 'border-[#341a55]/15 bg-white/70 text-[#341a55] hover:border-[#c9a46b]'
                }`}
              >
                <span className="text-[#c9a46b]">0{idx + 1}</span>
                <span>{piece.name}</span>
                <span className="hidden opacity-75 sm:inline">
                  · €{piece.price.toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
