import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowDownRight, Sparkles, Sun, Moon, CloudMoon } from 'lucide-react';
import { AmbientCanvas } from './AmbientCanvas';
import { InteractiveDiamond3D } from './InteractiveDiamond3D';
import { CornerTicks, MagneticButton } from './MagneticButton';
import { DiamondCrest, SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { HeroMood } from '../types';
import heroRingImg from '../assets/hero-ring.jpg';
import heroPendantImg from '../assets/hero-pendant.jpg';
import prodEarringsImg from '../assets/prod-earrings.jpg';

const MOODS: { id: HeroMood; label: string; icon: typeof Sun }[] = [
  { id: 'pearl', label: 'Morning Pearl', icon: Sun },
  { id: 'dusk', label: 'Lavender Dusk', icon: CloudMoon },
  { id: 'nocturne', label: 'Velvet Nocturne', icon: Moon },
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

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.14]);
  const ringY = useTransform(scrollYProgress, [0, 1], [0, -78]);
  const pendantY = useTransform(scrollYProgress, [0, 1], [0, 128]);
  const earringsY = useTransform(scrollYProgress, [0, 1], [0, -108]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 70, damping: 18 });
  const py = useSpring(rawY, { stiffness: 70, damping: 18 });
  const ringParallaxX = useTransform(px, (v) => -v * 0.55);
  const earringsParallaxX = useTransform(py, (v) => v * 0.42);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 24);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 18);
  };

  const bgGradient =
    mood === 'nocturne'
      ? 'from-[#0d0518] via-[#1b0b30] to-[#110620]'
      : mood === 'dusk'
        ? 'from-[#ece1f7] via-[#dccbf0] to-[#eee5f8]'
        : 'from-[#fbf9fd] via-[#f2ebf8] to-[#e9e0f5]';

  const isDark = mood === 'nocturne';

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className={`relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-gradient-to-br transition-colors duration-700 ${bgGradient}`}
    >
      {/* Ultra-subtle modernist architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: isDark ? 0.08 : 0.22,
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(245,226,181,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,226,181,0.22) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(52,26,85,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,26,85,0.06) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 48%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 48%, black 35%, transparent 100%)',
        }}
      />

      {/* Atmospheric silk wash blobs */}
      <div
        className="pointer-events-none absolute -top-40 -left-32 h-[640px] w-[640px] rounded-full blur-[120px] transition-all duration-700"
        style={{
          background:
            mood === 'nocturne'
              ? 'radial-gradient(circle, rgba(139, 92, 206, 0.34), transparent 68%)'
              : mood === 'dusk'
                ? 'radial-gradient(circle, rgba(182, 146, 224, 0.56), transparent 68%)'
                : 'radial-gradient(circle, rgba(212, 196, 236, 0.65), transparent 68%)',
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[560px] w-[560px] rounded-full blur-[110px] transition-all duration-700"
        style={{
          background:
            mood === 'nocturne'
              ? 'radial-gradient(circle, rgba(201, 164, 107, 0.25), transparent 70%)'
              : 'radial-gradient(circle, rgba(242, 223, 175, 0.38), transparent 70%)',
        }}
      />

      <AmbientCanvas mood={mood} density={mood === 'nocturne' ? 54 : 36} />

      {/* Sweeping architectural orbital ellipses */}
      <motion.div
        style={{ scale: orbitScale }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 720"
          className="h-auto w-[125vw] max-w-[1620px] opacity-65"
          fill="none"
        >
          <motion.ellipse
            cx="600"
            cy="365"
            rx="468"
            ry="148"
            transform="rotate(-11 600 365)"
            stroke={isDark ? 'rgba(245, 226, 181, 0.25)' : 'rgba(52, 26, 85, 0.16)'}
            strokeWidth="0.9"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          />
          <motion.ellipse
            cx="600"
            cy="365"
            rx="532"
            ry="208"
            transform="rotate(7 600 365)"
            stroke={isDark ? 'rgba(182, 158, 220, 0.15)' : 'rgba(201, 164, 107, 0.3)'}
            strokeWidth="0.7"
            strokeDasharray="4 10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8, delay: 0.65 }}
          />
        </svg>
      </motion.div>

      {/* Suspended pear-cut pendant on the top right */}
      <motion.div
        style={{ y: pendantY, x: px }}
        initial={{ opacity: 0, y: -90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="pointer-events-none absolute top-0 right-[2%] z-10 hidden w-[190px] lg:block lg:w-[205px] xl:right-[4%] xl:w-[245px]"
      >
        <div
          className={`animate-gentle-sway relative overflow-hidden rounded-b-[130px] border-x border-b shadow-[0_32px_70px_-28px_rgba(36,16,64,0.34)] transition-colors duration-700 ${
            isDark ? 'border-[#f5e2b5]/25' : 'border-white/75'
          }`}
        >
          <img
            src={heroPendantImg}
            alt="Suspended pear-cut diamond halo pendant necklace"
            className="h-[275px] w-full object-cover object-[50%_75%] transition-all duration-700 xl:h-[325px]"
            style={{
              filter: isDark ? 'brightness(0.84) contrast(1.12) saturate(0.92)' : 'none',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: isDark
                ? 'linear-gradient(180deg, rgba(13,5,24,0.52) 0%, transparent 55%, rgba(13,5,24,0.34) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 45%)',
            }}
          />
        </div>
        <SparkleStar
          className={`animate-star-pulse absolute -left-4 bottom-12 h-5 w-5 ${
            isDark ? 'text-[#f5e2b5]' : 'text-[#c9a46b]'
          }`}
        />
      </motion.div>

      {/* Main Content Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pt-28 pb-10 md:px-12 lg:pt-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-4">
          {/* Left Architectural Arch Plinth — Ring in Velvet Box */}
          <motion.div
            style={{ y: ringY, x: ringParallaxX }}
            initial={{ opacity: 0, x: -45, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="order-2 lg:order-1 lg:col-span-4"
          >
            <div
              onClick={() => {
                crystalAudio.clickFacet();
                onOpenFeatured();
              }}
              onMouseEnter={() => {
                crystalAudio.hoverTick();
                onCursor('INSPECT');
              }}
              onMouseLeave={() => onCursor(null)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onOpenFeatured();
              }}
              className={`group relative mx-auto max-w-[385px] overflow-hidden rounded-t-[11rem] rounded-b-[0.6rem] border p-2.5 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 ${
                isDark
                  ? 'border-[#f5e2b5]/25 bg-[#1d0f33]/65 shadow-[0_38px_90px_-28px_rgba(0,0,0,0.75)]'
                  : 'border-white/85 bg-white/55 shadow-[0_38px_80px_-28px_rgba(36,16,64,0.26)]'
              }`}
            >
              <CornerTicks dark={isDark} className="m-1.5" />

              <div className="relative aspect-[4/3.6] overflow-hidden rounded-t-[10rem] rounded-b-[0.35rem]">
                <img
                  src={heroRingImg}
                  alt="Maison Orvélle Lumière solitaire diamond ring in a lilac velvet box"
                  className="h-full w-full object-cover object-[28%_center] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  style={{
                    filter: isDark ? 'brightness(0.84) contrast(1.12)' : 'none',
                  }}
                />
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              </div>

              <div className="flex items-center justify-between px-3 pt-3.5 pb-1.5">
                <div>
                  <p
                    className={`font-mono text-[9px] tracking-[0.24em] uppercase ${
                      isDark ? 'text-[#f5e2b5]' : 'text-[#987236]'
                    }`}
                  >
                    ORV-01 · PLACE VENDÔME
                  </p>
                  <p
                    className={`font-display text-xl font-medium italic ${
                      isDark ? 'text-white' : 'text-[#1b0d2e]'
                    }`}
                  >
                    Solitaire Céleste
                  </p>
                </div>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-12 ${
                    isDark
                      ? 'border-[#f5e2b5]/35 text-[#f5e2b5] group-hover:bg-[#f5e2b5] group-hover:text-[#1b0d2e]'
                      : 'border-[#341a55]/18 text-[#1b0d2e] group-hover:bg-[#1b0d2e] group-hover:text-white'
                  }`}
                >
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
            </div>
          </motion.div>

          {/* Center Modernist Editorial Masthead */}
          <motion.div
            style={{ y: titleY, opacity: titleOpacity }}
            className="order-1 flex flex-col items-center text-center lg:order-2 lg:col-span-5"
          >
            {/* Architectural micro-coordinates */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className={`inline-flex items-center gap-3 rounded-full border px-4 py-1.5 font-mono text-[9.5px] tracking-[0.26em] uppercase transition-colors ${
                isDark
                  ? 'border-[#f5e2b5]/30 bg-white/6 text-[#f5e2b5]'
                  : 'border-[#341a55]/14 bg-white/55 text-[#341a55]'
              }`}
            >
              <SparkleStar className="h-2.5 w-2.5 text-[#c9a46b]" />
              <span>48.8675° N · 2.3294° E · Paris</span>
              <SparkleStar className="h-2.5 w-2.5 text-[#c9a46b]" />
            </motion.div>

            {/* Draggable Miniature 3D Crystal Crest floating above wordmark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.2 }}
              onMouseEnter={() => onCursor('SPIN')}
              onMouseLeave={() => onCursor(null)}
              className="relative mt-3 h-[112px] w-[112px] cursor-grab active:cursor-grabbing"
            >
              <InteractiveDiamond3D
                lightAngle={mood === 'nocturne' ? 210 : mood === 'dusk' ? 140 : 48}
                theme={isDark ? 'dark' : 'light'}
                compact
                className="h-full w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              className={`flex items-center gap-2.5 ${
                isDark ? 'text-[#f5e2b5]/85' : 'text-[#341a55]/75'
              }`}
            >
              <DiamondCrest className="h-4.5 w-4.5" />
              <span className="font-display text-xl font-light italic tracking-wide md:text-2xl">
                Sculpted from silence & light,
              </span>
            </motion.div>

            {/* Masked Kinetic Display Wordmark */}
            <div className="relative mt-0.5 overflow-hidden px-3 py-1">
              <motion.h1
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
                className={`font-display relative z-10 text-[clamp(4.4rem,10.5vw,9.2rem)] leading-[0.86] font-medium italic tracking-[-0.03em] select-none ${
                  isDark ? 'text-gold-foil' : 'text-plum-velvet'
                }`}
              >
                Orvélle
              </motion.h1>

              <motion.div
                initial={{ scale: 0, rotate: -35 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.9, type: 'spring' }}
                className={`pointer-events-none absolute top-1 right-1 ${
                  isDark ? 'text-[#f5e2b5]' : 'text-[#341a55]'
                }`}
              >
                <SparkleStar className="animate-star-pulse h-7 w-7 md:h-9 md:w-9" />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.52 }}
              className={`font-display mt-2 text-xl font-medium italic tracking-wide md:text-[1.75rem] ${
                isDark ? 'text-[#e8dff4]' : 'text-[#281242]'
              }`}
            >
              Maison de <span className="text-gold-foil not-italic">Haute</span> Joaillerie
            </motion.p>

            {/* Magnetic CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.7 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
            >
              <MagneticButton
                onClick={onExplore}
                onMouseEnter={() => onCursor('EXPLORE')}
                onMouseLeave={() => onCursor(null)}
                className={`group relative overflow-hidden rounded-full px-8 py-3.5 text-[10.5px] font-medium tracking-[0.24em] uppercase transition-all ${
                  isDark
                    ? 'bg-gradient-to-r from-[#f5e2b5] via-[#dfc088] to-[#c9a46b] text-[#1b0d2e] shadow-[0_14px_34px_-10px_rgba(245,226,181,0.45)]'
                    : 'bg-[#1b0d2e] text-[#fbf9fd] shadow-[0_18px_38px_-14px_rgba(27,13,46,0.5)] hover:bg-[#341a55]'
                }`}
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  Explore Creations
                  <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </MagneticButton>

              <MagneticButton
                onClick={() => {
                  document.getElementById('nocturne')?.scrollIntoView({ behavior: 'smooth' });
                }}
                onMouseEnter={() => onCursor('PRISM')}
                onMouseLeave={() => onCursor(null)}
                className={`rounded-full border px-7 py-3.5 text-[10.5px] font-medium tracking-[0.22em] uppercase backdrop-blur-sm transition-all ${
                  isDark
                    ? 'border-[#f5e2b5]/35 bg-white/8 text-[#f5e2b5] hover:bg-white/15'
                    : 'border-[#341a55]/22 bg-white/65 text-[#1b0d2e] hover:border-[#c9a46b] hover:bg-white/95'
                }`}
              >
                3D Light Chamber
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right Architectural Earrings Vitrine */}
          <motion.div
            style={{ y: earringsY, x: earringsParallaxX }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
            className="order-3 hidden flex-col items-end justify-end lg:col-span-3 lg:flex lg:pt-44"
          >
            <a
              href="#collection"
              onMouseEnter={() => {
                crystalAudio.hoverTick();
                onCursor('VIEW');
              }}
              onMouseLeave={() => onCursor(null)}
              className={`group relative w-[225px] overflow-hidden rounded-[0.55rem] border p-2.5 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 ${
                isDark
                  ? 'border-[#f5e2b5]/25 bg-[#1d0f33]/70'
                  : 'glass-pearl'
              }`}
            >
              <CornerTicks dark={isDark} className="m-1.5" />
              <div className="relative aspect-square overflow-hidden rounded-[0.3rem]">
                <img
                  src={prodEarringsImg}
                  alt="Pear-cut diamond halo drop earrings on white marble plinth"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                />
              </div>
              <div className="flex items-center justify-between px-1.5 pt-2.5 pb-0.5">
                <div>
                  <p className={`font-mono text-[8.5px] tracking-[0.22em] uppercase ${isDark ? 'text-[#f5e2b5]' : 'text-[#987236]'}`}>
                    ORV-03 · Pair
                  </p>
                  <p className={`font-display text-base font-medium italic ${isDark ? 'text-white' : 'text-[#1b0d2e]'}`}>
                    Larmes de Lumière
                  </p>
                </div>
                <span className={`text-[11px] font-medium tabular-nums ${isDark ? 'text-[#f5e2b5]' : 'text-[#341a55]'}`}>
                  €6,800
                </span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Interactive Salon Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-6 pb-7 sm:flex-row md:px-12">
        <div
          className={`flex items-center gap-1 rounded-full border p-1 backdrop-blur-md transition-colors ${
            isDark
              ? 'border-white/15 bg-white/8'
              : 'border-[#341a55]/10 bg-white/65 shadow-[0_12px_30px_-18px_rgba(36,16,64,0.22)]'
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
                className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? isDark
                      ? 'text-[#1b0d2e]'
                      : 'text-[#fbf9fd]'
                    : isDark
                      ? 'text-[#e8dff4]/75 hover:text-white'
                      : 'text-[#614b78] hover:text-[#1b0d2e]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-mood-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className={`absolute inset-0 rounded-full ${
                      isDark ? 'bg-[#f5e2b5]' : 'bg-[#1b0d2e]'
                    }`}
                  />
                )}
                <Icon className="relative z-10 h-3 w-3" strokeWidth={1.6} />
                <span className="relative z-10 hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>

        <div
          className={`hidden items-center gap-6 rounded-full border px-6 py-2 font-mono text-[9.5px] tracking-[0.2em] uppercase xl:flex ${
            isDark
              ? 'border-white/12 bg-white/5 text-[#e8dff4]/80'
              : 'border-[#341a55]/10 bg-white/55 text-[#614b78]'
          }`}
        >
          <span>
            <strong className={isDark ? 'text-[#f5e2b5]' : 'text-[#1b0d2e]'}>GIA</strong>{' '}
            VVS1 Natural
          </span>
          <span className="h-3 w-[1px] bg-[#c9a46b]/40" />
          <span>
            <strong className={isDark ? 'text-[#f5e2b5]' : 'text-[#1b0d2e]'}>18K</strong>{' '}
            Fairmined Gold
          </span>
          <span className="h-3 w-[1px] bg-[#c9a46b]/40" />
          <span>
            <strong className={isDark ? 'text-[#f5e2b5]' : 'text-[#1b0d2e]'}>Drag</strong>{' '}
            3D Crystal Above
          </span>
        </div>

        <a
          href="#manifesto"
          className={`flex items-center gap-2.5 text-[10px] tracking-[0.26em] uppercase transition-colors ${
            isDark
              ? 'text-[#f5e2b5]/85 hover:text-white'
              : 'text-[#614b78] hover:text-[#1b0d2e]'
          }`}
        >
          <span>Scroll</span>
          <span className="relative flex h-7 w-4 items-start justify-center rounded-full border border-current p-1">
            <motion.span
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-current"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
