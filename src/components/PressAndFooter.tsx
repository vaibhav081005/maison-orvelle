import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Check, ArrowRight, MapPin } from 'lucide-react';
import { PRESS_QUOTES } from '../data/catalogue';
import { DiamondCrest, SparkleStar } from './BrandMark';

export function PressAndFooter({ onCursor }: { onCursor: (label: string | null) => void }) {
  const [activePressIdx, setActivePressIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const activeQuote = PRESS_QUOTES[activePressIdx];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <>
      {/* Press Laurel & Pull Quote Band */}
      <section className="relative overflow-hidden border-t border-[#341a55]/10 bg-[#fbf9fd] py-20 md:py-24">
        <div className="mx-auto max-w-[1160px] px-6 text-center md:px-12">
          <div className="mb-8 flex items-center justify-center gap-3 text-[10px] tracking-[0.34em] text-[#987236] uppercase">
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
              <p className="mt-4 text-[10.5px] tracking-[0.26em] text-[#947ead] uppercase">
                {activeQuote.publication} · {activeQuote.issue}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-[#341a55]/10 pt-8">
            {PRESS_QUOTES.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setActivePressIdx(idx)}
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

      {/* Architectural Nocturnal Plum Footer */}
      <footer className="relative overflow-hidden bg-gradient-to-b from-[#160a28] via-[#120720] to-[#0b0415] pt-20 pb-10 text-[#fbf9fd]">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[300px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(201,164,107,0.18),transparent_70%)] blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
            {/* Private Dispatch Newsletter */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-[#f5e2b5]">
                <DiamondCrest className="h-6 w-6" />
                <span className="text-[10px] tracking-[0.34em] uppercase">
                  Private Salon Dispatch
                </span>
              </div>
              <h3 className="font-display mt-4 text-3xl font-light italic text-white md:text-4xl">
                Invitations to rare viewings & new solitaires.
              </h3>

              <form onSubmit={handleSubscribe} className="mt-7 max-w-md">
                {subscribed ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 rounded-full border border-[#f5e2b5]/40 bg-[#f5e2b5]/10 px-5 py-3.5 text-[12px] text-[#f5e2b5]"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f5e2b5] text-[#1b0d2e]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                    <span>Your name has been inscribed in our Place Vendôme ledger.</span>
                  </motion.div>
                ) : (
                  <div className="flex items-center rounded-full border border-white/18 bg-white/6 p-1.5 pl-5 focus-within:border-[#f5e2b5]/60">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@domain.com"
                      aria-label="Email address for private salon invitations"
                      className="flex-1 bg-transparent text-[13px] text-white placeholder-[#d4c4ec]/50 outline-none"
                    />
                    <button
                      type="submit"
                      onMouseEnter={() => onCursor('JOIN')}
                      onMouseLeave={() => onCursor(null)}
                      className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f5e2b5] to-[#c9a46b] px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-[#1b0d2e] uppercase transition-transform hover:scale-105"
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
                <p className="mb-4 text-[10px] tracking-[0.28em] text-[#c9a46b] uppercase">
                  Collections
                </p>
                <ul className="space-y-2.5 text-[13px] text-[#d4c4ec]/80">
                  {['Lumière Bridal', 'Aurore', 'Jardin Lilas', 'Nocturne Salon', 'Bespoke Orders'].map((item) => (
                    <li key={item}>
                      <a href="#collection" className="transition-colors hover:text-[#f5e2b5]">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-4 text-[10px] tracking-[0.28em] text-[#c9a46b] uppercase">
                  The Maison
                </p>
                <ul className="space-y-2.5 text-[13px] text-[#d4c4ec]/80">
                  <li>
                    <a href="#manifesto" className="transition-colors hover:text-[#f5e2b5]">
                      Heritage · 1928
                    </a>
                  </li>
                  <li>
                    <a href="#atelier" className="transition-colors hover:text-[#f5e2b5]">
                      Place Vendôme Atelier
                    </a>
                  </li>
                  <li>
                    <a href="#nocturne" className="transition-colors hover:text-[#f5e2b5]">
                      Ethical Provenance
                    </a>
                  </li>
                  <li>
                    <a href="#gifting" className="transition-colors hover:text-[#f5e2b5]">
                      L’Art d’Offrir
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="mb-4 text-[10px] tracking-[0.28em] text-[#c9a46b] uppercase">
                  Salons
                </p>
                <ul className="space-y-2.5 text-[13px] text-[#d4c4ec]/80">
                  {['Paris · Place Vendôme', 'Milan · Via Montenapoleone', 'Kyoto · Gion', 'Mumbai · Kala Ghoda', 'New York · Fifth Ave'].map((city) => (
                    <li key={city} className="flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 shrink-0 text-[#c9a46b]/70" />
                      <span>{city}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Monumental Watermark Wordmark */}
          <div className="flex flex-col items-center justify-between gap-6 py-10">
            <p className="font-display select-none text-center text-[clamp(4.2rem,14vw,13.5rem)] leading-[0.82] font-light italic tracking-[-0.03em] text-white/[0.08]">
              Maison Orvélle
            </p>
          </div>

          {/* Bottom Legal & Back to Top */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[10.5px] tracking-[0.2em] text-[#d4c4ec]/55 uppercase sm:flex-row">
            <p>© 2026 Maison Orvélle · Haute Joaillerie Showcase</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              onMouseEnter={() => onCursor('TOP')}
              onMouseLeave={() => onCursor(null)}
              className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[#f5e2b5] transition-colors hover:border-[#f5e2b5]/50 hover:bg-white/6"
            >
              <span>Return to Light</span>
              <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
