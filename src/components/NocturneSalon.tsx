import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Sparkles, Flame, Moon, Eye, Plus, Rotate3d } from 'lucide-react';
import { AmbientCanvas } from './AmbientCanvas';
import { InteractiveDiamond3D } from './InteractiveDiamond3D';
import { XRayComparator } from './XRayComparator';
import { CornerTicks, RevealLine } from './MagneticButton';
import { SparkleStar } from './BrandMark';
import { crystalAudio } from '../utils/crystalAudio';
import type { JewelleryPiece, MetalFinish } from '../types';

type LightPreset = {
  id: string;
  label: string;
  angle: number;
  icon: typeof Sun;
  tint: string;
  desc: string;
  kelvin: string;
  dispersion: string;
};

const LIGHT_PRESETS: LightPreset[] = [
  {
    id: 'candle',
    label: 'Candlelight',
    angle: 28,
    icon: Flame,
    tint: 'rgba(245, 200, 122, 0.36)',
    desc: 'Warm golden glow awakens fiery amber scintillation inside the pavilion.',
    kelvin: '2,200K',
    dispersion: '94% Fire',
  },
  {
    id: 'daylight',
    label: 'Paris Morning',
    angle: 112,
    icon: Sun,
    tint: 'rgba(255, 250, 255, 0.32)',
    desc: 'Pure diffused north light reveals true D-colour clarity and crisp contrast.',
    kelvin: '5,800K',
    dispersion: '98% Brilliance',
  },
  {
    id: 'moonlight',
    label: 'Violet Dusk',
    angle: 215,
    icon: Moon,
    tint: 'rgba(182, 146, 232, 0.38)',
    desc: 'Twilight indigo isolates violet tanzanite depth and silver-blue sparkle.',
    kelvin: '7,400K',
    dispersion: '96% Scintillation',
  },
];

