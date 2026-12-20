import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';
import { SparkleStar } from './BrandMark';

const ITEMS = [
  'Haute Joaillerie',
  'Place Vendôme · Paris',
  'Natural GIA Diamonds',
  'Hand-Set Micro-Pavé',
  'Bespoke Bridal Atelier',
  'Est. 1928',
];

export function MarqueeBand({ dark = false }: { dark?: boolean }) {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { stiffness: 140, damping: 24 });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [-8, 0, 8]);

  return (
    <div
      className={`marquee-pause relative overflow-hidden border-y py-4.5 select-none ${
        dark
          ? 'border-[#f5e2b5]/15 bg-[#120720] text-[#f5e2b5]/92'
          : 'border-[#341a55]/12 bg-[#efe8f8]/80 text-[#281242]'
      }`}
    >
      <motion.div
        style={{ skewX }}
        className="animate-marquee-left flex w-max items-center gap-10 whitespace-nowrap"
      >
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-display text-lg font-light italic tracking-[0.05em] md:text-2xl">
              {text}
            </span>
            <SparkleStar
              className={`h-3 w-3 ${dark ? 'text-[#c9a46b]' : 'text-[#987236]/85'}`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
