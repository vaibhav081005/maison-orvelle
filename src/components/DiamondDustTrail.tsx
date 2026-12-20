import { useEffect, useRef } from 'react';

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: 'gold' | 'lilac' | 'white';
}

export function DiamondDustTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mqFine.matches || mqReduced.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles: SparkParticle[] = [];
    let lastX = 0;
    let lastY = 0;
    let hasMoved = false;

    const onMove = (e: PointerEvent) => {
      if (!hasMoved) {
        lastX = e.clientX;
        lastY = e.clientY;
        hasMoved = true;
        return;
      }
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist > 14) {
        const count = dist > 50 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          const hues: SparkParticle['hue'][] = ['gold', 'lilac', 'white'];
          particles.push({
            x: e.clientX + (Math.random() - 0.5) * 10,
            y: e.clientY + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 0.45,
            vy: -0.25 - Math.random() * 0.45,
            life: 0,
            maxLife: 34 + Math.random() * 22,
            size: 2 + Math.random() * 2.8,
            hue: hues[Math.floor(Math.random() * hues.length)],
          });
        }
        if (particles.length > 60) particles.splice(0, particles.length - 60);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        const progress = p.life / p.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.72;
        const s = p.size * (1 - progress * 0.45);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = alpha;
        ctx.fillStyle =
          p.hue === 'gold'
            ? '#d9b574'
            : p.hue === 'lilac'
              ? '#b69edc'
              : '#ffffff';

        // Crisp 4-point diamond star glint
        ctx.beginPath();
        const inner = s * 0.22;
        ctx.moveTo(0, -s);
        ctx.quadraticCurveTo(inner, -inner, s, 0);
        ctx.quadraticCurveTo(inner, inner, 0, s);
        ctx.quadraticCurveTo(-inner, inner, -s, 0);
        ctx.quadraticCurveTo(-inner, -inner, 0, -s);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[115]"
      aria-hidden="true"
    />
  );
}
