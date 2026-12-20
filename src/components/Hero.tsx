import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, Home, Sun, Moon, CloudMoon } from 'lucide-react';
import { AmbientCanvas } from './AmbientCanvas';
import { InteractiveDiamond3D } from './InteractiveDiamond3D';
import { MagneticButton } from './MagneticButton';
import { SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { HeroMood } from '../types';
import heroRingImg from '../assets/hero-ring.jpg';

const MOODS: { id: HeroMood; label: string; icon: typeof Sun }[] = [
  { id: 'pearl', label: 'Pearl', icon: Sun },
  { id: 'dusk', label: 'Dusk', icon: CloudMoon },
  { id: 'nocturne', label: 'Nocturne', icon: Moon },
];

export function Hero({
  mood,
  onMoodChange,
  onExplore,
  onCursor,
  onOpenFeatured,
}: {
  mood: HeroMood;
  onMoodChange: (m: HeroMood) => void;
  onExplore: () => void;
  onCursor: (label: string | null) => void;
  onOpenFeatured: () => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Dramatic scroll-zoom dive straight into the diamond solitaire!
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.38]);
  const heroImgY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const isDark = mood === 'nocturne';
  const bgStyle =
    mood === 'nocturne'
      ? 'from-[#0d0518] via-[#190a2d] to-[#110620]'
      : mood === 'dusk'
        ? 'from-[#ece2f6] via-[#dfd0ef] to-[#ece2f6]'
        : 'from-[#f9f6fc] via-[#f1ebf7] to-[#ece4f5]';

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`relative min-h-[100svh] w-full overflow-hidden bg-gradient-to-br transition-colors duration-700 ${bgStyle}`}
    >
      {/* Seamless Full-Bleed Macro Hero Photography (edge-blended — zero card borders!) */}
      <motion.div
        style={{ scale: heroScale, y: heroImgY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={heroRingImg}
          alt="Solitaire Céleste champagne-gold diamond ring in an open lilac velvet box on white marble"
          className="h-full w-full object-cover object-[20%_54%] transition-all duration-700 lg:object-[72%_52%] lg:[transform:scaleX(-1)]"
          style={{
            opacity: isDark ? 0.56 : 0.94,
            filter: isDark ? 'brightness(0.75) contrast(1.18) saturate(0.95)' : 'contrast(1.03)',
          }}
        />
        {/* Seamless left-to-right silk veil so typography pops with razor clarity */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: isDark
              ? 'linear-gradient(96deg, rgba(13,5,24,0.96) 0%, rgba(19,8,34,0.82) 42%, rgba(19,8,34,0.22) 72%, rgba(13,5,24,0.5) 100%)'
              : 'linear-gradient(96deg, rgba(249,246,252,0.97) 0%, rgba(244,238,250,0.9) 38%, rgba(244,238,250,0.34) 64%, rgba(236,228,245,0.08) 100%)',
          }}
        />
        {/* Bottom soft fade into next chapter */}
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background: isDark
              ? 'linear-gradient(to top, #110620, transparent)'
              : 'linear-gradient(to top, #fbf9fd, transparent)',
          }}
        />
      </motion.div>

      <AmbientCanvas mood={mood} density={isDark ? 48 : 26} />

      {/* Main Poster Grid */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-6 pt-28 pb-9 md:px-14">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Monumental Editorial Copy (No clutter, pure luxury air) */}
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="max-w-xl lg:col-span-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className={`font-mono text-[10px] tracking-[0.34em] uppercase ${
                isDark ? 'text-[#f5e2b5]' : 'text-[#7b5d99]'
              }`}
            >
              Paris · Place Vendôme · Since 1928
            </motion.p>

            <h1 className="font-display mt-5 text-[clamp(3.6rem,7.8vw,6.8rem)] leading-[0.92] font-light tracking-[-0.025em]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className={`block ${isDark ? 'text-white' : 'text-[#1b0d2e]'}`}
                >
                  Diamond light,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.05, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className={`block italic ${isDark ? 'text-gold-foil' : 'text-plum-velvet'}`}
                >
                  held by hand.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.48 }}
              className={`mt-6 max-w-md text-[15px] leading-relaxed ${
                isDark ? 'text-[#dfd3ee]/85' : 'text-[#4e3868]'
              }`}
            >
              Meet <strong className={isDark ? 'font-medium text-white' : 'font-medium text-[#1b0d2e]'}>Solitaire Céleste</strong>,
              a 2.15 ct D–VVS1 diamond floating inside sculpted 18K champagne gold and a
              hand-dressed lilac velvet coffret.
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.6 }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <MagneticButton
                onClick={() => {
                  crystalAudio.clickFacet();
                  onOpenFeatured();
                }}
                onMouseEnter={() => onCursor('INSPECT')}
                onMouseLeave={() => onCursor(null)}
                className={`group flex items-center gap-3 rounded-full px-8 py-4 text-[11px] font-medium tracking-[0.2em] uppercase transition-all ${
                  isDark
                    ? 'bg-gradient-to-r from-[#f5e2b5] via-[#dfc088] to-[#c9a46b] text-[#1b0d2e] shadow-[0_18px_40px_-14px_rgba(245,226,181,0.45)]'
                    : 'bg-[#1b0d2e] text-[#fbf9fd] shadow-[0_20px_44px_-16px_rgba(27,13,46,0.48)] hover:bg-[#341a55]'
                }`}
              >
                <span>Explore Solitaire Céleste</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <button
                onClick={onExplore}
                onMouseEnter={() => onCursor('EXPLORE')}
                onMouseLeave={() => onCursor(null)}
                className={`border-b pb-1 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors ${
                  isDark
                    ? 'border-[#f5e2b5]/45 text-[#f5e2b5] hover:border-white hover:text-white'
                    : 'border-[#341a55]/30 text-[#1b0d2e] hover:border-[#c9a46b] hover:text-[#987236]'
                }`}
              >
                View Collection
              </button>
            </motion.div>

            {/* Minimal Horizontal Maison Assurances */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.9 }}
              className={`mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-[11.5px] ${
                isDark ? 'text-[#d4c4ec]/80' : 'text-[#5b4475]'
              }`}
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#c9a46b]" strokeWidth={1.5} />
                GIA Certified
              </span>
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#c9a46b]" strokeWidth={1.5} />
                Lifetime Care
              </span>
              <span className="flex items-center gap-2">
                <Home className="h-4 w-4 text-[#c9a46b]" strokeWidth={1.5} />
                Private Viewing
              </span>
            </motion.div>
          </motion.div>

          {/* Right Negative Space — Subtle Draggable 3D Crystal Accent + Floating Price Whisper */}
          <div className="hidden h-full flex-col items-end justify-between py-8 lg:col-span-6 lg:flex">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.45 }}
              onMouseEnter={() => onCursor('SPIN')}
              onMouseLeave={() => onCursor(null)}
              className="relative h-[132px] w-[132px] cursor-grab active:cursor-grabbing"
              title="Drag to rotate 3D diamond"
            >
              <InteractiveDiamond3D
                lightAngle={mood === 'nocturne' ? 210 : mood === 'dusk' ? 140 : 48}
                theme={isDark ? 'dark' : 'light'}
                compact
                className="h-full w-full"
              />
            </motion.div>

            <motion.button
              onClick={onOpenFeatured}
              onMouseEnter={() => onCursor('INSPECT')}
              onMouseLeave={() => onCursor(null)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.85 }}
              className={`group rounded-2xl border px-5 py-3.5 text-left backdrop-blur-md transition-transform hover:-translate-y-1 ${
                isDark
                  ? 'glass-nocturne'
                  : 'glass-pearl'
              }`}
            >
              <span className={`block font-mono text-[9px] tracking-[0.24em] uppercase ${isDark ? 'text-[#f5e2b5]' : 'text-[#987236]'}`}>
                Solitaire Céleste
              </span>
              <strong className={`font-display block text-3xl font-medium tabular-nums ${isDark ? 'text-white' : 'text-[#1b0d2e]'}`}>
                €8,900
              </strong>
              <span className={`block text-[10.5px] tracking-[0.14em] ${isDark ? 'text-[#d4c4ec]/80' : 'text-[#614b78]'}`}>
                18K Champagne Gold · 2.15 ct
              </span>
            </motion.button>
          </div>
        </div>

        {/* Bottom Hairline Controls: Lighting Mood Switcher + Scroll Prompt */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#341a55]/10 pt-5 sm:flex-row">
          <div
            className={`flex items-center gap-1 rounded-full border p-1 backdrop-blur-md ${
              isDark
                ? 'border-white/15 bg-white/8'
                : 'border-[#341a55]/12 bg-white/60'
            }`}
          >
            {MOODS.map(({ id, label, icon: Icon }) => {
              const active = mood === id;
              return (
                <button
                  key={id}
                  onClick={() => {
                    crystalAudio.switchMood(id);
                    onMoodChange(id);
                  }}
                  onMouseEnter={() => onCursor('LIGHT')}
                  onMouseLeave={() => onCursor(null)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.18em] uppercase transition-colors ${
                    active
                      ? isDark
                        ? 'text-[#1b0d2e]'
                        : 'text-white'
                      : isDark
                        ? 'text-[#e8dff4]/75 hover:text-white'
                        : 'text-[#614b78] hover:text-[#1b0d2e]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-mood-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className={`absolute inset-0 rounded-full ${isDark ? 'bg-[#f5e2b5]' : 'bg-[#1b0d2e]'}`}
                    />
                  )}
                  <Icon className="relative z-10 h-3 w-3" strokeWidth={1.6} />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <a
            href="#collection"
            className={`flex items-center gap-2.5 font-mono text-[10px] tracking-[0.26em] uppercase transition-colors ${
              isDark ? 'text-[#f5e2b5]/85 hover:text-white' : 'text-[#5b4475] hover:text-[#1b0d2e]'
            }`}
          >
            <SparkleStar className="h-2.5 w-2.5 text-[#c9a46b]" />
            <span>Scroll to explore ↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
