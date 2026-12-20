import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles, LockOpen, RotateCcw } from 'lucide-react';
import { DiamondCrest, SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { JewelleryPiece } from '../types';

type BoxTheme = {
  id: 'lilac' | 'amethyst' | 'ivory';
  label: string;
  lidBg: string;
  baseBg: string;
  velvetInner: string;
  textColor: string;
  ribbon: string;
};

const BOX_THEMES: BoxTheme[] = [
  {
    id: 'lilac',
    label: 'Lilac Silk',
    lidBg: 'linear-gradient(145deg, #d7c7ea 0%, #bda8da 55%, #a28ac4 100%)',
    baseBg: 'linear-gradient(180deg, #a790c9 0%, #866fad 100%)',
    velvetInner: 'radial-gradient(circle at 50% 45%, #ebe1f7 0%, #c8b6e1 65%, #9c86be 100%)',
    textColor: 'text-[#f8ebcd]',
    ribbon: 'linear-gradient(90deg, #b89251, #f5e2b5, #b89251)',
  },
  {
    id: 'amethyst',
    label: 'Royal Amethyst',
    lidBg: 'linear-gradient(145deg, #3a1f5f 0%, #24103e 55%, #160828 100%)',
    baseBg: 'linear-gradient(180deg, #1d0c33 0%, #0f051c 100%)',
    velvetInner: 'radial-gradient(circle at 50% 45%, #482775 0%, #261241 65%, #140823 100%)',
    textColor: 'text-[#f5e2b5]',
    ribbon: 'linear-gradient(90deg, #a98245, #f5e2b5, #a98245)',
  },
  {
    id: 'ivory',
    label: 'Pearl Ivory',
    lidBg: 'linear-gradient(145deg, #ffffff 0%, #f3eef8 55%, #e3d9ee 100%)',
    baseBg: 'linear-gradient(180deg, #ddd3e9 0%, #c4b5d6 100%)',
    velvetInner: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #efe8f6 65%, #d6c8e8 100%)',
    textColor: 'text-[#987236]',
    ribbon: 'linear-gradient(90deg, #c9a46b, #f6e7c5, #c9a46b)',
  },
];

export function VelvetBoxReveal({
  pieces,
  onCursor,
}: {
  pieces: JewelleryPiece[];
  onCursor: (label: string | null) => void;
}) {
  const selectablePieces = pieces.slice(0, 3);
  const [themeId, setThemeId] = useState<BoxTheme['id']>('lilac');
  const [monogram, setMonogram] = useState('C.O');
  const [note, setNote] = useState('Held in light, forever yours.');
  const [selectedPieceId, setSelectedPieceId] = useState(selectablePieces[0].id);
  const [isOpen, setIsOpen] = useState(false);
  const [sparkleKey, setSparkleKey] = useState(0);

  const theme = BOX_THEMES.find((t) => t.id === themeId)!;
  const chosenPiece =
    selectablePieces.find((p) => p.id === selectedPieceId) || selectablePieces[0];

  const handleToggleOpen = () => {
    const next = !isOpen;
    setIsOpen(next);
    if (next) {
      setSparkleKey((k) => k + 1);
      crystalAudio.openCoffret();
    } else {
      crystalAudio.closeCoffret();
    }
  };

  return (
    <section
      id="gifting"
      className="relative overflow-hidden bg-[#efe7f8] py-24 md:py-32"
    >
      {/* Subtle golden glow */}
      <div className="pointer-events-none absolute top-1/2 right-1/4 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,226,181,0.42),transparent_68%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Interactive Personalization Controls */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2.5 text-[10px] font-medium tracking-[0.34em] text-[#987236] uppercase">
              <Gift className="h-3.5 w-3.5 text-[#c9a46b]" />
              <span>Chapter VII · L’Art d’Offrir</span>
            </div>

            <h2 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] leading-[0.98] font-light text-[#1b0d2e]">
              Personalize Your
              <br />
              <span className="italic text-plum-velvet">Velvet Coffret</span>
            </h2>

            <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-[#614b78]">
              Every Orvélle acquisition arrives in a hand-dressed velvet keepsake box
              hot-stamped in 24k gold foil. Compose your inscription and lift the lid to
              preview the reveal.
            </p>

            {/* Controls Card */}
            <div className="glass-pearl mt-8 space-y-6 rounded-[2rem] p-6">
              {/* Velvet Shade */}
              <div>
                <label className="mb-2.5 block text-[10px] font-medium tracking-[0.24em] text-[#614b78] uppercase">
                  Velvet Coffret Shade
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {BOX_THEMES.map((t) => {
                    const active = t.id === themeId;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setThemeId(t.id)}
                        className={`rounded-2xl border px-3 py-2.5 text-[10px] font-medium tracking-[0.12em] transition-all ${
                          active
                            ? 'border-[#1b0d2e] bg-[#1b0d2e] text-white'
                            : 'border-[#341a55]/12 bg-white/70 text-[#341a55] hover:border-[#c9a46b]'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Piece inside the box */}
              <div>
                <label className="mb-2.5 block text-[10px] font-medium tracking-[0.24em] text-[#614b78] uppercase">
                  Creation Nestled Inside
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {selectablePieces.map((p) => {
                    const active = p.id === selectedPieceId;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPieceId(p.id)}
                        className={`flex flex-col items-center gap-1.5 rounded-2xl border p-1.5 transition-all ${
                          active
                            ? 'border-[#c9a46b] bg-white shadow-sm ring-1 ring-[#c9a46b]/40'
                            : 'border-transparent bg-white/45 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="aspect-square w-full rounded-xl object-cover"
                        />
                        <span className="truncate text-[9px] font-medium text-[#1b0d2e]">
                          {p.name.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gold Foil Monogram + Note */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="orvelle-monogram"
                    className="mb-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#614b78] uppercase"
                  >
                    Monogram
                  </label>
                  <input
                    id="orvelle-monogram"
                    type="text"
                    maxLength={5}
                    value={monogram}
                    onChange={(e) => setMonogram(e.target.value.toUpperCase())}
                    className="font-display w-full rounded-xl border border-[#341a55]/15 bg-white/80 px-3 py-2.5 text-center text-lg tracking-[0.2em] text-[#1b0d2e] uppercase outline-none focus:border-[#c9a46b]"
                    placeholder="A.L"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="orvelle-note"
                    className="mb-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#614b78] uppercase"
                  >
                    Inner Card Inscription
                  </label>
                  <input
                    id="orvelle-note"
                    type="text"
                    maxLength={48}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-xl border border-[#341a55]/15 bg-white/80 px-3.5 py-2.5 text-[13px] text-[#1b0d2e] outline-none focus:border-[#c9a46b]"
                    placeholder="For always..."
                  />
                </div>
              </div>

              {/* Reveal Action Button */}
              <button
                onClick={handleToggleOpen}
                onMouseEnter={() => onCursor(isOpen ? 'CLOSE' : 'UNBOX')}
                onMouseLeave={() => onCursor(null)}
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1b0d2e] py-4 text-[11px] font-medium tracking-[0.24em] text-[#f5e2b5] uppercase shadow-[0_18px_40px_-14px_rgba(27,13,46,0.5)] transition-all hover:scale-[1.02] hover:bg-[#341a55]"
              >
                {isOpen ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    Close the Coffret
                  </>
                ) : (
                  <>
                    <LockOpen className="h-3.5 w-3.5" />
                    Open the Velvet Box
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Interactive 3D Hinged Velvet Box Stage */}
          <div className="flex flex-col items-center justify-center lg:col-span-7">
            <div
              onClick={handleToggleOpen}
              onMouseEnter={() => onCursor(isOpen ? 'CLOSE' : 'UNBOX')}
              onMouseLeave={() => onCursor(null)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleToggleOpen();
              }}
              className="relative flex h-[430px] w-full max-w-[460px] flex-col items-center justify-center [perspective:1400px] select-none sm:h-[490px]"
            >
              {/* Soft Marble Pedestal Glow underneath */}
              <div className="pointer-events-none absolute bottom-6 h-14 w-[310px] rounded-[50%] bg-[#341a55]/18 blur-2xl" />

              {/* Golden Sparkle Burst when opened */}
              <AnimatePresence>
                {isOpen && (
                  <div
                    key={sparkleKey}
                    className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                  >
                    {Array.from({ length: 12 }).map((_, i) => {
                      const angle = (i / 12) * Math.PI * 2;
                      const dist = 145 + (i % 3) * 32;
                      return (
                        <motion.div
                          key={i}
                          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                          animate={{
                            x: Math.cos(angle) * dist,
                            y: Math.sin(angle) * dist - 40,
                            scale: [0, 1.3, 0],
                            opacity: [1, 0.95, 0],
                            rotate: 90,
                          }}
                          transition={{ duration: 1.15, ease: 'easeOut' }}
                          className="absolute text-[#c9a46b]"
                        >
                          <SparkleStar className="h-4 w-4" />
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </AnimatePresence>

              {/* Base Box Interior (Revealed Creation) */}
              <div
                className="relative z-10 flex h-[280px] w-[280px] flex-col items-center justify-center rounded-[2.2rem] p-5 shadow-[0_38px_80px_-24px_rgba(36,16,64,0.45)] sm:h-[315px] sm:w-[315px]"
                style={{ background: theme.baseBg }}
              >
                <div
                  className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.7rem] border border-white/25 p-4 shadow-inner"
                  style={{ background: theme.velvetInner }}
                >
                  {/* Creation Image rising slightly on reveal */}
                  <motion.div
                    animate={{
                      scale: isOpen ? 1 : 0.72,
                      y: isOpen ? -6 : 16,
                      opacity: isOpen ? 1 : 0.3,
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: isOpen ? 0.14 : 0 }}
                    className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-[#f5e2b5]/70 shadow-[0_18px_40px_-10px_rgba(27,13,46,0.45)] sm:h-40 sm:w-40"
                  >
                    <img
                      src={chosenPiece.image}
                      alt={chosenPiece.name}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>

                  <motion.div
                    animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 12 }}
                    transition={{ duration: 0.45, delay: isOpen ? 0.3 : 0 }}
                    className="mt-3 text-center"
                  >
                    <p
                      className={`font-display text-lg italic leading-tight ${
                        themeId === 'amethyst' ? 'text-[#f5e2b5]' : 'text-[#1b0d2e]'
                      }`}
                    >
                      “{note || 'Held in light, forever yours.'}”
                    </p>
                    <p
                      className={`mt-1 text-[9px] tracking-[0.26em] uppercase ${
                        themeId === 'amethyst' ? 'text-[#d4c4ec]/80' : 'text-[#614b78]'
                      }`}
                    >
                      {chosenPiece.name}
                    </p>
                  </motion.div>
                </div>

                {/* Hinged Velvet Lid (Front Embossed Exterior + Silk Satin Interior Lining) */}
                <motion.div
                  animate={{
                    rotateX: isOpen ? 126 : 0,
                    boxShadow: isOpen
                      ? '0 -12px 35px rgba(27, 13, 46, 0.18)'
                      : '0 22px 50px rgba(27, 13, 46, 0.34)',
                  }}
                  transition={{ duration: 0.92, ease: [0.32, 0.72, 0, 1] }}
                  style={{
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute inset-0 z-20 rounded-[2.2rem]"
                >
                  {/* Exterior Front Face */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[2.2rem] border border-white/35"
                    style={{
                      background: theme.lidBg,
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    {/* Gold silk ribbon strap */}
                    <div
                      className="pointer-events-none absolute inset-x-0 top-1/2 h-[18px] -translate-y-1/2 opacity-80 shadow-sm"
                      style={{ background: theme.ribbon }}
                    />
                    <div
                      className="pointer-events-none absolute inset-y-0 left-1/2 w-[18px] -translate-x-1/2 opacity-80 shadow-sm"
                      style={{ background: theme.ribbon }}
                    />

                    {/* Central Embossed Crest Seal */}
                    <div
                      className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#f5e2b5]/75 px-2 text-center shadow-[0_14px_30px_rgba(0,0,0,0.28)]"
                      style={{ background: theme.lidBg }}
                    >
                      <DiamondCrest
                        className={`h-5 w-5 ${
                          themeId === 'ivory' ? 'text-[#987236]' : 'text-[#f5e2b5]'
                        }`}
                      />
                      <span
                        className={`font-display mt-1 text-2xl font-medium tracking-[0.18em] ${
                          themeId === 'ivory' ? 'text-[#987236]' : 'embossed-gold'
                        }`}
                      >
                        {monogram || 'M.O'}
                      </span>
                      <span
                        className={`text-[7px] tracking-[0.32em] uppercase ${
                          themeId === 'ivory' ? 'text-[#614b78]' : 'text-[#f5e2b5]/80'
                        }`}
                      >
                        Paris
                      </span>
                    </div>
                  </div>

                  {/* Silk Satin Interior Lining (visible once hinged open!) */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-[2.2rem] border border-[#f5e2b5]/30 shadow-inner"
                    style={{
                      background: theme.velvetInner,
                      transform: 'rotateX(180deg)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    <DiamondCrest
                      className={`h-6 w-6 opacity-70 ${
                        themeId === 'amethyst' ? 'text-[#f5e2b5]' : 'text-[#987236]'
                      }`}
                    />
                    <p
                      className={`font-display mt-2 text-xl italic tracking-[0.12em] ${
                        themeId === 'amethyst' ? 'text-[#f5e2b5]' : 'text-[#341a55]'
                      }`}
                    >
                      Maison Orvélle
                    </p>
                    <p
                      className={`mt-1 text-[8px] tracking-[0.32em] uppercase opacity-75 ${
                        themeId === 'amethyst' ? 'text-[#e8dff4]' : 'text-[#614b78]'
                      }`}
                    >
                      Place Vendôme · Paris
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Subtle helper hint below box */}
              <div className="mt-8 flex items-center gap-2 text-[10.5px] tracking-[0.24em] text-[#614b78] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#c9a46b]" />
                <span>{isOpen ? 'Click to gently close coffret' : 'Click the coffret to unbox'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
