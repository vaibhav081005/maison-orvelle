import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';

const STANDARDS = [
  {
    id: 'gold750',
    tab: '18K · 750',
    stamp: '750',
    sub: '18 KARAT',
    ringText: 'MAISON ORVÉLLE',
    bottomText: 'FAIRMINED GOLD',
    title: '75.0% pure fine gold, tempered for silk radiance.',
    desc: 'Alloyed exclusively with recycled silver and subtle palladium-copper to achieve our whisper-warm champagne hue — never brash, never brittle.',
    primaryPct: 75,
    primaryLabel: 'Fine 24K Gold · 75.0%',
    secondaryLabel: 'Champagne Alloy · 25.0%',
    rateLabel: 'Atelier standard',
    rateValue: 'Paris Assay Stamp',
    enamelA: '#4b2670',
    enamelB: '#1d0d33',
  },
  {
    id: 'plat950',
    tab: '950 · PT',
    stamp: '950',
    sub: 'PLATINUM',
    ringText: 'PLACE VENDÔME',
    bottomText: 'PURE PLATINUM',
    title: '95.0% naturally white platinum, forged for eternity.',
    desc: 'Denser and calmer than white gold, our 950 platinum talons hold Type IIa diamonds in absolute stillness with zero plating ever required.',
    primaryPct: 95,
    primaryLabel: 'Pure Platinum · 95.0%',
    secondaryLabel: 'Ruthenium Hardener · 5.0%',
    rateLabel: 'Hallmark symbol',
    rateValue: 'Dog’s Head · Paris',
    enamelA: '#2d2444',
    enamelB: '#120b20',
  },
];

