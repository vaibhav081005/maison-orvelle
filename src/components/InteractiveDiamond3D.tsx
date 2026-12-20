import { useEffect, useRef } from 'react';

type Vec3 = [number, number, number];
type Face = { indices: number[]; zone: 'table' | 'crown' | 'girdle' | 'pavilion' };

function buildBrilliantCut(): { vertices: Vec3[]; faces: Face[] } {
  const N = 8;
  const vertices: Vec3[] = [];
  const faces: Face[] = [];

  // Ring 0: Table (top octagon, indices 0..7)
  const rTable = 0.56;
  const yTable = 0.42;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    vertices.push([Math.cos(a) * rTable, yTable, Math.sin(a) * rTable]);
  }

  // Ring 1: Crown mid-star (offset half step, indices 8..15)
  const rMid = 0.84;
  const yMid = 0.2;
  for (let i = 0; i < N; i++) {
    const a = ((i + 0.5) / N) * Math.PI * 2;
    vertices.push([Math.cos(a) * rMid, yMid, Math.sin(a) * rMid]);
  }

  // Ring 2: Upper girdle (indices 16..23)
  const rGirdle = 1.04;
  const yUp = 0.06;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    vertices.push([Math.cos(a) * rGirdle, yUp, Math.sin(a) * rGirdle]);
  }

  // Ring 3: Lower girdle (indices 24..31)
  const yLo = -0.05;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    vertices.push([Math.cos(a) * rGirdle, yLo, Math.sin(a) * rGirdle]);
  }

  // Ring 4: Pavilion mid-ridge (offset half step, indices 32..39)
  const rPav = 0.56;
  const yPav = -0.58;
  for (let i = 0; i < N; i++) {
    const a = ((i + 0.5) / N) * Math.PI * 2;
    vertices.push([Math.cos(a) * rPav, yPav, Math.sin(a) * rPav]);
  }

  // Apex Culet (index 40)
  const culet = 40;
  vertices.push([0, -1.16, 0]);

  // Table face
  faces.push({ indices: [0, 1, 2, 3, 4, 5, 6, 7], zone: 'table' });

  for (let i = 0; i < N; i++) {
    const next = (i + 1) % N;
    const prev = (i - 1 + N) % N;

    // Star & bezel crown facets
    faces.push({ indices: [i, next, 8 + i], zone: 'crown' });
    faces.push({ indices: [i, 8 + i, 16 + i], zone: 'crown' });
    faces.push({ indices: [i, 16 + i, 8 + prev], zone: 'crown' });
    faces.push({ indices: [8 + i, 16 + next, 16 + i], zone: 'crown' });

    // Girdle band
    faces.push({ indices: [16 + i, 16 + next, 24 + next, 24 + i], zone: 'girdle' });

    // Pavilion facets
    faces.push({ indices: [24 + i, 24 + next, 32 + i], zone: 'pavilion' });
    faces.push({ indices: [24 + i, 32 + i, culet], zone: 'pavilion' });
    faces.push({ indices: [24 + next, culet, 32 + i], zone: 'pavilion' });
  }

  return { vertices, faces };
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

