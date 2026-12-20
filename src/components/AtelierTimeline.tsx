import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparkleStar } from './BrandMark';
import { ATELIER_STAGES, CAMPAIGN_MEDIA } from '../data/catalogue';

export function AtelierTimeline({ onCursor }: { onCursor: (label: string | null) => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ATELIER_STAGES[activeIdx];

  return (
    <section
      id="atelier"
      className="relative overflow-hidden bg-gradient-to-b from-[#fbf9fd] via-[#f5effa] to-[#fbf9fd] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5 text-[10px] font-medium tracking-[0.34em] text-[#987236] uppercase">
              <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
              <span>Chapter V · Savoir-Faire</span>
            </div>
            <h2 className="font-display text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[0.95] font-light text-[#1b0d2e]">
              Inside the <span className="italic text-plum-velvet">Atelier</span>
            </h2>
          </div>

          <p className="max-w-md text-[13.5px] leading-relaxed text-[#614b78]">
            Four quiet disciplines performed beneath north-facing skylights at 24 Place
            Vendôme. Select any stage to inspect the craft behind every Orvélle setting.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Interactive Stage Selector */}
          <div className="space-y-3 lg:col-span-5">
            {ATELIER_STAGES.map((stage, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={stage.number}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => onCursor('STAGE')}
                  onMouseLeave={() => onCursor(null)}
                  className={`group relative w-full overflow-hidden rounded-[1.6rem] border p-5 text-left transition-all duration-400 ${
                    active
                      ? 'border-[#c9a46b]/55 bg-white shadow-[0_24px_60px_-28px_rgba(36,16,64,0.22)]'
                      : 'border-[#341a55]/10 bg-white/45 hover:border-[#341a55]/25 hover:bg-white/75'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="atelier-active-accent"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute inset-y-4 left-0 w-[3px] rounded-full bg-gradient-to-b from-[#987236] via-[#c9a46b] to-[#b69edc]"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4 pl-2">
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-[10.5px] font-semibold tracking-[0.26em] ${
                            active ? 'text-[#987236]' : 'text-[#947ead]'
                          }`}
                        >
                          {stage.number}
                        </span>
                        <span className="text-[10px] tracking-[0.18em] text-[#947ead] uppercase">
                          {stage.duration}
                        </span>
                      </div>
                      <h3 className="font-display mt-1 text-2xl font-medium italic text-[#1b0d2e]">
                        {stage.title}
                      </h3>
                      <p className="text-[11px] tracking-[0.08em] text-[#614b78]">
                        {stage.french}
                      </p>
                    </div>

                    <div
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                        active
                          ? 'border-[#c9a46b] bg-[#1b0d2e] text-[#f5e2b5]'
                          : 'border-[#341a55]/15 text-[#614b78]'
                      }`}
                    >
                      <SparkleStar className="h-3 w-3" />
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden pl-2"
                      >
                        <p className="mt-3 text-[13px] leading-relaxed text-[#614b78]">
                          {stage.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Right Editorial Photography + Dynamic Precision Overlay */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2.2rem] border border-white/85 bg-white p-2.5 shadow-[0_38px_90px_-30px_rgba(36,16,64,0.25)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.8rem]">
                <img
                  src={CAMPAIGN_MEDIA.atelier}
                  alt="Master Parisian jeweler setting a white diamond with brass tweezers at Place Vendôme"
                  className="h-full w-full object-cover transition-all duration-700"
                  style={{
                    transform: `scale(${1.01 + activeIdx * 0.025})`,
                    filter: `brightness(${0.92 + activeIdx * 0.03}) contrast(1.06)`,
                  }}
                />

                {/* Subtle vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#180a29]/80 via-[#180a29]/15 to-transparent" />

                {/* Animated Precision Loupe Crosshair */}
                <motion.div
                  animate={{
                    left: `${[60, 82, 76, 46][activeIdx]}%`,
                    top: `${[47, 74, 58, 61][activeIdx]}%`,
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#f5e2b5]/65 bg-[#f5e2b5]/5 backdrop-blur-[1px]">
                    <div className="h-2 w-2 rounded-full bg-[#f5e2b5] shadow-[0_0_14px_rgba(245,226,181,0.9)]" />
                    <span className="absolute -bottom-6 whitespace-nowrap rounded-full bg-[#180a29]/75 px-2.5 py-0.5 text-[9px] tracking-[0.22em] text-[#f5e2b5] uppercase backdrop-blur-sm">
                      Stage {current.number}
                    </span>
                  </div>
                </motion.div>

                {/* Bottom Glass Caption Bar */}
                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.number}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35 }}
                      className="max-w-md"
                    >
                      <p className="text-[9.5px] tracking-[0.28em] text-[#f5e2b5] uppercase">
                        {current.french} · {current.duration}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#f3edf9]/90">
                        {current.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="glass-nocturne rounded-2xl px-5 py-3 text-right">
                    <p className="text-[9px] tracking-[0.24em] text-[#d4c4ec]/80 uppercase">
                      {current.metricLabel}
                    </p>
                    <p className="font-display text-2xl font-light italic text-[#f5e2b5]">
                      {current.metricValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
