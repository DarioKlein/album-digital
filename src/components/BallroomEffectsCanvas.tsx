import { useEffect, useRef } from 'react';

interface BurstEvent {
  id: number;
  xRatio: number;
  yRatio: number;
}

interface BallroomEffectsCanvasProps {
  mousePos: { x: number; y: number; active: boolean };
  burst?: BurstEvent | null;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  flip: number;
  flipSpeed: number;
  alpha: number;
}

interface TrailSparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  decay: number;
}

export function BallroomEffectsCanvas({
  mousePos,
  burst,
}: BallroomEffectsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef(mousePos);
  const sparklesRef = useRef<TrailSparkle[]>([]);
  const lastTrailRef = useRef({ x: -100, y: -100, t: 0 });

  useEffect(() => {
    mouseRef.current = mousePos;
    if (!mousePos.active) return;

    const now = performance.now();
    const dx = mousePos.x - lastTrailRef.current.x;
    const dy = mousePos.y - lastTrailRef.current.y;
    if (dx * dx + dy * dy > 36 || now - lastTrailRef.current.t > 45) {
      lastTrailRef.current = { x: mousePos.x, y: mousePos.y, t: now };
      for (let i = 0; i < 2; i++) {
        sparklesRef.current.push({
          x: mousePos.x + (Math.random() - 0.5) * 10,
          y: mousePos.y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.4 - Math.random() * 0.8,
          r: 1.2 + Math.random() * 1.8,
          alpha: 0.9,
          decay: 0.022 + Math.random() * 0.015,
        });
      }
    }
  }, [mousePos]);

  useEffect(() => {
    if (!burst || !canvasRef.current) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const cx = burst.xRatio * w;
    const cy = burst.yRatio * h;
    for (let i = 0; i < 22; i++) {
      const ang = (Math.PI * 2 * i) / 22 + Math.random() * 0.3;
      const spd = 0.8 + Math.random() * 2.4;
      sparklesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.5,
        r: 1.5 + Math.random() * 2.3,
        alpha: 1,
        decay: 0.018 + Math.random() * 0.012,
      });
    }
  }, [burst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Twinkling stars in the upper-center sky arch
    const stars: Star[] = Array.from({ length: 55 }, () => ({
      x: width * (0.24 + Math.random() * 0.52),
      y: height * (0.04 + Math.random() * 0.34),
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.03,
    }));

    // Floating golden magic dust motes
    const motes: DustMote[] = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.12 - Math.random() * 0.25,
      r: 1 + Math.random() * 2,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    // Drifting red rose petals
    const petals: Petal[] = Array.from({ length: 12 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.35 + Math.random() * 0.45,
      size: 6 + Math.random() * 5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      flip: Math.random() * Math.PI * 2,
      flipSpeed: 0.03 + Math.random() * 0.03,
      alpha: 0.75 + Math.random() * 0.2,
    }));

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const m = mouseRef.current;

      // 1. Twinkling sky stars
      for (const s of stars) {
        const tw = 0.45 + 0.55 * Math.sin(tick * s.speed + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 240, 200, ${(tw * 0.85).toFixed(3)})`;
        ctx.fill();
      }

      // 2. Golden magic dust motes (with subtle mouse repulsion/swirl)
      for (const d of motes) {
        if (m.active) {
          const dx = d.x - m.x;
          const dy = d.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            d.vx += (dx / dist) * 0.06;
            d.vy += (dy / dist) * 0.06;
          }
        }
        d.vx *= 0.985;
        d.vy = d.vy * 0.985 - 0.003;
        d.x += d.vx + Math.sin(tick * 0.02 + d.phase) * 0.18;
        d.y += d.vy;

        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        }
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;

        const glow = 0.5 + 0.5 * Math.sin(tick * 0.04 + d.phase);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 222, 145, ${(d.alpha * glow).toFixed(3)})`;
        ctx.fill();
      }

      // 3. Drifting red rose petals
      for (const p of petals) {
        if (m.active) {
          const dx = p.x - m.x;
          const dy = p.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            p.vx += (dx / dist) * 0.08;
            p.vy += (dy / dist) * 0.04;
          }
        }
        p.vx *= 0.985;
        p.vy = Math.min(1.2, Math.max(0.25, p.vy * 0.99 + 0.004));
        p.x += p.vx + Math.sin(tick * 0.025 + p.flip) * 0.35;
        p.y += p.vy;
        p.angle += p.spin;
        p.flip += p.flipSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
          p.vx = (Math.random() - 0.5) * 0.45;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, 0.55 + 0.45 * Math.cos(p.flip));
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.9,
          -p.size * 0.5,
          p.size * 0.85,
          p.size * 0.75,
          0,
          p.size
        );
        ctx.bezierCurveTo(
          -p.size * 0.85,
          p.size * 0.75,
          -p.size * 0.9,
          -p.size * 0.5,
          0,
          -p.size
        );
        const grad = ctx.createLinearGradient(0, -p.size, 0, p.size);
        grad.addColorStop(0, `rgba(218, 48, 72, ${p.alpha})`);
        grad.addColorStop(1, `rgba(128, 18, 36, ${p.alpha})`);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }

      // 4. Cursor stardust trail & burst sparkles
      const nextSparkles: TrailSparkle[] = [];
      for (const sp of sparklesRef.current) {
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= sp.decay;
        if (sp.alpha > 0.02) {
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 232, 165, ${sp.alpha.toFixed(3)})`;
          ctx.fill();
          nextSparkles.push(sp);
        }
      }
      sparklesRef.current = nextSparkles;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20"
    />
  );
}
