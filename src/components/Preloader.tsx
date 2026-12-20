import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DiamondCrest, SparkleStar } from './BrandMark';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1550;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(1, elapsed / duration);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - pct, 2.4);
      setProgress(Math.round(eased * 100));

      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 720);
        }, 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="orvelle-preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#f7f3fb] via-[#eee5f7] to-[#e4d8f2]"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.9),rgba(212,196,236,0.22)_46%,transparent_72%)]" />

          {/* Subtle rotating hairline ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#341a55]/10"
          >
            <SparkleStar className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 text-[#c9a46b]" />
            <SparkleStar className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 text-[#947ead]" />
          </motion.div>

          <div className="relative z-10 flex flex-col items-center">
            <DiamondCrest className="mb-5 h-12 w-12 text-[#341a55]" animated />

            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.38em' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[10px] font-medium text-[#614b78] uppercase"
            >
              Place Vendôme · Paris
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-2 text-5xl font-light italic tracking-tight text-[#1b0d2e] md:text-6xl"
            >
              Maison Orvélle
            </motion.h1>

            {/* Hairline loading bar */}
            <div className="mt-9 flex w-56 flex-col items-center gap-3">
              <div className="relative h-[1px] w-full overflow-hidden bg-[#341a55]/15">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#987236] via-[#c9a46b] to-[#341a55]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex w-full items-center justify-between text-[10px] tracking-[0.28em] text-[#614b78] uppercase">
                <span>Preparing Salon</span>
                <span className="tabular-nums font-medium text-[#341a55]">
                  {String(progress).padStart(3, '0')}%
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setDone(true);
              setTimeout(onComplete, 450);
            }}
            className="absolute bottom-8 text-[10px] tracking-[0.28em] text-[#614b78]/80 uppercase transition-colors hover:text-[#1b0d2e]"
          >
            Enter Salon
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
