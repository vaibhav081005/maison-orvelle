import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { crystalAudio } from '../utils/crystalAudio';

const CHAPTERS = [
  { id: 'top', code: '00', label: 'Maison', dark: false },
  { id: 'manifesto', code: '01', label: 'Ethos', dark: false },
  { id: 'hours', code: '02', label: 'Day Dial', dark: false },
  { id: 'collection', code: '03', label: 'Vitrines', dark: false },
  { id: 'nocturne', code: '04', label: '3D Prism', dark: true },
  { id: 'runway', code: '05', label: 'Runway', dark: true },
  { id: 'discover', code: '06', label: 'Swipe Edit', dark: false },
  { id: 'hallmark', code: '07', label: 'Hallmark', dark: false },
  { id: 'atelier', code: '08', label: 'Atelier', dark: false },
  { id: 'solstice', code: '09', label: 'Solstice', dark: false },
  { id: 'gifting', code: '10', label: 'Coffret', dark: false },
];

export function ChapterRail({
  soundOn,
  onToggleSound,
  onCursor,
}: {
  soundOn: boolean;
  onToggleSound: () => void;
  onCursor: (label: string | null) => void;
}) {
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.22, 0.45, 0.65] }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentChapter = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];
  const isDark = currentChapter.dark;

  return (
    <>
      {/* Desktop Vertical Architectural Chapter Rail */}
      <aside
        aria-label="Chapter navigation"
        className="fixed top-1/2 left-5 z-[75] hidden -translate-y-1/2 flex-col items-start gap-2.5 2xl:flex"
      >
        <span
          className={`mb-1 text-[8px] font-medium tracking-[0.34em] uppercase transition-colors ${
            isDark ? 'text-[#f5e2b5]/70' : 'text-[#614b78]/80'
          }`}
        >
          Index
        </span>
        {CHAPTERS.map((ch) => {
          const active = ch.id === activeId;
          return (
            <button
              key={ch.id}
              onClick={() => {
                crystalAudio.clickFacet();
                document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              onMouseEnter={() => {
                crystalAudio.hoverTick();
                onCursor('JUMP');
              }}
              onMouseLeave={() => onCursor(null)}
              className="group flex items-center gap-2.5"
            >
              <motion.span
                animate={{
                  width: active ? 26 : 8,
                  backgroundColor: active
                    ? isDark
                      ? '#f5e2b5'
                      : '#1b0d2e'
                    : isDark
                      ? 'rgba(232,223,244,0.3)'
                      : 'rgba(52,26,85,0.22)',
                }}
                transition={{ duration: 0.3 }}
                className="h-[1px]"
              />
              <span
                className={`text-[9px] tracking-[0.22em] uppercase transition-all ${
                  active
                    ? isDark
                      ? 'font-semibold text-[#f5e2b5]'
                      : 'font-semibold text-[#1b0d2e]'
                    : isDark
                      ? 'text-[#d4c4ec]/45 group-hover:text-[#f5e2b5]'
                      : 'text-[#947ead]/70 group-hover:text-[#1b0d2e]'
                }`}
              >
                {ch.code} {active ? `· ${ch.label}` : ''}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Subtle Floating Crystal Audio Pill (Bottom-Left) */}
      <button
        onClick={onToggleSound}
        onMouseEnter={() => onCursor('SOUND')}
        onMouseLeave={() => onCursor(null)}
        aria-label={soundOn ? 'Mute crystal soundscape' : 'Enable crystal soundscape'}
        className={`fixed bottom-5 left-5 z-[85] flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-[9.5px] font-medium tracking-[0.22em] uppercase backdrop-blur-md transition-all duration-300 ${
          isDark
            ? 'border-[#f5e2b5]/25 bg-[#1b0d2e]/70 text-[#f5e2b5] hover:border-[#f5e2b5]/60'
            : 'glass-pearl text-[#341a55] hover:border-[#c9a46b]'
        }`}
      >
        {soundOn ? (
          <div className="flex items-center gap-0.5" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <motion.span
                key={bar}
                animate={{ height: [4, 11, 5, 13, 4] }}
                transition={{
                  duration: 0.9 + bar * 0.18,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-[2px] rounded-full bg-[#c9a46b]"
              />
            ))}
          </div>
        ) : (
          <VolumeX className="h-3.5 w-3.5 opacity-75" strokeWidth={1.6} />
        )}
        <span className="hidden sm:inline">
          {soundOn ? 'Crystal Sound' : 'Audio Off'}
        </span>
        {soundOn && <Volume2 className="sr-only" />}
      </button>
    </>
  );
}
