import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor({ label }: { label: string | null }) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };
    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isExpanded = Boolean(label);

  return (
    <div className="pointer-events-none fixed inset-0 z-[120]" aria-hidden="true">
      {/* Outer orbital ring / dynamic label pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            width: isExpanded ? 88 : pressed ? 28 : 38,
            height: isExpanded ? 34 : pressed ? 28 : 38,
            opacity: visible ? 1 : 0,
            backgroundColor: isExpanded
              ? 'rgba(27, 13, 46, 0.88)'
              : 'rgba(201, 164, 107, 0.04)',
            borderColor: isExpanded
              ? 'rgba(245, 226, 181, 0.65)'
              : 'rgba(148, 126, 173, 0.55)',
          }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center rounded-full border backdrop-blur-sm"
        >
          {isExpanded ? (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-[9.5px] font-medium tracking-[0.22em] text-[#f5e2b5] uppercase whitespace-nowrap"
            >
              {label}
            </motion.span>
          ) : null}
        </motion.div>
      </motion.div>

      {/* Center precision diamond pip */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible && !isExpanded ? 1 : 0,
          scale: pressed ? 0.65 : 1,
          rotate: 45,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-[#c9a46b] shadow-[0_0_10px_rgba(201,164,107,0.85)]"
      />
    </div>
  );
}
