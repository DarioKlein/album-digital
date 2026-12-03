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
  visible?: boolean;
}

export function StarfieldCanvas({
  shootingSignal = 0,
  visible = true,
}: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shootingStarsRef = useRef<ShootingStar[]>([]);

  useEffect(() => {
    if (shootingSignal > 0) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Primary bright shooting star streaking across the upper sky above the book
      shootingStarsRef.current.push({
        x: Math.random() * w * 0.45 + w * 0.08,
        y: Math.random() * h * 0.16 + 18,
        vx: 9 + Math.random() * 4,
        vy: 2.2 + Math.random() * 2,
        len: 120 + Math.random() * 60,
        alpha: 1,
      });
      // Secondary softer companion streak
      shootingStarsRef.current.push({
        x: Math.random() * w * 0.4 + w * 0.25,
        y: Math.random() * h * 0.25 + 40,
        vx: 7.5 + Math.random() * 3.5,
        vy: 3.4 + Math.random() * 2.2,
        len: 85 + Math.random() * 45,
        alpha: 0.85,
      });
    }
  }, [shootingSignal]);

  useEffect(() => {
    if (!visible) return;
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

    const starCount = Math.min(90, Math.floor((width * height) / 16000));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.35,
      alpha: Math.random() * 0.42 + 0.16,
      speed: Math.random() * 0.014 + 0.004,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.45,
    }));

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
        const opacity = s.alpha * (0.4 + 0.6 * twinkle);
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
        st.alpha -= 0.015;
        if (st.alpha > 0.02) {
          const tailX = st.x - st.vx * (st.len / 8);
          const tailY = st.y - st.vy * (st.len / 8);
          const lineGrad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
          lineGrad.addColorStop(0, `rgba(255, 248, 224, ${st.alpha})`);
          lineGrad.addColorStop(0.45, `rgba(232, 198, 125, ${(st.alpha * 0.6).toFixed(3)})`);
          lineGrad.addColorStop(1, 'rgba(232, 198, 125, 0)');
          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(st.x, st.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 252, 240, ${st.alpha})`;
          ctx.fill();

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
  }, [visible]);

  if (!visible) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
}
