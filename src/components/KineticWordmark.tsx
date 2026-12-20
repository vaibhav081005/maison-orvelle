import { useState } from 'react';
import { motion } from 'framer-motion';
import { crystalAudio } from '../utils/crystalAudio';

const WORD = 'Heirloom';

export function KineticWordmark() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const letters = WORD.split('');

  return (
    <section
      aria-label="Maison Orvélle craft signature"
      className="relative overflow-hidden bg-gradient-to-b from-[#130822] via-[#1c0c31] to-[#110620] py-28 text-center md:py-36"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(201,164,107,0.16),transparent_68%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6">
        <p className="font-mono text-[10px] tracking-[0.38em] text-[#c9a46b] uppercase">
          Hand-Forged in Paris · Since 1928
        </p>

        <div
          onMouseLeave={() => setHoverIdx(null)}
          className="mt-6 flex items-center justify-center select-none"
        >
          {letters.map((char, i) => {
            const dist = hoverIdx === null ? 99 : Math.abs(i - hoverIdx);
            const lift = dist === 0 ? -24 : dist === 1 ? -12 : dist === 2 ? -4 : 0;
            const scale = dist === 0 ? 1.14 : dist === 1 ? 1.06 : 1;
            const skew =
              hoverIdx === null ? 0 : dist === 0 ? -8 : i < hoverIdx ? 4 : -4;
            const illuminated = dist <= 1;

            return (
              <motion.span
                key={i}
                onMouseEnter={() => {
                  setHoverIdx(i);
                  crystalAudio.hoverTick();
                }}
                animate={{
                  y: lift,
                  scale,
                  skewX: skew,
                  color: illuminated ? '#f5e2b5' : 'rgba(232,223,244,0.88)',
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                style={{
                  textShadow:
                    dist === 0
                      ? '0 0 42px rgba(245,226,181,0.55)'
                      : dist === 1
                        ? '0 0 22px rgba(182,158,220,0.35)'
                        : 'none',
                }}
                className="font-display inline-block cursor-pointer text-[clamp(4.2rem,15vw,13.5rem)] leading-[0.9] font-light italic tracking-[-0.02em]"
              >
                {char}
              </motion.span>
            );
          })}
        </div>

        <p className="mt-8 text-[12px] tracking-[0.2em] text-[#d4c4ec]/70 uppercase">
          Glide across the letters · Crafted to outlast generations
        </p>
      </div>
    </section>
  );
}
