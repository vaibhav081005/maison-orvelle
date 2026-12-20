import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CornerTicks } from './MagneticButton';
import { SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { JewelleryPiece, MetalFinish } from '../types';

const ROMANS = ['I', 'II', 'III', 'IV', 'V'];

export function HorizontalRunway({
  pieces,
  onInspect,
  onCursor,
}: {
  pieces: JewelleryPiece[];
  onInspect: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onCursor: (label: string | null) => void;
}) {
  const runwayItems = [
    pieces.find((p) => p.id === 'collier-nocturne'),
    pieces.find((p) => p.id === 'seraphine-emerald'),
    pieces.find((p) => p.id === 'chandeliers-minuit'),
    pieces.find((p) => p.id === 'riviere-soie'),
    pieces.find((p) => p.id === 'torsade-or'),
  ].filter((p): p is JewelleryPiece => Boolean(p));

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  // Translate 5 horizontal plates smoothly across viewport on vertical scroll (desktop only)
  const xTrack = useTransform(scrollYProgress, [0, 1], ['2%', '-58%']);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const bgRomanX = useTransform(scrollYProgress, [0, 1], ['0%', '-24%']);

  return (
    <section
      id="runway"
      ref={wrapperRef}
      className="relative bg-[#0f061b] text-[#fbf9fd] lg:h-[300vh]"
    >
      {/* Sticky Desktop Runway Stage */}
      <div className="relative flex flex-col justify-between overflow-hidden py-20 lg:sticky lg:top-0 lg:h-screen lg:py-12">
        {/* Background Monumental Kinetic Typography */}
        <motion.div
          style={{ x: bgRomanX }}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-display text-[26vw] leading-none font-light italic text-white/[0.028] select-none"
        >
          HAUTE JOAILLERIE · PARIS · MMXXVI
        </motion.div>

        {/* Top Header */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-6 md:px-12">
          <div>
            <div className="mb-2 flex items-center gap-2.5 text-[10px] font-medium tracking-[0.34em] text-[#f5e2b5] uppercase">
              <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
              <span>Chapter IV · The Grand Runway</span>
            </div>
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.94] font-light">
              Curated <span className="text-gold-foil italic">Archive Vitrines</span>
            </h2>
          </div>

          <p className="hidden max-w-xs text-right text-[12px] leading-relaxed text-[#d4c4ec]/70 lg:block">
            Continue scrolling vertically to glide horizontally through our five numbered
            exhibition pieces.
          </p>
        </div>

        {/* Horizontal Runway Track (Desktop Scroll-Scrubbed, Mobile Snap Swipe) */}
        <div className="relative z-10 my-10 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:my-0 lg:overflow-visible lg:px-0 lg:pb-0">
          <motion.div
            style={isDesktop ? { x: xTrack } : undefined}
            className="flex w-max items-center gap-8 snap-x snap-mandatory lg:pl-[8vw]"
          >
            {runwayItems.map((piece, idx) => (
              <motion.article
                key={piece.id}
                onClick={() => {
                  crystalAudio.clickFacet();
                  onInspect(piece, piece.defaultMetal);
                }}
                onMouseEnter={() => {
                  crystalAudio.hoverTick();
                  onCursor('VIEW');
                }}
                onMouseLeave={() => onCursor(null)}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex w-[80vw] shrink-0 snap-center flex-col overflow-hidden rounded-[0.4rem] border border-[#f5e2b5]/16 bg-[#160a28]/85 p-5 backdrop-blur-md transition-colors hover:border-[#f5e2b5]/48 sm:w-[430px] lg:w-[410px] xl:w-[450px]"
              >
                <CornerTicks dark />

                {/* Top Meta Row */}
                <div className="mb-4 flex items-center justify-between text-[10px] tracking-[0.26em] uppercase">
                  <span className="font-mono text-[#c9a46b]">
                    {piece.code} / NO. 0{idx + 1}
                  </span>
                  <span className="font-display text-xl italic text-[#f5e2b5]/80">
                    {ROMANS[idx]}
                  </span>
                </div>

                {/* Arch-Topped Editorial Photo Vitrine */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-[10rem] rounded-b-[0.4rem] bg-[#0c0516]">
                  <img
                    src={piece.image}
                    alt={piece.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120820]/60 via-transparent to-transparent" />
                  <span className="absolute right-3.5 bottom-3.5 flex h-10 w-10 items-center justify-center rounded-full border border-[#f5e2b5]/50 bg-[#120820]/70 text-[#f5e2b5] backdrop-blur-sm transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#f5e2b5] group-hover:text-[#1b0d2e]">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </div>

                {/* Details */}
                <div className="mt-5 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="min-w-0">
                    <p className="text-[9.5px] tracking-[0.24em] text-[#d4c4ec]/70 uppercase">
                      {piece.collection}
                    </p>
                    <h3 className="font-display mt-0.5 truncate text-3xl font-light italic text-white">
                      {piece.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl font-light text-[#f5e2b5] tabular-nums">
                      €{piece.price.toLocaleString()}
                    </p>
                    <p className="text-[9px] tracking-[0.18em] text-[#c9a46b]/85 uppercase">
                      {piece.specs.hours.split(' ')[0]} hrs
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* Bottom Hairline Scroll Progress Bar */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-[9.5px] font-mono tracking-[0.28em] text-[#f5e2b5]/80 uppercase">
              <Sparkles className="h-3 w-3 text-[#c9a46b]" />
              Runway Progression
            </span>
            <div className="relative h-[1px] flex-1 bg-white/15">
              <motion.div
                style={{ width: progressWidth }}
                className="h-full bg-gradient-to-r from-[#b69edc] via-[#c9a46b] to-[#f5e2b5]"
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#d4c4ec]/65">
              I — V
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
