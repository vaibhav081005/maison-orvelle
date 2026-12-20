import { useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
  type PanInfo,
} from 'framer-motion';
import { Heart, RotateCcw, Eye, Sparkles } from 'lucide-react';
import { SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { JewelleryPiece, MetalFinish } from '../types';

function DraggableCard({
  piece,
  onSwipe,
  onInspect,
  demoWobble,
}: {
  piece: JewelleryPiece;
  onSwipe: (dir: 'left' | 'right') => void;
  onInspect: () => void;
  demoWobble: number;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-16, 0, 16]);
  const saveOpacity = useTransform(x, [25, 110], [0, 1]);
  const skipOpacity = useTransform(x, [-110, -25], [1, 0]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 110 || info.velocity.x > 520) {
      onSwipe('right');
    } else if (info.offset.x < -110 || info.velocity.x < -520) {
      onSwipe('left');
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={handleDragEnd}
      style={{ x, rotate }}
      initial={{ scale: 0.92, opacity: 0, y: 20 }}
      animate={{
        scale: 1,
        opacity: 1,
        y: 0,
        x: demoWobble > 0 ? [0, 56, -42, 0] : 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.9,
        transition: { duration: 0.25 },
      }}
      transition={{
        x: demoWobble > 0 ? { duration: 1.1, ease: 'easeInOut' } : undefined,
        type: 'spring',
        stiffness: 260,
        damping: 22,
      }}
      whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
      onDoubleClick={onInspect}
      className="absolute inset-0 flex cursor-grab flex-col overflow-hidden rounded-[2rem] border border-white/90 bg-white p-3 shadow-[0_34px_80px_-28px_rgba(36,16,64,0.3)] select-none touch-pan-y"
    >
      <div className="relative flex-1 overflow-hidden rounded-[1.5rem] bg-[#f1eaf8]">
        <img
          src={piece.image}
          alt={piece.alt}
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Swipe Stamps */}
        <motion.span
          style={{ opacity: saveOpacity }}
          className="pointer-events-none absolute top-5 left-5 -rotate-12 rounded-full border-2 border-[#c9a46b] bg-[#1b0d2e]/90 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.26em] text-[#f5e2b5] uppercase backdrop-blur-sm"
        >
          Acquire ✦
        </motion.span>
        <motion.span
          style={{ opacity: skipOpacity }}
          className="pointer-events-none absolute top-5 right-5 rotate-12 rounded-full border-2 border-white/70 bg-[#4c3764]/85 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.26em] text-white uppercase backdrop-blur-sm"
        >
          Pass →
        </motion.span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onInspect();
          }}
          aria-label={`Inspect ${piece.name}`}
          className="glass-pearl absolute right-3.5 bottom-3.5 flex h-9 w-9 items-center justify-center rounded-full text-[#1b0d2e] transition-transform hover:scale-110"
        >
          <Eye className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>

      <div className="px-2 pt-3.5 pb-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display truncate text-2xl font-medium italic text-[#1b0d2e]">
            {piece.name}
          </h3>
          <span className="font-display text-xl text-[#341a55] tabular-nums">
            €{piece.price.toLocaleString()}
          </span>
        </div>
        <p className="mt-0.5 truncate text-[12px] text-[#614b78]">{piece.subtitle}</p>
      </div>
    </motion.div>
  );
}

