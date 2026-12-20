import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Eye, Plus, Sparkles } from 'lucide-react';
import { CornerTicks, RevealLine } from './MagneticButton';
import { SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { JewelleryCategory, JewelleryPiece, MetalFinish } from '../types';

const CATEGORIES: { id: JewelleryCategory; label: string }[] = [
  { id: 'all', label: 'All Creations' },
  { id: 'rings', label: 'Rings' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bracelets', label: 'Bracelets' },
];

const METAL_META: Record<MetalFinish, { label: string; swatch: string }> = {
  champagne: { label: '18K Champagne Gold', swatch: 'linear-gradient(135deg,#f5e2b5,#c9a46b)' },
  rose: { label: '18K Rose Gold', swatch: 'linear-gradient(135deg,#f3d1c7,#c78c7d)' },
  platinum: { label: '950 Platinum', swatch: 'linear-gradient(135deg,#f7f7fb,#b9b7c8)' },
};

function TiltProductCard({
  piece,
  index,
  isWishlisted,
  onToggleWishlist,
  onInspect,
  onAddToBag,
  onCursor,
}: {
  piece: JewelleryPiece;
  index: number;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onInspect: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onAddToBag: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onCursor: (label: string | null) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [selectedMetal, setSelectedMetal] = useState<MetalFinish>(piece.defaultMetal);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  const [burst, setBurst] = useState(0);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 8,
      ry: (x - 0.5) * 9,
      gx: x * 100,
      gy: y * 100,
      hovering: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
    onCursor(null);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.stopPropagation();
    crystalAudio.clickFacet();
    setBurst((b) => b + 1);
    onToggleWishlist(piece.id);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="group [perspective:1200px]"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseEnter={() => {
          crystalAudio.hoverTick();
          onCursor('INSPECT');
        }}
        onMouseLeave={handleLeave}
        onClick={() => {
          crystalAudio.clickFacet();
          onInspect(piece, selectedMetal);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onInspect(piece, selectedMetal);
        }}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transition: tilt.hovering
            ? 'transform 100ms ease-out'
            : 'transform 520ms cubic-bezier(0.22,1,0.36,1)',
        }}
        className="relative flex h-full flex-col overflow-hidden rounded-[0.65rem] border border-[#341a55]/10 bg-gradient-to-b from-white/95 to-[#f3edf9]/80 p-3 shadow-[0_22px_55px_-28px_rgba(36,16,64,0.18)] transition-all duration-500 hover:border-[#c9a46b]/55 hover:shadow-[0_36px_80px_-26px_rgba(52,26,85,0.28)]"
      >
        <CornerTicks className="m-1.5 opacity-60 transition-opacity group-hover:opacity-100" />

        {/* Pointer-tracking Specular Light Glare */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.hovering ? 1 : 0,
            background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 250, 238, 0.44), transparent 60%)`,
          }}
        />

        {/* Top Editorial Index Line */}
        <div className="relative z-10 mb-2.5 flex items-center justify-between px-1 font-mono text-[9.5px] tracking-[0.22em] text-[#947ead] uppercase">
          <span>
            {piece.code} · {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-[#987236]">{piece.badge || piece.collection}</span>
        </div>

        {/* Sculptural Arch-Framed Jewellery Vitrine */}
        <div className="relative aspect-square overflow-hidden rounded-t-[9rem] rounded-b-[0.35rem] bg-[#efe9f6]">
          <img
            src={piece.image}
            alt={piece.alt}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />

          {/* Wishlist Heart */}
          <button
            onClick={handleWish}
            aria-label={isWishlisted ? `Remove ${piece.name} from wishlist` : `Save ${piece.name}`}
            className={`absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
              isWishlisted
                ? 'border-[#c9a46b]/60 bg-[#1b0d2e] text-[#f5e2b5]'
                : 'glass-pearl text-[#341a55] hover:bg-white'
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.6}
              fill={isWishlisted ? 'currentColor' : 'none'}
            />
            {burst > 0 && (
              <motion.span
                key={burst}
                initial={{ scale: 0.4, opacity: 0.9 }}
                animate={{ scale: 2.3, opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="pointer-events-none absolute inset-0 rounded-full border border-[#c9a46b]"
              />
            )}
          </button>

          {/* Hover Action Bar */}
          <div className="absolute right-3 bottom-3 left-3 z-20 flex translate-y-3 items-center gap-2 opacity-0 transition-all duration-350 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                crystalAudio.clickFacet();
                onInspect(piece, selectedMetal);
              }}
              className="glass-pearl flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[9.5px] font-medium tracking-[0.2em] text-[#1b0d2e] uppercase transition-colors hover:bg-white"
            >
              <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
              Loupe
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                crystalAudio.addToBag();
                onAddToBag(piece, selectedMetal);
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1b0d2e] py-2.5 text-[9.5px] font-medium tracking-[0.2em] text-[#fbf9fd] uppercase transition-colors hover:bg-[#341a55]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
              Acquire
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-[25px] leading-tight font-medium italic text-[#1b0d2e]">
                {piece.name}
              </h3>
              <p className="font-display text-xl font-medium text-[#341a55] tabular-nums">
                €{piece.price.toLocaleString()}
              </p>
            </div>
            <p className="mt-1 text-[12px] text-[#614b78]">{piece.subtitle}</p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#341a55]/10 pt-3">
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              {piece.availableMetals.map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    crystalAudio.hoverTick();
                    setSelectedMetal(m);
                  }}
                  title={METAL_META[m].label}
                  aria-label={`Select ${METAL_META[m].label}`}
                  className={`h-4 w-4 rounded-full border transition-all ${
                    selectedMetal === m
                      ? 'scale-110 border-[#1b0d2e] ring-2 ring-[#c9a46b]/45 ring-offset-1'
                      : 'border-[#341a55]/20 opacity-80 hover:opacity-100'
                  }`}
                  style={{ background: METAL_META[m].swatch }}
                />
              ))}
            </div>
            <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#947ead] uppercase">
              {piece.specs.carat}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function CollectionGallery({
  pieces,
  wishlistIds,
  onToggleWishlist,
  onInspect,
  onAddToBag,
  onCursor,
}: {
  pieces: JewelleryPiece[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onInspect: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onAddToBag: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onCursor: (label: string | null) => void;
}) {
  const [category, setCategory] = useState<JewelleryCategory>('all');

  const signaturePieces = pieces.filter((p) => !p.isHighJewellery);
  const filtered =
    category === 'all'
      ? signaturePieces
      : signaturePieces.filter((p) => p.category === category);

  return (
    <section
      id="collection"
      className="relative overflow-hidden bg-gradient-to-b from-[#fbf9fd] via-[#f2ebf9] to-[#efe7f8] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.32em] text-[#987236] uppercase">
              <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
              <span>Chapter II · Signature Vitrines</span>
            </div>
            <h2 className="font-display text-[clamp(2.6rem,5.6vw,5rem)] leading-[0.94] font-light text-[#1b0d2e]">
              <RevealLine>
                Architectural <span className="italic text-plum-velvet">Creations</span>
              </RevealLine>
            </h2>
          </div>

          <p className="max-w-sm text-[13.5px] leading-relaxed text-[#614b78]">
            Arched glass vitrines framed in Place Vendôme hairline geometry. Tilt to catch
            the light, swap metals, or inspect through the 2.3× optical loupe.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#341a55]/12 pb-6">
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/85 bg-white/60 p-1.5 backdrop-blur-md">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    crystalAudio.clickFacet();
                    setCategory(cat.id);
                  }}
                  onMouseEnter={() => onCursor('FILTER')}
                  onMouseLeave={() => onCursor(null)}
                  className={`relative rounded-full px-5 py-2 text-[10.5px] font-medium tracking-[0.2em] uppercase transition-colors ${
                    active ? 'text-[#fbf9fd]' : 'text-[#614b78] hover:text-[#1b0d2e]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="collection-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1b0d2e]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#614b78] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#c9a46b]" />
            <span>{String(filtered.length).padStart(2, '0')} Pieces Displayed</span>
          </div>
        </div>

        {/* Vitrines Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((piece, idx) => (
              <TiltProductCard
                key={piece.id}
                piece={piece}
                index={idx}
                isWishlisted={wishlistIds.includes(piece.id)}
                onToggleWishlist={onToggleWishlist}
                onInspect={onInspect}
                onAddToBag={onAddToBag}
                onCursor={onCursor}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
