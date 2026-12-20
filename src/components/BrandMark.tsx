import { motion } from 'framer-motion';

export function SparkleStar({
  className = 'w-4 h-4',
  filled = true,
  strokeWidth = 1.2,
}: {
  className?: string;
  filled?: boolean;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 1C16.8 10.5 21.5 15.2 31 16C21.5 16.8 16.8 21.5 16 31C15.2 21.5 10.5 16.8 1 16C10.5 15.2 15.2 10.5 16 1Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke={filled ? 'none' : 'currentColor'}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

export function DiamondCrest({
  className = 'w-8 h-8',
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  const pathProps = animated
    ? {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {};

  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M16 6H48L60 20L32 52L4 20L16 6Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
        {...pathProps}
      />
      <motion.path
        d="M4 20H60"
        stroke="currentColor"
        strokeWidth="1.15"
        {...pathProps}
      />
      <motion.path
        d="M16 6L22 20L32 52L42 20L48 6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        {...pathProps}
      />
      <motion.path
        d="M32 6L22 20M32 6L42 20"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        {...pathProps}
      />
    </svg>
  );
}

export function FacetDiagramSVG({
  lightAngle = 45,
  className = 'w-full h-full',
}: {
  lightAngle?: number;
  className?: string;
}) {
  const radians = (lightAngle * Math.PI) / 180;
  const gleamX = 110 + Math.cos(radians) * 44;
  const gleamY = 110 + Math.sin(radians) * 32;

  return (
    <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="facetGlow" cx={gleamX / 220} cy={gleamY / 220} r="0.6">
          <stop offset="0%" stopColor="#f5e2b5" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#b69edc" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#1b0d2e" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer measurement ring */}
      <circle
        cx="110"
        cy="110"
        r="98"
        stroke="rgba(226, 204, 248, 0.22)"
        strokeWidth="0.75"
        strokeDasharray="3 6"
      />
      <circle
        cx="110"
        cy="110"
        r="84"
        stroke="rgba(201, 164, 107, 0.3)"
        strokeWidth="0.7"
      />

      {/* Light ray vector */}
      <line
        x1={110 + Math.cos(radians) * 98}
        y1={110 + Math.sin(radians) * 98}
        x2="110"
        y2="110"
        stroke="#f5e2b5"
        strokeWidth="0.9"
        strokeOpacity="0.6"
        strokeDasharray="2 3"
      />
      <circle
        cx={110 + Math.cos(radians) * 98}
        cy={110 + Math.sin(radians) * 98}
        r="4"
        fill="#f5e2b5"
      />

      {/* Brilliant-cut octagon table & girdle */}
      <polygon
        points="110,36 162,58 184,110 162,162 110,184 58,162 36,110 58,58"
        fill="url(#facetGlow)"
        stroke="rgba(245, 226, 181, 0.72)"
        strokeWidth="1.05"
      />
      <polygon
        points="110,66 141,79 154,110 141,141 110,154 79,141 66,110 79,79"
        stroke="rgba(226, 204, 248, 0.65)"
        strokeWidth="0.9"
      />

      {/* Star facets */}
      {[
        [110, 36, 110, 66],
        [162, 58, 141, 79],
        [184, 110, 154, 110],
        [162, 162, 141, 141],
        [110, 184, 110, 154],
        [58, 162, 79, 141],
        [36, 110, 66, 110],
        [58, 58, 79, 79],
      ].map(([x1, y1, x2, y2], idx) => (
        <line
          key={idx}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="rgba(226, 204, 248, 0.42)"
          strokeWidth="0.7"
        />
      ))}

      {/* Kite inner facets */}
      {[
        [110, 36, 141, 79],
        [110, 36, 79, 79],
        [184, 110, 141, 79],
        [184, 110, 141, 141],
        [110, 184, 141, 141],
        [110, 184, 79, 141],
        [36, 110, 79, 141],
        [36, 110, 79, 79],
      ].map(([x1, y1, x2, y2], idx) => (
        <line
          key={`k-${idx}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="rgba(201, 164, 107, 0.34)"
          strokeWidth="0.55"
        />
      ))}

      {/* Center culet sparkle */}
      <circle cx="110" cy="110" r="2.2" fill="#f5e2b5" />
    </svg>
  );
}
