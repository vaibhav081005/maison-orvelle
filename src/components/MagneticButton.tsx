import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { crystalAudio } from '../utils/crystalAudio';

export function MagneticButton({
  children,
  onClick,
  onMouseEnter,
  onMouseLeave,
  className = '',
  strength = 0.28,
  ariaLabel,
  type = 'button',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  className?: string;
  strength?: number;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.35 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
    onMouseLeave?.();
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseEnter={() => {
        crystalAudio.hoverTick();
        onMouseEnter?.();
      }}
      onMouseLeave={handleLeave}
      onClick={() => {
        crystalAudio.clickFacet();
        onClick?.();
      }}
      whileTap={{ scale: 0.96 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

// Architectural corner registration crosshairs for modernist vitrine framing
export function CornerTicks({
  dark = false,
  className = '',
}: {
  dark?: boolean;
  className?: string;
}) {
  const stroke = dark ? 'border-[#f5e2b5]/45' : 'border-[#341a55]/30';
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <span className={`absolute top-0 left-0 h-3.5 w-3.5 border-t border-l ${stroke}`} />
      <span className={`absolute top-0 right-0 h-3.5 w-3.5 border-t border-r ${stroke}`} />
      <span className={`absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l ${stroke}`} />
      <span className={`absolute right-0 bottom-0 h-3.5 w-3.5 border-r border-b ${stroke}`} />
    </div>
  );
}

// Smooth editorial masked line slide-up reveal
export function RevealLine({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.92, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
