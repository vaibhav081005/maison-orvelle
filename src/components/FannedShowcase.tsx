import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { JewelleryPiece, MetalFinish } from '../types';

export function FannedShowcase({
  pieces,
  onInspect,
  onCursor,
}: {
  pieces: JewelleryPiece[];
  onInspect: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onCursor: (label: string | null) => void;
}) {
  const items = pieces.slice(0, 7);
  const [centerIdx, setCenterIdx] = useState(3);
  const active = items[centerIdx];

  return (
    <section
      id="solstice"
      className="relative overflow-hidden bg-gradient-to-b from-[#f1e9f8] via-[#e8def4] to-[#fbf9fd] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 text-center md:px-12">
        <div className="mb-3 flex items-center justify-center gap-2.5 font-mono text-[10px] tracking-[0.34em] text-[#987236] uppercase">
          <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
          <span>Private Gifting Season</span>
          <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
        </div>
        <h2 className="font-display text-[clamp(2.8rem,5.8vw,5.2rem)] leading-[0.94] font-light text-[#1b0d2e]">
          The <span className="italic text-plum-velvet">Solstice</span> Edit
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[13.5px] text-[#614b78]">
          Click any fanned salon card to bring it center stage, accompanied by complimentary
          24k gold-foil monogramming.
        </p>

        {/* Curved Fanned Card Arc Stage */}
        <div className="relative mx-auto mt-14 flex h-[390px] w-full max-w-[1040px] items-center justify-center overflow-hidden sm:h-[430px] sm:overflow-visible">
          {items.map((piece, idx) => {
            const offset = idx - centerIdx;
            const abs = Math.abs(offset);
            if (abs > 3) return null;

            const isCenter = offset === 0;
            const x = offset * 138;
            const y = abs * abs * 16;
            const rot = offset * 8.5;
            const scale = isCenter ? 1.06 : Math.max(0.74, 1 - abs * 0.09);

            return (
              <motion.button
                key={piece.id}
                onClick={() => {
                  crystalAudio.clickFacet();
                  if (isCenter) onInspect(piece, piece.defaultMetal);
                  else setCenterIdx(idx);
                }}
                onMouseEnter={() => {
                  crystalAudio.hoverTick();
                  onCursor(isCenter ? 'INSPECT' : 'FOCUS');
                }}
                onMouseLeave={() => onCursor(null)}
                animate={{
                  x,
                  y,
                  rotate: rot,
                  scale,
                  opacity: isCenter ? 1 : Math.max(0.45, 1 - abs * 0.2),
                }}
                transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                style={{ zIndex: 20 - abs }}
                className={`absolute flex h-[330px] w-[240px] flex-col overflow-hidden rounded-[1.8rem] border p-2.5 text-left transition-shadow sm:h-[365px] sm:w-[270px] ${
                  isCenter
                    ? 'border-[#c9a46b]/70 bg-white shadow-[0_38px_85px_-22px_rgba(36,16,64,0.38)]'
                    : 'border-white/85 bg-white/92 shadow-[0_24px_55px_-24px_rgba(36,16,64,0.25)]'
                }`}
              >
                <div className="relative flex-1 overflow-hidden rounded-[1.35rem] bg-[#efe9f6]">
                  <img
                    src={piece.image}
                    alt={piece.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between px-1.5 pt-3 pb-1">
                  <span className="font-display truncate text-xl font-medium italic text-[#1b0d2e]">
                    {piece.name}
                  </span>
                  <span className="font-mono text-[10px] text-[#987236] tabular-nums">
                    €{piece.price.toLocaleString()}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Bottom Fan Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => {
              crystalAudio.clickFacet();
              setCenterIdx((i) => (i - 1 + items.length) % items.length);
            }}
            aria-label="Previous piece"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#341a55]/18 bg-white/85 text-[#1b0d2e] transition-all hover:bg-[#1b0d2e] hover:text-[#f5e2b5]"
          >
            ←
          </button>

          <button
            onClick={() => {
              crystalAudio.clickFacet();
              onInspect(active, active.defaultMetal);
            }}
            className="flex items-center gap-3 rounded-full border border-[#341a55]/15 bg-white/90 px-6 py-2.5 shadow-sm transition-all hover:border-[#c9a46b]"
          >
            <span className="font-display text-xl italic text-[#1b0d2e]">
              {active.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#987236] uppercase">
              View Piece <ArrowUpRight className="inline h-3 w-3" />
            </span>
          </button>

          <button
            onClick={() => {
              crystalAudio.clickFacet();
              setCenterIdx((i) => (i + 1) % items.length);
            }}
            aria-label="Next piece"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#341a55]/18 bg-white/85 text-[#1b0d2e] transition-all hover:bg-[#1b0d2e] hover:text-[#f5e2b5]"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
