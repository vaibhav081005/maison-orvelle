import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Check, ArrowRight, MapPin } from 'lucide-react';
import { PRESS_QUOTES } from '../data/catalogue';
import { DiamondCrest, SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';

export function PressAndFooter({ onCursor }: { onCursor: (label: string | null) => void }) {
  const [activePressIdx, setActivePressIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Interactive cursor spotlight revealing molten gold & amethyst inlay inside the debossed marble signature!
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });
  const brandRef = useRef<HTMLAnchorElement | null>(null);

  const activeQuote = PRESS_QUOTES[activePressIdx];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    crystalAudio.openCoffret();
    setSubscribed(true);
  };

  const handleBrandMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = brandRef.current?.getBoundingClientRect();
    if (!rect) return;
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <>
      {/* Press Laurel & Pull Quote Band */}
      <section className="relative overflow-hidden border-t border-[#341a55]/10 bg-[#fbf9fd] py-20 md:py-24">
        <div className="mx-auto max-w-[1160px] px-6 text-center md:px-12">
          <div className="mb-8 flex items-center justify-center gap-3 font-mono text-[10px] tracking-[0.34em] text-[#987236] uppercase">
            <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
            <span>In the Press</span>
            <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeQuote.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45 }}
              className="mx-auto min-h-[120px] max-w-3xl"
            >
              <blockquote className="font-display text-[clamp(1.6rem,3.3vw,2.6rem)] leading-[1.28] font-light italic text-[#1b0d2e]">
                {activeQuote.quote}
              </blockquote>
              <p className="mt-4 font-mono text-[10px] tracking-[0.26em] text-[#947ead] uppercase">
                {activeQuote.publication} · {activeQuote.issue}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-[#341a55]/10 pt-8">
            {PRESS_QUOTES.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => {
                  crystalAudio.clickFacet();
                  setActivePressIdx(idx);
                }}
                className={`font-display text-sm tracking-[0.28em] uppercase transition-all ${
                  idx === activePressIdx
                    ? 'scale-105 font-semibold text-[#1b0d2e]'
                    : 'text-[#947ead]/75 hover:text-[#341a55]'
                }`}
              >
                {q.publication}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Physically Debossed Marble & Molten Gold-Amethyst Footer */}
      <footer className="relative overflow-hidden border-t border-[#341a55]/10 bg-gradient-to-b from-[#f1ebf7] via-[#ebe3f3] to-[#e6dcf0] pt-20 pb-8 text-[#1b0d2e]">
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-12 border-b border-[#341a55]/12 pb-16 lg:grid-cols-12">
            {/* Private Dispatch Newsletter */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-[#987236]">
                <DiamondCrest className="h-6 w-6" />
                <span className="font-mono text-[10px] tracking-[0.34em] uppercase">
                  Private Salon Dispatch
                </span>
              </div>
              <h3 className="font-display mt-4 text-3xl font-light italic text-[#1b0d2e] md:text-4xl">
                View it in Place Vendôme, or privately at home.
              </h3>

              <form onSubmit={handleSubscribe} className="mt-7 max-w-md">
                {subscribed ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 rounded-full border border-[#c9a46b]/55 bg-white/80 px-5 py-3.5 text-[12px] text-[#1b0d2e]"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1b0d2e] text-[#f5e2b5]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                    <span>Inscribed in the Place Vendôme ledger.</span>
                  </motion.div>
                ) : (
                  <div className="flex items-center rounded-full border border-[#341a55]/18 bg-white/75 p-1.5 pl-5 shadow-sm focus-within:border-[#c9a46b]">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@domain.com"
                      aria-label="Email address for private salon invitations"
                      className="flex-1 bg-transparent text-[13px] text-[#1b0d2e] placeholder-[#947ead] outline-none"
                    />
                    <button
                      type="submit"
                      onMouseEnter={() => onCursor('JOIN')}
                      onMouseLeave={() => onCursor(null)}
                      className="flex items-center gap-1.5 rounded-full bg-[#1b0d2e] px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-[#f5e2b5] uppercase transition-transform hover:scale-105"
                    >
                      Inscribe
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* Footer Directory Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-14">
              <div>
                <p className="mb-4 font-mono text-[10px] tracking-[0.28em] text-[#987236] uppercase">
                  Collections
                </p>
                <ul className="space-y-2.5 text-[13px] text-[#4b3564]">
                  {[
                    ['Lumière Bridal', '#collection'],
                    ['The Day Dial', '#hours'],
                    ['Nocturne 3D', '#nocturne'],
                    ['Solstice Edit', '#solstice'],
                    ['Find Your Edit', '#discover'],
                  ].map(([item, href]) => (
                    <li key={item}>
                      <a href={href} className="transition-colors hover:text-[#1b0d2e]">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-4 font-mono text-[10px] tracking-[0.28em] text-[#987236] uppercase">
                  The Maison
                </p>
                <ul className="space-y-2.5 text-[13px] text-[#4b3564]">
                  <li>
                    <a href="#manifesto" className="transition-colors hover:text-[#1b0d2e]">
                      Heritage · 1928
                    </a>
                  </li>
                  <li>
                    <a href="#hallmark" className="transition-colors hover:text-[#1b0d2e]">
                      Assay Hallmark
                    </a>
                  </li>
                  <li>
                    <a href="#atelier" className="transition-colors hover:text-[#1b0d2e]">
                      Place Vendôme
                    </a>
                  </li>
                  <li>
                    <a href="#gifting" className="transition-colors hover:text-[#1b0d2e]">
                      Velvet Coffret
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="mb-4 font-mono text-[10px] tracking-[0.28em] text-[#987236] uppercase">
                  Salons
                </p>
                <ul className="space-y-2.5 text-[13px] text-[#4b3564]">
                  {[
                    'Paris · Place Vendôme',
                    'Milan · Montenapoleone',
                    'Kyoto · Gion',
                    'Mumbai · Kala Ghoda',
                    'New York · Fifth Ave',
                  ].map((city) => (
                    <li key={city} className="flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 shrink-0 text-[#c9a46b]" />
                      <span>{city}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Meta Bar */}
          <div className="mt-7 flex flex-col items-center justify-between gap-3 text-[10.5px] font-mono tracking-[0.18em] text-[#614b78] uppercase sm:flex-row">
            <p>Crafted in Paris · © 2026 Maison Orvélle</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              onMouseEnter={() => onCursor('TOP')}
              onMouseLeave={() => onCursor(null)}
              className="group flex items-center gap-2 rounded-full border border-[#341a55]/18 bg-white/60 px-4 py-1.5 text-[#1b0d2e] transition-colors hover:border-[#c9a46b]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* PHYSICALLY DEBOSSED MARBLE LETTERPRESS SIGNATURE WITH CURSOR GOLD-INLAY REVEAL */}
          <a
            ref={brandRef}
            href="#top"
            onMouseMove={handleBrandMove}
            onMouseEnter={() => {
              crystalAudio.hoverTick();
              onCursor('GOLD');
            }}
            onMouseLeave={() => {
              setGlow((g) => ({ ...g, active: false }));
              onCursor(null);
            }}
            aria-label="Maison Orvélle — Back to top"
            className="relative mt-6 block w-full overflow-hidden py-4"
          >
            {/* Base carved letterpress SVG */}
            <svg viewBox="0 0 1200 245" className="block h-auto w-full" aria-hidden="true">
              <defs>
                <linearGradient id="orvCavity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d9cde6" />
                  <stop offset="100%" stopColor="#e5dbef" />
                </linearGradient>
                <filter id="orvDeboss" x="-4%" y="-14%" width="108%" height="128%" colorInterpolationFilters="sRGB">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="1" result="rimBlur" />
                  <feOffset in="rimBlur" dx="0.4" dy="2.2" result="rimShift" />
                  <feComposite in="rimShift" in2="SourceAlpha" operator="out" result="rimMask" />
                  <feFlood floodColor="#ffffff" floodOpacity="0.95" result="rimWhite" />
                  <feComposite in="rimWhite" in2="rimMask" operator="in" result="bottomLight" />
                  <feGaussianBlur in="SourceAlpha" stdDeviation="3.4" result="softBlur" />
                  <feOffset in="softBlur" dx="0.8" dy="3.6" result="softShift" />
                  <feComposite in="SourceAlpha" in2="softShift" operator="out" result="softMask" />
                  <feFlood floodColor="#23103b" floodOpacity="0.16" result="softColor" />
                  <feComposite in="softColor" in2="softMask" operator="in" result="softInner" />
                  <feMerge>
                    <feMergeNode in="bottomLight" />
                    <feMergeNode in="SourceGraphic" />
                    <feMergeNode in="softInner" />
                  </feMerge>
                </filter>
                <g id="orvBrandShape">
                  {/* Diamond star emblem */}
                  <path d="M128 36 L192 98 L128 208 L64 98 Z" />
                  <path d="M128 60 L166 98 L128 164 L90 98 Z" fillOpacity="0" />
                  <text
                    x="245"
                    y="196"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                    fontSize="248"
                    fontWeight="600"
                    fontStyle="italic"
                    letterSpacing="-4"
                  >
                    Orvélle
                  </text>
                </g>
              </defs>
              <g filter="url(#orvDeboss)" fill="url(#orvCavity)">
                <use href="#orvBrandShape" />
              </g>
            </svg>

            {/* Molten Champagne Gold + Royal Amethyst Inlay Revealed Under Cursor Spotlight! */}
            <div
              className="pointer-events-none absolute inset-0 py-4 transition-opacity duration-300"
              style={{
                opacity: glow.active ? 1 : 0.22,
                maskImage: glow.active
                  ? `radial-gradient(280px circle at ${glow.x}% ${glow.y}%, black 0%, rgba(0,0,0,0.6) 45%, transparent 100%)`
                  : 'linear-gradient(110deg, transparent 30%, black 50%, transparent 70%)',
                WebkitMaskImage: glow.active
                  ? `radial-gradient(280px circle at ${glow.x}% ${glow.y}%, black 0%, rgba(0,0,0,0.6) 45%, transparent 100%)`
                  : 'linear-gradient(110deg, transparent 30%, black 50%, transparent 70%)',
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 1200 245" className="block h-auto w-full">
                <defs>
                  <linearGradient id="orvMoltenGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8c6322" />
                    <stop offset="28%" stopColor="#e5c57e" />
                    <stop offset="52%" stopColor="#fff2c9" />
                    <stop offset="76%" stopColor="#c9a46b" />
                    <stop offset="100%" stopColor="#8c6322" />
                  </linearGradient>
                  <linearGradient id="orvAmethystGem" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="50%" stopColor="#5b21b6" />
                    <stop offset="100%" stopColor="#2e1065" />
                  </linearGradient>
                </defs>
                <path d="M128 36 L192 98 L128 208 L64 98 Z" fill="url(#orvAmethystGem)" />
                <path d="M128 36 L128 208 L64 98 Z" fill="#ffffff" fillOpacity="0.16" />
                <text
                  x="245"
                  y="196"
                  fill="url(#orvMoltenGold)"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontSize="248"
                  fontWeight="600"
                  fontStyle="italic"
                  letterSpacing="-4"
                >
                  Orvélle
                </text>
              </svg>
            </div>
          </a>
        </div>
      </footer>
    </>
  );
}
