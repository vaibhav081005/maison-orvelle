import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SparkleStar } from './BrandMark';
import prodAmethystImg from '../assets/prod-amethyst-ring.jpg';
import prodPearlImg from '../assets/prod-pearl-choker.jpg';

const WORDS =
  'We do not chase brilliance. We sculpt quiet architecture around a stone until light has no choice but to stay.'.split(
    ' '
  );

function IlluminatedWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const start = index / total;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const isAccent = ['brilliance.', 'architecture', 'light', 'stay.'].includes(word);

  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block transition-colors ${
        isAccent ? 'font-normal italic text-[#987236]' : 'text-[#1b0d2e]'
      }`}
    >
      {word}
    </motion.span>
  );
}

export function Manifesto() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'center 35%'],
  });

  const { scrollYProgress: imgScroll } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const leftFloat = useTransform(imgScroll, [0, 1], [48, -56]);
  const rightFloat = useTransform(imgScroll, [0, 1], [-36, 52]);

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative overflow-hidden bg-[#fbf9fd] py-24 md:py-36"
    >
      {/* Subtle lilac aura */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[560px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(216,200,238,0.45),transparent_70%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Floating Plinth Photo */}
          <motion.div
            style={{ y: leftFloat }}
            className="hidden lg:col-span-2 lg:block"
          >
            <div className="overflow-hidden rounded-[1.8rem] border border-white bg-white p-1.5 shadow-[0_28px_60px_-24px_rgba(36,16,64,0.22)]">
              <img
                src={prodAmethystImg}
                alt="Pastel lavender amethyst and diamond halo ring"
                className="aspect-[4/5] w-full rounded-[1.45rem] object-cover"
              />
            </div>
            <p className="mt-3 text-center text-[9.5px] tracking-[0.26em] text-[#947ead] uppercase">
              Study I · Violette
            </p>
          </motion.div>

          {/* Center Scroll-Illuminated Quote */}
          <div className="flex flex-col items-center text-center lg:col-span-8">
            <div className="mb-8 flex items-center gap-3 text-[10px] font-medium tracking-[0.34em] text-[#987236] uppercase">
              <span className="h-[1px] w-10 bg-[#c9a46b]/60" />
              <span>The Maison Ethos</span>
              <span className="h-[1px] w-10 bg-[#c9a46b]/60" />
            </div>

            <h2 className="font-display max-w-4xl text-[clamp(2.25rem,5vw,4.35rem)] leading-[1.12] font-light tracking-[-0.015em]">
              {WORDS.map((word, idx) => (
                <IlluminatedWord
                  key={idx}
                  word={word}
                  index={idx}
                  total={WORDS.length}
                  progress={scrollYProgress}
                />
              ))}
            </h2>

            <div className="mt-10 flex items-center gap-4">
              <SparkleStar className="h-3.5 w-3.5 text-[#c9a46b]" />
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#614b78] uppercase">
                Céline Orvélle · Artistic Director
              </p>
              <SparkleStar className="h-3.5 w-3.5 text-[#c9a46b]" />
            </div>

            {/* Three poetic craft pillars */}
            <div className="mt-14 grid w-full max-w-3xl grid-cols-1 gap-6 border-t border-[#341a55]/10 pt-10 sm:grid-cols-3">
              {[
                { num: '240+', label: 'Hours per high-jewellery piece' },
                { num: '0.02mm', label: 'Tolerance in goldsmith setting' },
                { num: '100%', label: 'Traceable ethically sourced stones' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: idx * 0.1, duration: 0.8 }}
                  className="flex flex-col items-center"
                >
                  <span className="font-display text-4xl font-light italic text-[#341a55]">
                    {stat.num}
                  </span>
                  <span className="mt-1.5 text-[11px] tracking-[0.14em] text-[#614b78]">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Floating Plinth Photo */}
          <motion.div
            style={{ y: rightFloat }}
            className="hidden lg:col-span-2 lg:block lg:pt-20"
          >
            <div className="overflow-hidden rounded-[1.8rem] border border-white bg-white p-1.5 shadow-[0_28px_60px_-24px_rgba(36,16,64,0.22)]">
              <img
                src={prodPearlImg}
                alt="South Sea pearl and champagne gold diamond lariat necklace"
                className="aspect-[4/5] w-full rounded-[1.45rem] object-cover"
              />
            </div>
            <p className="mt-3 text-center text-[9.5px] tracking-[0.26em] text-[#947ead] uppercase">
              Study II · Nacre
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