export function NocturneSalon({
  pieces,
  onInspect,
  onAddToBag,
  onCursor,
}: {
  pieces: JewelleryPiece[];
  onInspect: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onAddToBag: (piece: JewelleryPiece, metal: MetalFinish) => void;
  onCursor: (label: string | null) => void;
}) {
  const highPieces = pieces.filter((p) => p.isHighJewellery);
  const featuredPiece = highPieces[0];
  const [angle, setAngle] = useState(52);
  const [isDraggingLight, setIsDraggingLight] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);

  const activePreset = LIGHT_PRESETS.reduce((best, p) =>
    Math.abs(p.angle - angle) < Math.abs(best.angle - angle) ? p : best
  );

  const rad = (angle * Math.PI) / 180;
  const lx = 50 + Math.cos(rad) * 34;
  const ly = 50 + Math.sin(rad) * 28;

  const updateAngleFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const deg = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
    setAngle(Math.round(deg));
  };

  return (
    <section
      id="nocturne"
      className="relative overflow-hidden bg-gradient-to-b from-[#110620] via-[#17092b] to-[#0f061b] py-28 text-[#fbf9fd] md:py-36"
    >
      <AmbientCanvas mood="nocturne" density={60} />

      <div className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(182,158,220,0.24),transparent_70%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Chapter Header */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[10px] tracking-[0.34em] text-[#f5e2b5] uppercase">
              <SparkleStar className="h-3 w-3 text-[#c9a46b]" />
              <span>Chapter III · 3D Light Chamber</span>
            </div>
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.94] font-light">
              <RevealLine>
                The <span className="text-gold-foil italic">Nocturne</span>
              </RevealLine>
              <RevealLine delay={0.1}>Prism Study</RevealLine>
            </h2>
          </div>

          <p className="max-w-md text-[14px] leading-relaxed text-[#d4c4ec]/80">
            Sweep light across <em className="font-display text-lg text-[#f5e2b5]">Collier Nocturne</em>{' '}
            on the left and spin our real-time 3D brilliant-cut diamond crystal on the
            right — every facet calculates live dispersion and specular fire.
          </p>
        </div>

        {/* Interactive Stage + 3D Rotating Brilliant-Cut Diamond */}
        {featuredPiece && (
          <div className="mt-14 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            {/* Interactive Lighting Frame */}
            <div
              ref={stageRef}
              onPointerDown={(e) => {
                setIsDraggingLight(true);
                updateAngleFromPointer(e);
              }}
              onPointerMove={(e) => {
                if (isDraggingLight) updateAngleFromPointer(e);
              }}
              onPointerUp={() => setIsDraggingLight(false)}
              onPointerLeave={() => {
                setIsDraggingLight(false);
                onCursor(null);
              }}
              onMouseEnter={() => onCursor('LIGHT')}
              className="group relative overflow-hidden rounded-[0.65rem] border border-[#f5e2b5]/22 bg-[#0d0518] p-2.5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] select-none lg:col-span-8"
            >
              <CornerTicks dark className="z-20 m-1.5" />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.4rem]">
                <img
                  src={featuredPiece.image}
                  alt={featuredPiece.alt}
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-700"
                  style={{
                    transform: `scale(${isDraggingLight ? 1.04 : 1.01})`,
                    filter: `brightness(${0.92 + Math.sin(rad) * 0.14}) contrast(${1.06 + Math.cos(rad) * 0.08}) saturate(${angle > 165 && angle < 280 ? 1.18 : 1.02})`,
                  }}
                />

                {/* Volumetric Light Pool */}
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-screen transition-[background] duration-150"
                  style={{
                    background: `radial-gradient(460px circle at ${lx}% ${ly}%, ${activePreset.tint}, rgba(245,226,181,0.12) 32%, transparent 72%)`,
                  }}
                />

                {/* Prismatic Dispersion Beam */}
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-color-dodge opacity-42"
                  style={{
                    background: `conic-gradient(from ${angle}deg at ${lx}% ${ly}%, transparent 0deg, rgba(245,226,181,0.58) 14deg, rgba(182,158,220,0.36) 26deg, transparent 48deg, transparent 360deg)`,
                  }}
                />

                {/* Draggable Light Source Indicator */}
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-100"
                  style={{ left: `${lx}%`, top: `${ly}%` }}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f5e2b5]/70 bg-[#f5e2b5]/15 shadow-[0_0_28px_rgba(245,226,181,0.55)] backdrop-blur-sm">
                    <SparkleStar className="h-4 w-4 text-[#f5e2b5]" />
                  </div>
                </div>

                {/* Top HUD */}
                <div className="absolute top-5 right-5 left-5 flex items-center justify-between">
                  <span className="glass-nocturne flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[9.5px] tracking-[0.22em] text-[#f5e2b5] uppercase">
                    <Sparkles className="h-3 w-3" />
                    {featuredPiece.badge} · {featuredPiece.code}
                  </span>
                  <span className="glass-nocturne rounded-full px-3.5 py-1.5 font-mono text-[9.5px] tracking-[0.2em] text-[#e8dff4] tabular-nums uppercase">
                    AZIMUTH {String(angle).padStart(3, '0')}°
                  </span>
                </div>

                {/* Bottom Overlay Actions */}
                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-4">
                  <div className="glass-nocturne rounded-lg px-5 py-3.5">
                    <p className="font-display text-2xl font-light italic text-white md:text-3xl">
                      {featuredPiece.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-[#d4c4ec]/80">
                      {featuredPiece.specs.carat} · €{featuredPiece.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        crystalAudio.clickFacet();
                        onInspect(featuredPiece, featuredPiece.defaultMetal);
                      }}
                      className="glass-nocturne flex items-center gap-2 rounded-full px-4 py-2.5 text-[10px] font-medium tracking-[0.2em] text-[#f5e2b5] uppercase transition-colors hover:bg-white/15"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Loupe
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        crystalAudio.addToBag();
                        onAddToBag(featuredPiece, featuredPiece.defaultMetal);
                      }}
                      className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f5e2b5] to-[#c9a46b] px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-[#1b0d2e] uppercase transition-transform hover:scale-105"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Reserve
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Real-Time 3D Interactive Brilliant-Cut Crystal Panel */}
            <div className="glass-nocturne relative flex flex-col justify-between overflow-hidden rounded-[0.65rem] p-6 lg:col-span-4">
              <CornerTicks dark className="m-2" />

              <div>
                <div className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.24em] text-[#c9a46b] uppercase">
                  <span className="flex items-center gap-1.5">
                    <Rotate3d className="h-3.5 w-3.5" />
                    3D Prism · Drag
                  </span>
                  <span className="tabular-nums">{activePreset.kelvin}</span>
                </div>

                {/* Live Interactive 3D Rotating Diamond Canvas */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onMouseEnter={() => onCursor('SPIN')}
                  onMouseLeave={() => onCursor(null)}
                  className="mx-auto my-2 aspect-square w-full max-w-[270px] cursor-grab active:cursor-grabbing"
                >
                  <InteractiveDiamond3D
                    lightAngle={angle}
                    theme="dark"
                    className="h-full w-full"
                  />
                </motion.div>

                <p className="font-display text-2xl font-light italic text-white">
                  {activePreset.label}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#d4c4ec]/80">
                  {activePreset.desc}
                </p>
              </div>

              <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
                <div>
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[9.5px] tracking-[0.2em] text-[#e8dff4]/80 uppercase">
                    <span>Incidence Angle</span>
                    <span className="text-[#f5e2b5]">{activePreset.dispersion}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={359}
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    aria-label="Adjust gemstone light incidence angle"
                    className="orvelle-slider"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {LIGHT_PRESETS.map(({ id, label, angle: presetAngle, icon: Icon }) => {
                    const active = activePreset.id === id;
                    return (
                      <button
                        key={id}
                        onClick={() => {
                          crystalAudio.clickFacet();
                          setAngle(presetAngle);
                        }}
                        className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-2.5 text-[9.5px] tracking-[0.14em] uppercase transition-all ${
                          active
                            ? 'border-[#f5e2b5]/65 bg-[#f5e2b5]/15 text-[#f5e2b5]'
                            : 'border-white/10 bg-white/4 text-[#d4c4ec]/70 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{label.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Draggable X-Ray Blueprint <-> Final Creation Split Curtain */}
        <XRayComparator
          pieces={[
            pieces.find((p) => p.id === 'collier-nocturne')!,
            pieces.find((p) => p.id === 'solitaire-celeste')!,
            pieces.find((p) => p.id === 'larmes-lumiere')!,
          ].filter(Boolean)}
          onCursor={onCursor}
        />
      </div>
    </section>
  );
}
