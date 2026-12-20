import { useEffect, useRef } from 'react';
import type { HeroMood } from '../types';

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  driftX: number;
  driftY: number;
  isStar: boolean;
}

export function AmbientCanvas({
  mood = 'pearl',
  density = 38,
}: {
  mood?: HeroMood;
  density?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX / Math.max(window.innerWidth, 1);
      pointerRef.current.y = e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const stars: Star[] = Array.from({ length: density }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.9,
      driftX: (Math.random() - 0.5) * 0.14,
      driftY: -0.05 - Math.random() * 0.14,
      isStar: i % 4 === 0,
    }));

    const drawSparkle = (
      x: number,
      y: number,
      size: number,
      alpha: number,
      color: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const inner = size * 0.18;
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(inner, -inner, size, 0);
      ctx.quadraticCurveTo(inner, inner, 0, size);
      ctx.quadraticCurveTo(-inner, inner, -size, 0);
      ctx.quadraticCurveTo(-inner, -inner, 0, -size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let t = 0;
    const render = () => {
      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      const isNocturne = mood === 'nocturne';
      const isDusk = mood === 'dusk';

      // Flowing translucent silk light ribbons
      const ribbonCount = 2;
      for (let i = 0; i < ribbonCount; i++) {
        const px = (pointerRef.current.x - 0.5) * 55 * (i + 1);
        const py = (pointerRef.current.y - 0.5) * 35 * (i + 1);
        const yBase = height * (i === 0 ? 0.32 : 0.72) + py;

        ctx.save();
        ctx.beginPath();
        for (let x = -40; x <= width + 40; x += 48) {
          const wave =
            Math.sin(x * 0.0032 + t * (0.42 + i * 0.18) + i * 2.1) * 44 +
            Math.cos(x * 0.0018 - t * 0.28 + px * 0.008) * 28;
          if (x === -40) ctx.moveTo(x, yBase + wave);
          else ctx.lineTo(x, yBase + wave);
        }

        const grad = ctx.createLinearGradient(0, yBase - 80, width, yBase + 80);
        if (isNocturne) {
          grad.addColorStop(0, 'rgba(201, 164, 107, 0)');
          grad.addColorStop(0.5, i === 0 ? 'rgba(245, 226, 181, 0.08)' : 'rgba(182, 158, 220, 0.1)');
          grad.addColorStop(1, 'rgba(201, 164, 107, 0)');
        } else if (isDusk) {
          grad.addColorStop(0, 'rgba(166, 128, 214, 0)');
          grad.addColorStop(0.5, i === 0 ? 'rgba(182, 158, 220, 0.18)' : 'rgba(201, 164, 107, 0.12)');
          grad.addColorStop(1, 'rgba(166, 128, 214, 0)');
        } else {
          grad.addColorStop(0, 'rgba(212, 196, 236, 0)');
          grad.addColorStop(0.5, i === 0 ? 'rgba(201, 164, 107, 0.11)' : 'rgba(182, 158, 220, 0.14)');
          grad.addColorStop(1, 'rgba(212, 196, 236, 0)');
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = i === 0 ? 1.1 : 0.85;
        ctx.stroke();
        ctx.restore();
      }

      // Floating diamond dust & four-point glints
      const starColor = isNocturne ? '#f5e2b5' : isDusk ? '#9b71c9' : '#c9a46b';
      const dustColor = isNocturne ? '#e8dff4' : '#b69edc';

      for (const s of stars) {
        if (!prefersReduced) {
          s.x += s.driftX;
          s.y += s.driftY;
          if (s.y < -12) s.y = height + 12;
          if (s.x < -12) s.x = width + 12;
          if (s.x > width + 12) s.x = -12;
        }
        const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.speed * 1.9 + s.phase));
        if (s.isStar) {
          drawSparkle(s.x, s.y, s.r * 3.1, twinkle * (isNocturne ? 0.78 : 0.55), starColor);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 0.72, 0, Math.PI * 2);
          ctx.fillStyle = dustColor;
          ctx.globalAlpha = twinkle * (isNocturne ? 0.36 : 0.28);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [mood, density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