export function HallmarkSeal() {
  const [idx, setIdx] = useState(0);
  const current = STANDARDS[idx];

  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);

  return (
    <section
      id="hallmark"
      className="relative overflow-hidden border-y border-[#341a55]/10 bg-[#fbf9fd] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Animated Engraved Gold & Amethyst Medallion */}
          <div className="flex items-center justify-center lg:col-span-6">
            <motion.div
              key={current.id}
              initial={{ rotateY: -22, scale: 0.94, opacity: 0.7 }}
              animate={{ rotateY: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[390px] drop-shadow-[0_32px_60px_rgba(36,16,64,0.22)]"
            >
              <svg viewBox="-205 -205 410 410" className="h-auto w-full" aria-label={`Orvélle hallmark seal ${current.stamp}`}>
                <defs>
                  <linearGradient id="orvFoil" x1="0" y1="0.1" x2="0.95" y2="0.8">
                    <stop offset="0%" stopColor="#8e692f" />
                    <stop offset="28%" stopColor="#f5e2b5" />
                    <stop offset="48%" stopColor="#fff6dc" />
                    <stop offset="72%" stopColor="#c9a46b" />
                    <stop offset="100%" stopColor="#8e692f" />
                  </linearGradient>
                  <radialGradient id="orvEnamel" cx="38%" cy="32%" r="72%">
                    <stop offset="0%" stopColor={current.enamelA} />
                    <stop offset="100%" stopColor={current.enamelB} />
                  </radialGradient>
                  <path id="orvTopArc" d="M -108 0 A 108 108 0 0 1 108 0" />
                  <path id="orvBotArc" d="M -116 0 A 116 116 0 0 0 116 0" />
                </defs>

                {/* Slowly Rotating Outer Filigree Ring */}
                <g className="animate-orbit-slow" style={{ transformOrigin: '0px 0px' }}>
                  <circle r="192" fill="none" stroke="url(#orvFoil)" strokeWidth="0.9" />
                  <circle r="184" fill="none" stroke="url(#orvFoil)" strokeWidth="0.7" strokeDasharray="1.5 6" />
                  {petals.map((deg) => (
                    <g key={deg} transform={`rotate(${deg})`}>
                      <path
                        d="M 0 -142 Q -13 -160 0 -179 Q 13 -160 0 -142 Z"
                        fill="none"
                        stroke="url(#orvFoil)"
                        strokeWidth="1"
                      />
                      <circle cy="-160" r="2.2" fill="url(#orvFoil)" />
                    </g>
                  ))}
                </g>

                {/* Center Enamel Medallion */}
                <circle r="138" fill="url(#orvEnamel)" stroke="url(#orvFoil)" strokeWidth="3.2" />
                <circle r="130" fill="none" stroke="url(#orvFoil)" strokeWidth="0.8" />
                <circle r="125" fill="none" stroke="url(#orvFoil)" strokeWidth="1.8" strokeDasharray="1 5" />
                <circle r="90" fill="none" stroke="url(#orvFoil)" strokeWidth="0.7" opacity="0.7" />

                {/* Curved Engraved Legend */}
                <text
                  fill="url(#orvFoil)"
                  fontSize="12"
                  letterSpacing="5.5"
                  fontWeight="500"
                  textAnchor="middle"
                >
                  <textPath href="#orvTopArc" startOffset="50%">
                    {current.ringText}
                  </textPath>
                </text>
                <text
                  fill="url(#orvFoil)"
                  fontSize="10.5"
                  letterSpacing="5"
                  fontWeight="500"
                  textAnchor="middle"
                >
                  <textPath href="#orvBotArc" startOffset="50%">
                    {current.bottomText}
                  </textPath>
                </text>

                {/* Central Stamp */}
                <text
                  y="14"
                  textAnchor="middle"
                  fill="url(#orvFoil)"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontSize="74"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  {current.stamp}
                </text>
                <text
                  y="44"
                  textAnchor="middle"
                  fill="url(#orvFoil)"
                  fontSize="11"
                  letterSpacing="4.5"
                >
                  {current.sub}
                </text>

                {/* Compass diamond stars */}
                <path d="M 0 -72 L 5 -61 L 0 -50 L -5 -61 Z" fill="url(#orvFoil)" />
                <path d="M -112 -4 L -106 0 L -112 4 L -118 0 Z" fill="url(#orvFoil)" />
                <path d="M 112 -4 L 118 0 L 112 4 L 106 0 Z" fill="url(#orvFoil)" />
              </svg>
            </motion.div>
          </div>

          {/* Right Purity Guide & Live Alloy Breakdown */}
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.34em] text-[#987236] uppercase">
              <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
              <span>Provenance & Fineness</span>
            </div>
            <h2 className="font-display text-[clamp(2.6rem,5.2vw,4.7rem)] leading-[0.95] font-light text-[#1b0d2e]">
              Read the <span className="italic text-plum-velvet">hallmark.</span>
            </h2>

            {/* Switch Tabs */}
            <div className="mt-7 inline-flex items-center gap-1 rounded-full border border-[#341a55]/14 bg-[#f2ecf8] p-1">
              {STANDARDS.map((s, i) => {
                const active = i === idx;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      crystalAudio.clickFacet();
                      setIdx(i);
                    }}
                    className={`relative rounded-full px-6 py-2 font-mono text-[11px] font-medium tracking-[0.2em] transition-colors ${
                      active ? 'text-[#f5e2b5]' : 'text-[#614b78] hover:text-[#1b0d2e]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hallmark-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#1b0d2e]"
                      />
                    )}
                    <span className="relative z-10">{s.tab}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="mt-6"
              >
                <p className="font-display text-2xl font-medium italic text-[#1b0d2e] md:text-3xl">
                  {current.title}
                </p>
                <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-[#614b78]">
                  {current.desc}
                </p>

                {/* Animated Composition Bar */}
                <div className="mt-7 max-w-lg">
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#e6dcef]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${current.primaryPct}%` }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-gradient-to-r from-[#8f6a2f] via-[#c9a46b] to-[#f5e2b5]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#614b78] uppercase">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#c9a46b]" />
                      {current.primaryLabel}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#d4c4ec]" />
                      {current.secondaryLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-7 inline-flex items-center gap-4 rounded-2xl border border-[#341a55]/12 bg-[#f5effa] px-5 py-3">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#947ead] uppercase">
                    {current.rateLabel}
                  </span>
                  <strong className="font-display text-xl italic text-[#1b0d2e]">
                    {current.rateValue}
                  </strong>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 4 Pledges Row */}
            <div className="mt-10 grid grid-cols-2 gap-5 border-t border-[#341a55]/10 pt-8 sm:grid-cols-4">
              {[
                { h: 'Hallmarked', p: 'Paris Assay 750 / 950' },
                { h: 'Certified', p: 'GIA dossier per stone' },
                { h: 'Traceable', p: 'Conflict-free origin' },
                { h: 'Lifetime Care', p: 'Annual polish & check' },
              ].map((item) => (
                <div key={item.h}>
                  <p className="font-display text-lg font-medium italic text-[#1b0d2e]">
                    {item.h}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#614b78]">{item.p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
