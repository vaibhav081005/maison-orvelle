import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Plus, ZoomIn, ShieldCheck, Gift } from 'lucide-react';
import { SparkleStar } from './BrandMark';
import type { JewelleryPiece, MetalFinish } from '../types';

const METAL_OPTIONS: Record<MetalFinish, { label: string; swatch: string }> = {
  champagne: { label: '18K Champagne Gold', swatch: 'linear-gradient(135deg,#f5e2b5,#c9a46b)' },
  rose: { label: '18K Rose Gold', swatch: 'linear-gradient(135deg,#f3d1c7,#c78c7d)' },
  platinum: { label: '950 Platinum', swatch: 'linear-gradient(135deg,#f7f7fb,#b9b7c8)' },
};

const RING_SIZES = ['50', '52', '54', '56', '58'];
const CHAIN_SIZES = ['40 cm', '42 cm', '45 cm'];

export function QuickViewModal({
  piece,
  initialMetal,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}: {
  piece: JewelleryPiece | null;
  initialMetal: MetalFinish;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (piece: JewelleryPiece, metal: MetalFinish, size: string, engraving: string) => void;
}) {
  const [metal, setMetal] = useState<MetalFinish>(initialMetal);
  const [size, setSize] = useState('52');
  const [engraving, setEngraving] = useState('');
  const [loupe, setLoupe] = useState({ active: false, x: 50, y: 50 });
  const imgBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMetal(initialMetal);
    setEngraving('');
    setLoupe({ active: false, x: 50, y: 50 });
  }, [piece?.id, initialMetal]);

  // Sync defaults when opening another piece
  const activeMetal = piece?.availableMetals.includes(metal)
    ? metal
    : piece?.defaultMetal ?? 'champagne';

  const sizeOptions = piece?.category === 'necklaces' ? CHAIN_SIZES : piece?.category === 'rings' ? RING_SIZES : ['Standard'];
  const activeSize = sizeOptions.includes(size) ? size : sizeOptions[0];

  const handleLoupeMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = imgBoxRef.current?.getBoundingClientRect();
    if (!rect) return;
    setLoupe({
      active: true,
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <AnimatePresence>
      {piece && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] flex items-center justify-center bg-[#120820]/70 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92svh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-[2.4rem] border border-white/80 bg-[#fbf9fd] shadow-[0_50px_120px_-20px_rgba(12,4,24,0.65)] lg:grid-cols-12 lg:overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-5 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#341a55]/15 bg-white/85 text-[#1b0d2e] backdrop-blur-sm transition-all hover:rotate-90 hover:bg-[#1b0d2e] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Interactive Magnifying Loupe Stage */}
            <div className="relative bg-[#efe9f7] p-5 lg:col-span-6 lg:p-7">
              <div
                ref={imgBoxRef}
                onMouseMove={handleLoupeMove}
                onMouseLeave={() => setLoupe((l) => ({ ...l, active: false }))}
                className="relative aspect-square w-full overflow-hidden rounded-[1.8rem] bg-[#e6ddf3] shadow-inner"
              >
                <img
                  src={piece.image}
                  alt={piece.alt}
                  className="h-full w-full object-cover"
                />

                {/* 2.2x Optical Magnifying Loupe Lens */}
                {loupe.active && (
                  <div
                    className="pointer-events-none absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#f5e2b5]/90 shadow-[0_14px_40px_rgba(27,13,46,0.45),inset_0_0_24px_rgba(255,255,255,0.4)]"
                    style={{
                      left: `${loupe.x}%`,
                      top: `${loupe.y}%`,
                      backgroundImage: `url(${piece.image})`,
                      backgroundSize: '230%',
                      backgroundPosition: `${loupe.x}% ${loupe.y}%`,
                    }}
                  />
                )}

                <span className="glass-pearl pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[9.5px] font-medium tracking-[0.2em] text-[#341a55] uppercase">
                  <ZoomIn className="h-3 w-3 text-[#c9a46b]" />
                  Hover for 2.3x Loupe
                </span>
              </div>

              {/* Spec Strip beneath photo */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 text-center sm:grid-cols-3">
                {[
                  { label: 'Clarity', value: piece.specs.clarity.split('·')[0].trim() },
                  { label: 'Origin', value: piece.specs.origin.split(',')[0].trim() },
                  { label: 'Atelier', value: piece.specs.hours },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/80 bg-white/65 px-3 py-2.5"
                  >
                    <p className="text-[8.5px] tracking-[0.22em] text-[#947ead] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#1b0d2e]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Atelier Details Panel */}
            <div className="flex flex-col justify-between p-7 lg:col-span-6 lg:overflow-y-auto lg:p-9">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.28em] text-[#987236] uppercase">
                  <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
                  <span>{piece.collection}</span>
                  <span>· {piece.code}</span>
                </div>

                <h2 className="font-display mt-2 text-4xl font-light italic text-[#1b0d2e] md:text-[2.85rem]">
                  {piece.name}
                </h2>

                <div className="mt-2 flex items-baseline gap-4">
                  <span className="font-display text-3xl font-medium text-[#341a55] tabular-nums">
                    €{piece.price.toLocaleString()}
                  </span>
                  <span className="text-[11px] tracking-[0.14em] text-[#947ead]">
                    {piece.specs.carat}
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-[#614b78]">
                  {piece.story}
                </p>

                {/* Metal Selection */}
                <div className="mt-6">
                  <p className="mb-2.5 text-[10px] font-medium tracking-[0.24em] text-[#614b78] uppercase">
                    Precious Metal ·{' '}
                    <span className="text-[#1b0d2e]">{METAL_OPTIONS[activeMetal].label}</span>
                  </p>
                  <div className="flex items-center gap-3">
                    {piece.availableMetals.map((m) => (
                      <button
                        key={m}
                        onClick={() => setMetal(m)}
                        className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10px] transition-all ${
                          activeMetal === m
                            ? 'border-[#1b0d2e] bg-[#1b0d2e]/5 text-[#1b0d2e]'
                            : 'border-[#341a55]/15 text-[#614b78] hover:border-[#c9a46b]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/10"
                          style={{ background: METAL_OPTIONS[m].swatch }}
                        />
                        <span className="capitalize">{m}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="mt-5">
                  <p className="mb-2 text-[10px] font-medium tracking-[0.24em] text-[#614b78] uppercase">
                    {piece.category === 'necklaces' ? 'Chain Length' : 'Size Selection'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`min-w-12 rounded-xl border px-3.5 py-2 text-[11px] font-medium transition-all ${
                          activeSize === s
                            ? 'border-[#1b0d2e] bg-[#1b0d2e] text-white'
                            : 'border-[#341a55]/15 bg-white text-[#341a55] hover:border-[#c9a46b]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Engraving */}
                <div className="mt-5">
                  <label
                    htmlFor="qv-engraving"
                    className="mb-1.5 block text-[10px] font-medium tracking-[0.24em] text-[#614b78] uppercase"
                  >
                    Complimentary Engraving (Optional)
                  </label>
                  <input
                    id="qv-engraving"
                    type="text"
                    maxLength={22}
                    value={engraving}
                    onChange={(e) => setEngraving(e.target.value)}
                    placeholder="Initials or special date"
                    className="w-full rounded-xl border border-[#341a55]/15 bg-white px-4 py-2.5 text-[13px] text-[#1b0d2e] outline-none focus:border-[#c9a46b]"
                  />
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-7 space-y-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      onAddToBag(piece, activeMetal, activeSize, engraving);
                      setEngraving('');
                      onClose();
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1b0d2e] py-4 text-[11px] font-medium tracking-[0.24em] text-[#f5e2b5] uppercase shadow-[0_18px_40px_-14px_rgba(27,13,46,0.5)] transition-all hover:scale-[1.02] hover:bg-[#341a55]"
                  >
                    <Plus className="h-4 w-4" />
                    Add to Bag · €{piece.price.toLocaleString()}
                  </button>

                  <button
                    onClick={() => onToggleWishlist(piece.id)}
                    aria-label="Toggle wishlist"
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isWishlisted
                        ? 'border-[#c9a46b] bg-[#1b0d2e] text-[#f5e2b5]'
                        : 'border-[#341a55]/20 bg-white text-[#1b0d2e] hover:border-[#c9a46b]'
                    }`}
                  >
                    <Heart className="h-4.5 w-4.5" fill={isWishlisted ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#614b78]">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#c9a46b]" />
                    GIA Certificate & Lifetime Care
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Gift className="h-3.5 w-3.5 text-[#c9a46b]" />
                    Lilac Velvet Coffret Included
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
