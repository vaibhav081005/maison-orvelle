import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { crystalAudio } from '../utils/crystalAudio';
import type { JewelleryPiece } from '../types';

export function XRayComparator({
  pieces,
  onCursor,
}: {
  pieces: JewelleryPiece[];
  onCursor: (label: string | null) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [split, setSplit] = useState(46); // percentage 0..100
  const boxRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const piece = pieces[selectedIdx] ?? pieces[0];

  const updateFromClientX = (clientX: number) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div className="mt-16 border-t border-[#f5e2b5]/12 pt-14">
      <div className="mb-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-medium tracking-[0.34em] text-[#c9a46b] uppercase">
            Structural Anatomy · Drag Veil
          </p>
          <h3 className="font-display mt-2 text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] font-light text-white">
            Blueprint <span className="text-gold-foil italic">to Brilliance</span>
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {pieces.slice(0, 3).map((p, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={p.id}
                onClick={() => {
                  crystalAudio.clickFacet();
                  setSelectedIdx(idx);
                }}
                className={`rounded-full border px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-all ${
                  active
                    ? 'border-[#f5e2b5] bg-[#f5e2b5] font-semibold text-[#1b0d2e]'
                    : 'border-white/15 bg-white/5 text-[#d4c4ec] hover:border-[#f5e2b5]/50'
                }`}
              >
                {p.name.split(' ').slice(0, 2).join(' ')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Split Comparator Frame */}
      <div
        ref={boxRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onMouseEnter={() => onCursor('DRAG')}
        onMouseLeave={() => onCursor(null)}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-[#f5e2b5]/22 bg-[#0c0516] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] select-none md:aspect-[21/10]"
      >
        {/* Base Right Layer: True Haute Joaillerie Photograph */}
        <img
          src={piece.image}
          alt={`${piece.name} final photograph`}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Top Clipped Left Layer: Architectural Optical X-Ray Blueprint */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <img
            src={piece.image}
            alt=""
            draggable={false}
            className="h-full w-full object-cover"
            style={{
              filter: 'grayscale(100%) invert(100%) contrast(1.45) brightness(0.82) sepia(28%) hue-rotate(218deg) saturate(1.7)',
            }}
          />
          {/* Subtle architectural blueprint drafting grid */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(rgba(226,204,248,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(226,204,248,0.35) 1px, transparent 1px)',
              backgroundSize: '42px 42px',
            }}
          />
          {/* Subtle technical overlay markings */}
          <div className="absolute top-6 left-6 border border-[#f5e2b5]/40 bg-[#130823]/65 px-3 py-1.5 backdrop-blur-sm">
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#f5e2b5] uppercase">
              CAD / X-RAY · {piece.code} · TOL ±0.02mm
            </p>
          </div>
          <div className="absolute bottom-6 left-6 hidden space-y-1 text-[9.5px] font-mono tracking-[0.18em] text-[#e8dff4]/85 uppercase sm:block">
            <p>CUT: {piece.specs.cut}</p>
            <p>CLARITY: {piece.specs.clarity}</p>
          </div>
        </div>

        {/* Right Label */}
        <div className="pointer-events-none absolute top-6 right-6 border border-white/25 bg-[#130823]/55 px-3 py-1.5 backdrop-blur-sm">
          <p className="font-mono text-[9px] tracking-[0.22em] text-white uppercase">
            Finished Creation · {piece.specs.hours}
          </p>
        </div>

        {/* Razor Golden Divider Line + Draggable Knob */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-[1.5px] bg-gradient-to-b from-[#f5e2b5]/40 via-[#f5e2b5] to-[#f5e2b5]/40 shadow-[0_0_20px_rgba(245,226,181,0.85)]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f5e2b5] bg-[#160a28]/85 text-[#f5e2b5] shadow-[0_0_28px_rgba(245,226,181,0.55)] backdrop-blur-md">
            <MoveHorizontal className="h-4.5 w-4.5" strokeWidth={1.6} />
          </div>
        </div>
      </div>
    </div>
  );
}
