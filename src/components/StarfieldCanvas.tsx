import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
  gold: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
}

interface StarfieldCanvasProps {
  shootingSignal?: number;
}

export function StarfieldCanvas({ shootingSignal = 0 }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shootingStarsRef = useRef<ShootingStar[]>([]);

  useEffect(() => {
    if (shootingSignal > 0) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      shootingStarsRef.current.push({
        x: Math.random() * w * 0.7 + w * 0.1,
        y: Math.random() * h * 0.35 + 20,
        vx: 7 + Math.random() * 4,
        vy: 3.5 + Math.random() * 2.5,
        len: 90 + Math.random() * 50,
        alpha: 1,
      });
    }
  }, [shootingSignal]);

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

    const starCount = Math.min(130, Math.floor((width * height) / 11000));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.6 + 0.25,
      speed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.28,
    }));

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      // Subtle midnight radial glow
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75
      );
      grad.addColorStop(0, 'rgba(26, 34, 72, 0.38)');
      grad.addColorStop(0.55, 'rgba(13, 17, 38, 0.18)');
      grad.addColorStop(1, 'rgba(8, 11, 22, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
        const opacity = s.alpha * (0.45 + 0.55 * twinkle);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(232, 198, 125, ${opacity.toFixed(3)})`
          : `rgba(245, 239, 230, ${opacity.toFixed(3)})`;
        ctx.fill();
      }

      // Shooting stars
      const active: ShootingStar[] = [];
      for (const st of shootingStarsRef.current) {
        st.x += st.vx;
        st.y += st.vy;
        st.alpha -= 0.016;
        if (st.alpha > 0.02) {
          const tailX = st.x - st.vx * (st.len / 8);
          const tailY = st.y - st.vy * (st.len / 8);
          const lineGrad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
          lineGrad.addColorStop(0, `rgba(255, 244, 214, ${st.alpha})`);
          lineGrad.addColorStop(1, 'rgba(232, 198, 125, 0)');
          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          active.push(st);
        }
      }
      shootingStarsRef.current = active;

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
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
