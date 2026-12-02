import { useState } from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { BallroomEffectsCanvas } from './BallroomEffectsCanvas';

interface BurstEvent {
  id: number;
  xRatio: number;
  yRatio: number;
}

interface BallroomBackdropProps {
  active: boolean;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  mousePos: { x: number; y: number; active: boolean };
  burst: BurstEvent | null;
  onTriggerBurst: (xRatio: number, yRatio: number) => void;
}

/**
 * Cenário encantado do salão com parallax, halos de luz animados,
 * zonas interativas (rosa encantada e candelabros) e partículas em canvas.
 * Quando `active` muda para `false`, o salão dissolve, desfoca e dá um leve zoom suave
 * revelando continuamente a mesa de tecido por baixo, sem cortes escuros.
 */
export function BallroomBackdrop({
  active,
  parallaxX,
  parallaxY,
  mousePos,
  burst,
  onTriggerBurst,
}: BallroomBackdropProps) {
  const [hoveredZone, setHoveredZone] = useState<'rose' | 'leftCandle' | 'rightCandle' | null>(null);

  return (
    <motion.div
      initial={false}
      animate={
        active
          ? { opacity: 1, scale: 1 }
          : { opacity: 0, scale: 1.12 }
      }
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {/* Parallax Ballroom Painting + Synchronized Light Halos */}
      <motion.div
        style={{ x: parallaxX, y: parallaxY, scale: 1.05 }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/intro-ballroom-hd.webp"
          alt=""
          className="h-full w-full object-cover object-center"
        />

        {/* Soft edge vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, transparent 38%, rgba(10, 8, 20, 0.44) 100%)',
          }}
        />

        {/* Chandelier Glows */}
        <div className="animate-candle absolute left-[24%] top-[23%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD984]/24 blur-2xl" />
        <div
          className="animate-candle absolute right-[21%] top-[23%] h-24 w-24 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD984]/24 blur-2xl"
          style={{ animationDelay: '0.8s' }}
        />

        {/* Left & Right Candelabra Glows */}
        <div
          className={`animate-candle absolute left-[28%] top-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD27D] blur-2xl transition-all duration-300 ${
            hoveredZone === 'leftCandle' ? 'h-32 w-32 opacity-55' : 'h-20 w-20 opacity-28'
          }`}
        />
        <div
          className={`animate-candle absolute right-[27.5%] top-[62%] translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD27D] blur-2xl transition-all duration-300 ${
            hoveredZone === 'rightCandle' ? 'h-32 w-32 opacity-55' : 'h-20 w-20 opacity-28'
          }`}
          style={{ animationDelay: '0.6s' }}
        />

        {/* Enchanted Rose Glass Dome Aura */}
        <div
          className={`animate-fairy absolute left-[35.5%] top-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFE29A] blur-2xl transition-all duration-300 ${
            hoveredZone === 'rose' ? 'h-36 w-36 opacity-60' : 'h-24 w-24 opacity-30'
          }`}
        />

        {/* Crescent Moon Halo */}
        <div className="animate-fairy absolute right-[26.5%] top-[16.5%] h-28 w-28 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF0C2]/22 blur-2xl" />
      </motion.div>

      {/* Interactive Petals, Magic Dust & Cursor Stardust Canvas */}
      <BallroomEffectsCanvas mousePos={mousePos} burst={burst} />

      {/* Interactive Hotspots (only clickable while active) */}
      {active && (
        <div className="pointer-events-none absolute inset-0 z-30 hidden md:block">
          <button
            type="button"
            aria-label="Iluminar candelabro esquerdo"
            onMouseEnter={() => {
              setHoveredZone('leftCandle');
              onTriggerBurst(0.28, 0.62);
            }}
            onMouseLeave={() => setHoveredZone(null)}
            onClick={() => onTriggerBurst(0.28, 0.62)}
            className="pointer-events-auto absolute left-[25%] top-[53%] h-28 w-16 cursor-pointer rounded-full bg-transparent"
          />
          <button
            type="button"
            aria-label="Tocar na rosa encantada"
            onMouseEnter={() => {
              setHoveredZone('rose');
              onTriggerBurst(0.355, 0.65);
            }}
            onMouseLeave={() => setHoveredZone(null)}
            onClick={() => onTriggerBurst(0.355, 0.65)}
            className="pointer-events-auto absolute left-[33%] top-[56%] h-28 w-16 cursor-pointer rounded-full bg-transparent"
          />
          <button
            type="button"
            aria-label="Iluminar candelabro direito"
            onMouseEnter={() => {
              setHoveredZone('rightCandle');
              onTriggerBurst(0.725, 0.62);
            }}
            onMouseLeave={() => setHoveredZone(null)}
            onClick={() => onTriggerBurst(0.725, 0.62)}
            className="pointer-events-auto absolute right-[25%] top-[53%] h-28 w-16 cursor-pointer rounded-full bg-transparent"
          />
        </div>
      )}
    </motion.div>
  );
}