export function SwipeDeck({
  pieces,
  wishlistIds,
  onOpenWishlist,
  onInspect,
  onAddToBag,
  onToggleWishlist,
  onCursor,
}: {
  pieces: JewelleryPiece[];
  wishlistIds: string[];
  onOpenWishlist: () => void;
  onInspect: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onAddToBag: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onToggleWishlist: (id: string) => void;
  onCursor: (label: string | null) => void;
}) {
  const wishlistCount = wishlistIds.length;
  const [cursorIdx, setCursorIdx] = useState(0);
  const [lastAction, setLastAction] = useState<string>('');
  const [demoWobble, setDemoWobble] = useState(0);

  const deck = pieces.slice(0, 7);
  const activePiece = deck[cursorIdx];
  const nextOne = deck[cursorIdx + 1];
  const nextTwo = deck[cursorIdx + 2];

  const handleSwipe = (dir: 'left' | 'right') => {
    if (!activePiece) return;
    if (dir === 'right') {
      crystalAudio.addToBag();
      onAddToBag(activePiece, activePiece.defaultMetal);
      if (!wishlistIds.includes(activePiece.id)) {
        onToggleWishlist(activePiece.id);
      }
      setLastAction(`Added ${activePiece.name} to your bag`);
    } else {
      crystalAudio.clickFacet();
      setLastAction(`Skipped ${activePiece.name}`);
    }
    setCursorIdx((i) => i + 1);
  };

  return (
    <section
      id="discover"
      className="relative overflow-hidden bg-gradient-to-b from-[#fbf9fd] to-[#f1e9f8] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.34em] text-[#987236] uppercase">
              <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
              <span>The Orvélle Edit</span>
            </div>
            <h2 className="font-display text-[clamp(2.8rem,5.4vw,4.9rem)] leading-[0.94] font-light text-[#1b0d2e]">
              Find your
              <br />
              <span className="italic text-plum-velvet">obsession.</span>
            </h2>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-[#614b78]">
              Drag the top card <strong>right</strong> to add it to your velvet bag,{' '}
              <strong>left</strong> to pass, or tap the eye icon to enter the 2.3× optical
              loupe.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenWishlist}
                className="flex items-center gap-2 rounded-full border border-[#341a55]/18 bg-white/80 px-5 py-2.5 text-[10.5px] font-medium tracking-[0.2em] text-[#1b0d2e] uppercase transition-all hover:border-[#c9a46b]"
              >
                <Heart className="h-3.5 w-3.5 text-[#c9a46b]" />
                Saved Pieces ({wishlistCount}) →
              </button>

              <button
                onClick={() => {
                  crystalAudio.hoverTick();
                  setDemoWobble((n) => n + 1);
                }}
                className="text-[10.5px] tracking-[0.2em] text-[#614b78] uppercase underline decoration-[#c9a46b]/60 underline-offset-4 transition-colors hover:text-[#1b0d2e]"
              >
                ↻ Show me how
              </button>
            </div>

            {lastAction && (
              <p className="mt-5 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-[#987236] uppercase">
                <Sparkles className="h-3 w-3" />
                {lastAction}
              </p>
            )}
          </div>

          {/* Right Stacked Card Physics Deck */}
          <div className="flex flex-col items-center lg:col-span-7">
            <div
              onMouseEnter={() => onCursor('SWIPE')}
              onMouseLeave={() => onCursor(null)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') handleSwipe('right');
                if (e.key === 'ArrowLeft') handleSwipe('left');
                if (e.key === 'Enter' && activePiece) {
                  onInspect(activePiece, activePiece.defaultMetal);
                }
              }}
              aria-label="Swipeable jewellery card deck"
              className="relative h-[430px] w-full max-w-[355px] focus:outline-none sm:h-[470px] sm:max-w-[390px]"
            >
              {/* Background stacked cards */}
              {nextTwo && (
                <div className="pointer-events-none absolute inset-0 translate-y-5 scale-[0.9] rotate-[5deg] rounded-[2rem] border border-white/80 bg-[#e9dff3] opacity-65 shadow-lg" />
              )}
              {nextOne && (
                <div className="pointer-events-none absolute inset-0 translate-y-2.5 scale-[0.95] -rotate-[3.5deg] overflow-hidden rounded-[2rem] border border-white/85 bg-white p-3 opacity-85 shadow-xl">
                  <div className="h-full w-full overflow-hidden rounded-[1.5rem]">
                    <img
                      src={nextOne.image}
                      alt=""
                      className="h-full w-full object-cover opacity-70"
                    />
                  </div>
                </div>
              )}

              <AnimatePresence mode="popLayout">
                {activePiece ? (
                  <DraggableCard
                    key={activePiece.id}
                    piece={activePiece}
                    onSwipe={handleSwipe}
                    onInspect={() => onInspect(activePiece, activePiece.defaultMetal)}
                    demoWobble={demoWobble}
                  />
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-white/90 bg-white/90 p-8 text-center shadow-2xl"
                  >
                    <SparkleStar className="h-8 w-8 text-[#c9a46b]" />
                    <h3 className="font-display mt-4 text-3xl font-light italic text-[#1b0d2e]">
                      You’ve seen the edit.
                    </h3>
                    <p className="mt-2 text-[13px] text-[#614b78]">
                      Shuffle the deck to explore the signature pieces again.
                    </p>
                    <button
                      onClick={() => {
                        setCursorIdx(0);
                        setLastAction('');
                      }}
                      className="mt-6 flex items-center gap-2 rounded-full bg-[#1b0d2e] px-6 py-3 text-[10.5px] font-medium tracking-[0.2em] text-[#f5e2b5] uppercase"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Replay Deck
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Deck Action Buttons */}
            {activePiece && (
              <div className="mt-8 flex items-center gap-3">
                <button
                  onClick={() => handleSwipe('left')}
                  className="rounded-full border border-[#341a55]/18 bg-white/80 px-5 py-2.5 text-[10.5px] font-medium tracking-[0.18em] text-[#614b78] uppercase transition-all hover:border-[#341a55]/45 hover:text-[#1b0d2e]"
                >
                  ← Skip
                </button>
                <button
                  onClick={() => {
                    crystalAudio.clickFacet();
                    onInspect(activePiece, activePiece.defaultMetal);
                  }}
                  className="rounded-full border border-[#c9a46b]/60 bg-white px-5 py-2.5 text-[10.5px] font-medium tracking-[0.18em] text-[#987236] uppercase transition-all hover:bg-[#faf5ea]"
                >
                  View Piece
                </button>
                <button
                  onClick={() => handleSwipe('right')}
                  className="rounded-full bg-[#1b0d2e] px-6 py-2.5 text-[10.5px] font-medium tracking-[0.18em] text-[#f5e2b5] uppercase shadow-lg transition-all hover:bg-[#341a55]"
                >
                  Add to Bag →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