export function InteractiveDiamond3D({
  lightAngle = 45,
  theme = 'dark',
  className = '',
  compact = false,
}: {
  lightAngle?: number;
  theme?: 'dark' | 'light';
  className?: string;
  compact?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ rx: 0.42, ry: 0.65, vx: 0, vy: 0.0065 });
  const dragRef = useRef({ active: false, x: 0, y: 0 });
  const lightAngleRef = useRef(lightAngle);
  lightAngleRef.current = lightAngle;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { vertices, faces } = buildBrilliantCut();
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(120, rect.width);
      h = Math.max(120, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let tick = 0;

    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, w, h);

      const rot = rotRef.current;
      if (!dragRef.current.active) {
        rot.ry += rot.vy;
        rot.rx += rot.vx;
        // Smooth return to graceful showroom spin
        rot.vy += (0.0058 - rot.vy) * 0.02;
        rot.vx *= 0.94;
        rot.rx += (0.4 + Math.sin(tick * 0.55) * 0.08 - rot.rx) * 0.012;
      }

      const cosY = Math.cos(rot.ry);
      const sinY = Math.sin(rot.ry);
      const cosX = Math.cos(rot.rx);
      const sinX = Math.sin(rot.rx);

      const scale = Math.min(w, h) * (compact ? 0.36 : 0.34);
      const fov = 4.2;
      const cx = w / 2;
      const cy = h / 2 + Math.sin(tick * 1.1) * (compact ? 2.5 : 5);

      const transformed: Vec3[] = vertices.map(([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        return [x1, y2, z2];
      });

      const projected = transformed.map(([x, y, z]) => {
        const p = fov / (fov - z);
        return { sx: cx + x * scale * p, sy: cy - y * scale * p, z };
      });

      const lRad = (lightAngleRef.current * Math.PI) / 180;
      const lightDir = normalize([Math.cos(lRad) * 0.85, 0.65, Math.sin(lRad) * 0.5 + 0.65]);
      const viewDir: Vec3 = [0, 0, 1];
      const halfVec = normalize([
        lightDir[0] + viewDir[0],
        lightDir[1] + viewDir[1],
        lightDir[2] + viewDir[2],
      ]);

      // Ambient crystal aura behind gem
      const aura = ctx.createRadialGradient(cx, cy, scale * 0.1, cx, cy, scale * 1.55);
      if (theme === 'dark') {
        aura.addColorStop(0, 'rgba(214, 190, 248, 0.22)');
        aura.addColorStop(0.45, 'rgba(201, 164, 107, 0.11)');
        aura.addColorStop(1, 'rgba(18, 8, 32, 0)');
      } else {
        aura.addColorStop(0, 'rgba(212, 196, 236, 0.48)');
        aura.addColorStop(0.5, 'rgba(245, 226, 181, 0.22)');
        aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.55, 0, Math.PI * 2);
      ctx.fill();

      // Sort faces back-to-front
      const drawList = faces.map((face, idx) => {
        const pts = face.indices.map((i) => transformed[i]);
        const avgZ = pts.reduce((s, p) => s + p[2], 0) / pts.length;
        const e1: Vec3 = [
          pts[1][0] - pts[0][0],
          pts[1][1] - pts[0][1],
          pts[1][2] - pts[0][2],
        ];
        const e2: Vec3 = [
          pts[2][0] - pts[0][0],
          pts[2][1] - pts[0][1],
          pts[2][2] - pts[0][2],
        ];
        const rawN = normalize(cross(e1, e2));
        // Ensure translucent internal diamond facets still catch light from both sides
        const normal: Vec3 = rawN[2] >= 0 ? rawN : [-rawN[0], -rawN[1], -rawN[2]];
        return { face, idx, avgZ, normal, front: rawN[2] >= 0 };
      });

      drawList.sort((a, b) => a.avgZ - b.avgZ);

      let brightestPoint = { x: cx, y: cy, spec: 0 };

      for (const item of drawList) {
        const { face, idx, normal, front } = item;
        const diff = Math.max(0, dot(normal, lightDir));
        const spec = Math.pow(Math.max(0, dot(normal, halfVec)), 18);
        const fresnel = Math.pow(1 - Math.abs(normal[2]), 2.2);

        // Spectral fire hue shifting smoothly per facet & viewing angle
        const prismPhase = (idx * 27 + lightAngleRef.current + rot.ry * 90) % 360;
        let fill: string;

        if (theme === 'dark') {
          const baseAlpha = front ? 0.34 + diff * 0.34 : 0.12 + diff * 0.16;
          if (spec > 0.55) {
            fill = `rgba(255, 250, 232, ${Math.min(0.95, 0.55 + spec * 0.45)})`;
          } else if (fresnel > 0.48 && idx % 3 === 0) {
            fill = `hsla(${265 + Math.sin(prismPhase * 0.04) * 55}, 82%, ${66 + diff * 22}%, ${baseAlpha + 0.12})`;
          } else if (idx % 4 === 1) {
            fill = `hsla(${40 + Math.cos(prismPhase * 0.05) * 16}, 78%, ${64 + diff * 24}%, ${baseAlpha})`;
          } else {
            fill = `hsla(${245 + (prismPhase % 45)}, 55%, ${52 + diff * 34}%, ${baseAlpha})`;
          }
        } else {
          const baseAlpha = front ? 0.32 + diff * 0.36 : 0.1 + diff * 0.14;
          if (spec > 0.52) {
            fill = `rgba(255, 255, 255, ${Math.min(0.96, 0.65 + spec * 0.35)})`;
          } else if (idx % 3 === 0) {
            fill = `hsla(${274 + Math.sin(prismPhase * 0.04) * 30}, 58%, ${72 + diff * 20}%, ${baseAlpha})`;
          } else if (idx % 4 === 1) {
            fill = `hsla(${38 + Math.cos(prismPhase * 0.05) * 12}, 62%, ${74 + diff * 18}%, ${baseAlpha})`;
          } else {
            fill = `hsla(${258 + (prismPhase % 30)}, 40%, ${66 + diff * 24}%, ${baseAlpha})`;
          }
        }

        const p2d = face.indices.map((i) => projected[i]);
        ctx.beginPath();
        p2d.forEach((p, k) => {
          if (k === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        });
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();

        ctx.strokeStyle =
          theme === 'dark'
            ? front
              ? `rgba(245, 226, 181, ${0.28 + spec * 0.55})`
              : 'rgba(182, 158, 220, 0.12)'
            : front
              ? `rgba(52, 26, 85, ${0.2 + spec * 0.32})`
              : 'rgba(148, 126, 173, 0.12)';
        ctx.lineWidth = front ? 0.9 : 0.45;
        ctx.stroke();

        if (front && spec > brightestPoint.spec) {
          brightestPoint = {
            x: p2d.reduce((s, p) => s + p.sx, 0) / p2d.length,
            y: p2d.reduce((s, p) => s + p.sy, 0) / p2d.length,
            spec,
          };
        }
      }

      // Dynamic razor-sharp 4-point starburst flare on the brightest facet!
      if (brightestPoint.spec > 0.28) {
        const starSize = (compact ? 14 : 24) * (0.6 + brightestPoint.spec * 0.9);
        ctx.save();
        ctx.translate(brightestPoint.x, brightestPoint.y);
        ctx.fillStyle = theme === 'dark' ? '#fff7e0' : '#c9a46b';
        ctx.globalAlpha = Math.min(0.95, brightestPoint.spec);
        ctx.beginPath();
        const inner = starSize * 0.12;
        ctx.moveTo(0, -starSize);
        ctx.quadraticCurveTo(inner, -inner, starSize, 0);
        ctx.quadraticCurveTo(inner, inner, 0, starSize);
        ctx.quadraticCurveTo(-inner, inner, -starSize, 0);
        ctx.quadraticCurveTo(-inner, -inner, 0, -starSize);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      raf = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [theme, compact]);

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    rotRef.current.vy = dx * 0.0085;
    rotRef.current.vx = dy * 0.006;
    rotRef.current.ry += dx * 0.011;
    rotRef.current.rx = Math.max(-0.95, Math.min(1.1, rotRef.current.rx + dy * 0.009));
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
  };
  const onUp = () => {
    dragRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className={`touch-none select-none ${className}`}
      aria-label="Interactive 3D brilliant-cut diamond crystal. Drag to rotate."
    />
  );
}
