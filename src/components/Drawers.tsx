import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, Sparkles, Search, ShoppingBag, Heart, Check } from 'lucide-react';
import { DiamondCrest } from './BrandMark';
import type { BagItem, JewelleryPiece, MetalFinish } from '../types';

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (idx: number, delta: number) => void;
  onRemove: (idx: number) => void;
  onClear: () => void;
}) {
  const [checkedOut, setCheckedOut] = useState(false);
  const subtotal = items.reduce((sum, item) => sum + item.piece.price * item.quantity, 0);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClear();
    }, 500);
  };

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[145] flex justify-end bg-[#120820]/55 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-[#fbf9fd] shadow-[-30px_0_80px_-20px_rgba(18,8,32,0.4)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#341a55]/10 px-6 py-5">
              <div>
                <p className="text-[9.5px] tracking-[0.28em] text-[#987236] uppercase">
                  Private Selection
                </p>
                <h2 className="font-display text-2xl font-medium italic text-[#1b0d2e]">
                  Your Velvet Bag
                </h2>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close bag drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#341a55]/15 text-[#1b0d2e] transition-colors hover:bg-[#1b0d2e] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1b0d2e] text-[#f5e2b5]"
                  >
                    <Check className="h-7 w-7" />
                  </motion.div>
                  <h3 className="font-display mt-5 text-3xl font-light italic text-[#1b0d2e]">
                    Reservation Received
                  </h3>
                  <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-[#614b78]">
                    This UI showcase concludes here — in production, a Place Vendôme
                    ambassador would arrange insured white-glove delivery.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-7 rounded-full bg-[#1b0d2e] px-7 py-3 text-[10.5px] tracking-[0.22em] text-[#f5e2b5] uppercase"
                  >
                    Return to Salon
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-9 w-9 text-[#c9a46b]/70" strokeWidth={1.2} />
                  <p className="font-display mt-4 text-2xl font-light italic text-[#1b0d2e]">
                    Your velvet bag awaits.
                  </p>
                  <p className="mt-1.5 text-[12.5px] text-[#614b78]">
                    Explore our creations to curate a personal selection.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, idx) => (
                    <div
                      key={`${item.piece.id}-${item.metal}-${item.size}-${idx}`}
                      className="flex gap-4 rounded-2xl border border-[#341a55]/10 bg-white p-3"
                    >
                      <img
                        src={item.piece.image}
                        alt={item.piece.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-medium italic text-[#1b0d2e]">
                              {item.piece.name}
                            </h3>
                            <p className="text-[10.5px] text-[#614b78] capitalize">
                              {item.metal} · Size {item.size}
                            </p>
                            {item.engraving && (
                              <p className="text-[10px] text-[#987236] italic">
                                Engraved: “{item.engraving}”
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => onRemove(idx)}
                            aria-label="Remove item"
                            className="text-[#947ead] transition-colors hover:text-[#1b0d2e]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-[#341a55]/12 px-2 py-0.5">
                            <button
                              onClick={() => onUpdateQty(idx, -1)}
                              aria-label="Decrease quantity"
                              className="p-0.5 text-[#341a55]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-4 text-center text-[11px] font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQty(idx, 1)}
                              aria-label="Increase quantity"
                              className="p-0.5 text-[#341a55]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-display text-lg font-medium text-[#1b0d2e] tabular-nums">
                            €{(item.piece.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {!checkedOut && items.length > 0 && (
              <div className="border-t border-[#341a55]/10 bg-[#f4eff9] px-6 py-5">
                <div className="mb-3 flex items-center gap-2 text-[11px] text-[#614b78]">
                  <Sparkles className="h-3.5 w-3.5 text-[#c9a46b]" />
                  <span>Complimentary Lilac Velvet Coffret & Insured Courier</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#341a55]/10 pb-4">
                  <span className="text-[11px] tracking-[0.22em] text-[#614b78] uppercase">
                    Estimated Total
                  </span>
                  <span className="font-display text-3xl font-medium text-[#1b0d2e] tabular-nums">
                    €{subtotal.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="mt-4 w-full rounded-full bg-[#1b0d2e] py-4 text-[11px] font-medium tracking-[0.24em] text-[#f5e2b5] uppercase shadow-[0_14px_34px_-12px_rgba(27,13,46,0.5)] transition-all hover:bg-[#341a55]"
                >
                  Preview Private Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function WishlistDrawer({
  open,
  pieces,
  wishlistIds,
  onClose,
  onToggleWishlist,
  onMoveToBag,
}: {
  open: boolean;
  pieces: JewelleryPiece[];
  wishlistIds: string[];
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onMoveToBag: (piece: JewelleryPiece, metal: MetalFinish) => void;
}) {
  const saved = pieces.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[145] flex justify-end bg-[#120820]/55 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-[#fbf9fd] shadow-[-30px_0_80px_-20px_rgba(18,8,32,0.4)]"
          >
            <div className="flex items-center justify-between border-b border-[#341a55]/10 px-6 py-5">
              <div>
                <p className="text-[9.5px] tracking-[0.28em] text-[#987236] uppercase">
                  Curated Favorites
                </p>
                <h2 className="font-display text-2xl font-medium italic text-[#1b0d2e]">
                  Wishlist ({saved.length})
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#341a55]/15 text-[#1b0d2e] transition-colors hover:bg-[#1b0d2e] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {saved.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Heart className="h-9 w-9 text-[#c9a46b]/70" strokeWidth={1.2} />
                  <p className="font-display mt-4 text-2xl font-light italic text-[#1b0d2e]">
                    No saved creations yet.
                  </p>
                  <p className="mt-1.5 text-[12.5px] text-[#614b78]">
                    Tap the heart icon on any piece to curate your private wish list.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {saved.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-4 rounded-2xl border border-[#341a55]/10 bg-white p-3"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-display text-lg font-medium italic text-[#1b0d2e]">
                          {p.name}
                        </h3>
                        <p className="font-display text-base text-[#341a55] tabular-nums">
                          €{p.price.toLocaleString()}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            onClick={() => onMoveToBag(p, p.defaultMetal)}
                            className="rounded-full bg-[#1b0d2e] px-3.5 py-1.5 text-[9.5px] font-medium tracking-[0.18em] text-[#f5e2b5] uppercase"
                          >
                            Move to Bag
                          </button>
                          <button
                            onClick={() => onToggleWishlist(p.id)}
                            className="text-[10px] tracking-[0.16em] text-[#947ead] uppercase hover:text-[#1b0d2e]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SearchOverlay({
  open,
  pieces,
  onClose,
  onInspect,
}: {
  open: boolean;
  pieces: JewelleryPiece[];
  onClose: () => void;
  onInspect: (piece: JewelleryPiece, metal: MetalFinish) => void;
}) {
  const [query, setQuery] = useState('');

  const matches = pieces.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.collection.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[155] flex items-start justify-center bg-[#120820]/75 px-4 pt-20 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-[2.2rem] border border-white/25 bg-[#fbf9fd]/95 p-6 shadow-2xl md:p-8"
          >
            <div className="flex items-center gap-3 border-b border-[#341a55]/15 pb-4">
              <Search className="h-5 w-5 text-[#c9a46b]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search diamonds, rings, pearls, Nocturne…"
                className="font-display flex-1 bg-transparent text-2xl italic text-[#1b0d2e] placeholder-[#947ead]/70 outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Close search"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#341a55]/15 text-[#1b0d2e]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid max-h-[55vh] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2">
              {matches.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onInspect(p, p.defaultMetal);
                    onClose();
                  }}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#341a55]/10 bg-white p-2.5 text-left transition-all hover:border-[#c9a46b] hover:shadow-md"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] tracking-[0.2em] text-[#987236] uppercase">
                      {p.category}
                    </p>
                    <p className="font-display truncate text-lg font-medium italic text-[#1b0d2e]">
                      {p.name}
                    </p>
                    <p className="text-[11px] text-[#614b78] tabular-nums">
                      €{p.price.toLocaleString()}
                    </p>
                  </div>
                </button>
              ))}
              {matches.length === 0 && (
                <div className="col-span-full flex flex-col items-center py-10 text-center text-[#614b78]">
                  <DiamondCrest className="mb-3 h-7 w-7 text-[#c9a46b]" />
                  <p className="font-display text-xl italic">
                    No creations match “{query}”.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
