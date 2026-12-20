import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Plus } from 'lucide-react';
import { SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { JewelleryPiece, MetalFinish } from '../types';

const MOMENTS = [
  { hour: 8, time: '08:00', label: 'Morning Silk', note: 'Soft window light & espresso at Café de Flore.', pieceIdx: 5 },
  { hour: 10, time: '10:00', label: 'Gallery Walk', note: 'Crisp north daylight across Palais Royal arches.', pieceIdx: 1 },
  { hour: 12, time: '12:00', label: 'Noon Brilliance', note: 'Highest sun unlocks pure D-colour diamond fire.', pieceIdx: 0 },
  { hour: 14, time: '14:00', label: 'Atelier Tea', note: 'Sculpted rose gold warm against pale cashmere.', pieceIdx: 3 },
  { hour: 16, time: '16:00', label: 'Golden Hour', note: 'Amber rays tracing every pavé contour.', pieceIdx: 6 },
  { hour: 18, time: '18:00', label: 'Aperitif Dusk', note: 'Candle-lit violet sky along the Seine.', pieceIdx: 2 },
  { hour: 20, time: '20:00', label: 'Salon Dinner', note: 'Fluid articulation catching every gesture.', pieceIdx: 4 },
  { hour: 22, time: '22:00', label: 'Opéra Gala', note: 'Twilight tanzanite blazing under chandeliers.', pieceIdx: 7 },
  { hour: 0, time: '00:00', label: 'Midnight Waltz', note: 'Pure moonlight on hall-of-mirrors facets.', pieceIdx: 8 },
  { hour: 2, time: '02:00', label: 'Last Champagne', note: 'Chandelier drops swaying into hush.', pieceIdx: 9 },
  { hour: 4, time: '04:00', label: 'Velvet Rest', note: 'Return to silk lining and quiet permanence.', pieceIdx: 0 },
  { hour: 6, time: '06:00', label: 'First Dawn', note: 'Wisteria mist and the promise of new light.', pieceIdx: 1 },
];

export function HourDial({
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
  const [selectedIdx, setSelectedIdx] = useState(2); // 12:00 noon default
  const dialRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  const current = MOMENTS[selectedIdx];
  const piece = pieces[current.pieceIdx % pieces.length];
  const handAngle = selectedIdx * 30; // 12 positions around 360°

  const pickFromPointer = (clientX: number, clientY: number) => {
    const rect = dialRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    // 0 deg = 12 o'clock (top)
    const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    const norm = (rawDeg + 360) % 360;
    const idx = Math.round(norm / 30) % 12;
    if (idx !== selectedIdx) {
      crystalAudio.hoverTick();
      setSelectedIdx(idx);
    }
  };

  return (
    <section
      id="hours"
      className="relative overflow-hidden bg-[#f6f2fa] py-24 md:py-32 border-t border-[#341a55]/10"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,198,240,0.45),transparent_68%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.34em] text-[#987236] uppercase">
              <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
              <span>The Day Edit · Dial</span>
            </div>
            <h2 className="font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light text-[#1b0d2e]">
              A jewel for
              <br />
              <span className="italic text-plum-velvet">every hour.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-[#614b78]">
              Drag or tap around the brushed-gold watch dial to glide through twenty-four
              hours of Parisian light — from morning silk to midnight opéra.
            </p>

            {/* Quick Step Controls */}
            <div className="mt-7 flex items-center gap-3">
              <button
                onClick={() => {
                  crystalAudio.clickFacet();
                  setSelectedIdx((i) => (i + 11) % 12);
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#341a55]/18 bg-white/80 text-sm text-[#1b0d2e] transition-all hover:border-[#c9a46b] hover:bg-[#1b0d2e] hover:text-[#f5e2b5]"
                aria-label="Previous hour"
              >
                ←
              </button>
              <span className="min-w-20 text-center font-mono text-[12px] font-medium tracking-[0.22em] text-[#341a55] tabular-nums">
                {current.time}
              </span>
              <button
                onClick={() => {
                  crystalAudio.clickFacet();
                  setSelectedIdx((i) => (i + 1) % 12);
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#341a55]/18 bg-white/80 text-sm text-[#1b0d2e] transition-all hover:border-[#c9a46b] hover:bg-[#1b0d2e] hover:text-[#f5e2b5]"
                aria-label="Next hour"
              >
                →
              </button>
            </div>
          </div>

          {/* Center Tactile Watch Dial */}
          <div className="flex items-center justify-center lg:col-span-4">
            <div
              ref={dialRef}
              onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                pickFromPointer(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (dragging.current) pickFromPointer(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                dragging.current = false;
              }}
              onMouseEnter={() => onCursor('TURN')}
              onMouseLeave={() => onCursor(null)}
              className="relative flex h-[310px] w-[310px] items-center justify-center rounded-full border border-[#341a55]/14 bg-gradient-to-br from-white via-[#f7f2fc] to-[#eae0f4] shadow-[0_32px_70px_-24px_rgba(36,16,64,0.22),inset_0_2px_12px_rgba(255,255,255,0.95)] select-none touch-none sm:h-[340px] sm:w-[340px]"
            >
              {/* Concentric hairline tracks */}
              <div className="pointer-events-none absolute inset-5 rounded-full border border-dashed border-[#c9a46b]/35" />
              <div className="pointer-events-none absolute inset-12 rounded-full border border-[#341a55]/8" />

              {/* 12 Hour Markers */}
              {MOMENTS.map((m, i) => {
                const a = ((i * 30 - 90) * Math.PI) / 180;
                const r = 132;
                const active = i === selectedIdx;
                return (
                  <button
                    key={m.time}
                    onClick={(e) => {
                      e.stopPropagation();
                      crystalAudio.clickFacet();
                      setSelectedIdx(i);
                    }}
                    style={{
                      left: `calc(50% + ${Math.cos(a) * r}px)`,
                      top: `calc(50% + ${Math.sin(a) * r}px)`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full font-mono text-[10px] transition-all duration-300 ${
                      active
                        ? 'flex h-8 w-8 items-center justify-center bg-[#1b0d2e] font-semibold text-[#f5e2b5] shadow-[0_6px_18px_rgba(27,13,46,0.35)]'
                        : 'p-1.5 text-[#614b78] hover:text-[#1b0d2e]'
                    }`}
                    aria-label={`${m.time} ${m.label}`}
                  >
                    {m.hour === 0 ? '24' : String(m.hour).padStart(2, '0')}
                  </button>
                );
              })}

              {/* Center Live Brass Watch Hand */}
              <motion.div
                animate={{ rotate: handAngle }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                className="pointer-events-none absolute h-full w-full"
              >
                <div className="absolute top-[50%] left-1/2 h-[106px] w-[1.5px] -translate-x-1/2 -translate-y-full origin-bottom bg-gradient-to-t from-[#1b0d2e] via-[#c9a46b] to-[#f5e2b5]">
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#1b0d2e] bg-[#f5e2b5]" />
                </div>
              </motion.div>

              {/* Center Miniature Portrait Medallion */}
              <div className="pointer-events-none relative z-10 h-28 w-28 overflow-hidden rounded-full border-2 border-white shadow-[0_14px_30px_rgba(27,13,46,0.22)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={piece.id + current.time}
                    src={piece.image}
                    alt={piece.name}
                    initial={{ opacity: 0, scale: 1.15 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Active Hour Card */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.article
                key={`${current.time}-${piece.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-[0.65rem] border border-white/85 bg-white/80 p-4 shadow-[0_28px_70px_-28px_rgba(36,16,64,0.22)] backdrop-blur-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-[7rem] rounded-b-[0.35rem] bg-[#ede6f5]">
                  <img
                    src={piece.image}
                    alt={piece.alt}
                    className="h-full w-full object-cover"
                  />
                  <span className="glass-pearl absolute top-3.5 left-3.5 rounded-full px-3 py-1 font-mono text-[9.5px] tracking-[0.2em] text-[#1b0d2e] uppercase">
                    {current.time} · {current.label}
                  </span>
                </div>

                <div className="px-1 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-3xl font-medium italic text-[#1b0d2e]">
                      {piece.name}
                    </h3>
                    <span className="font-display text-xl text-[#341a55] tabular-nums">
                      €{piece.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#614b78]">
                    {current.note}
                  </p>

                  <div className="mt-5 flex gap-2">
                    <button
                      onClick={() => {
                        crystalAudio.clickFacet();
                        onInspect(piece, piece.defaultMetal);
                      }}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#341a55]/18 bg-white py-2.5 text-[10px] font-medium tracking-[0.2em] text-[#1b0d2e] uppercase transition-colors hover:border-[#c9a46b]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Inspect
                    </button>
                    <button
                      onClick={() => {
                        crystalAudio.addToBag();
                        onAddToBag(piece, piece.defaultMetal);
                      }}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1b0d2e] py-2.5 text-[10px] font-medium tracking-[0.2em] text-[#f5e2b5] uppercase transition-colors hover:bg-[#341a55]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
