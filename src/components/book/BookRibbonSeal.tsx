import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface BookRibbonSealProps {
  isUntying: boolean;
  onUntie: () => void;
}

const SPRING_TACTILE = { type: 'spring' as const, stiffness: 320, damping: 22 };
const UNTIE_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fita de cetim bordô dividida ao centro (desfaz-se em direções opostas ao abrir),
 * com laço de seda esculpido em camadas animadas + cordão dourado horizontal +
 * etiqueta-marcador "Abra aqui · PUXE A FITA" posicionada ao lado do laço (zero sobreposição).
 */
export function BookRibbonSeal({ isUntying, onUntie }: BookRibbonSealProps) {
  const [isHovered, setIsHovered] = useState(false);

  const activeHover = isHovered && !isUntying;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-30"
      style={{ top: '62%' }}
    >
      {/* Split Horizontal Satin Ribbon Band (unwraps outward left & right from knot on untie) */}
      <div
        style={{ height: 'clamp(18px, calc(var(--book-h, 540px) * 0.040), 24px)' }}
        className="relative flex w-full"
      >
        {/* Left ribbon half */}
        <motion.div
          initial={false}
          animate={
            isUntying
              ? { scaleX: 0, opacity: 0 }
              : { scaleX: 1, opacity: 1 }
          }
          transition={{ duration: 0.62, delay: isUntying ? 0.1 : 0, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="relative h-full w-1/2 overflow-hidden bg-gradient-to-b from-[#AA2B47] via-[#831932] to-[#520C1D] shadow-[0_6px_14px_rgba(38,14,18,0.42)]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-1.5 h-2 bg-gradient-to-b from-white/20 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-[2px] h-px bg-[#E8C67D]/80" />
          <div className="pointer-events-none absolute inset-x-0 bottom-[2px] h-px bg-[#E8C67D]/80" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
          {/* Ambient silk sheen */}
          <div
            aria-hidden="true"
            className="animate-ribbon-sheen pointer-events-none absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#FFE8B0]/40 to-transparent"
          />
          {/* Hover warm silk glow */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: activeHover ? 0.35 : 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#FFD98A]/45 to-[#FFD98A]/60"
          />
        </motion.div>

        {/* Right ribbon half */}
        <motion.div
          initial={false}
          animate={
            isUntying
              ? { scaleX: 0, opacity: 0 }
              : { scaleX: 1, opacity: 1 }
          }
          transition={{ duration: 0.62, delay: isUntying ? 0.1 : 0, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformOrigin: 'right center' }}
          className="relative h-full w-1/2 overflow-hidden bg-gradient-to-b from-[#AA2B47] via-[#831932] to-[#520C1D] shadow-[0_6px_14px_rgba(38,14,18,0.42)]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-1.5 h-2 bg-gradient-to-b from-white/20 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-[2px] h-px bg-[#E8C67D]/80" />
          <div className="pointer-events-none absolute inset-x-0 bottom-[2px] h-px bg-[#E8C67D]/80" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-black/38 to-transparent" />
          {/* Ambient silk sheen */}
          <div
            aria-hidden="true"
            className="animate-ribbon-sheen pointer-events-none absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#FFE8B0]/40 to-transparent"
            style={{ animationDelay: '0.45s' }}
          />
          {/* Hover warm silk glow */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: activeHover ? 0.35 : 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-[#FFD98A]/45 to-[#FFD98A]/60"
          />
        </motion.div>
      </div>

      {/* Centered Side-by-Side Sculpted Silk Bow + Gold Cord + Horizontal Pull-Tag */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center pl-4">
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!isUntying) onUntie();
          }}
          onHoverStart={() => !isUntying && setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          onFocus={() => !isUntying && setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          aria-label="Retirar fita e abrir o álbum"
          className="pointer-events-auto relative inline-flex cursor-pointer items-center focus:outline-none"
        >
          {/* Enchanted warm halo behind bow on hover */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: activeHover ? 0.75 : 0,
              scale: activeHover ? 1.15 : 0.85,
            }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute left-2 top-1/2 h-16 w-28 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,224,148,0.55)_0%,rgba(232,198,125,0.18)_55%,transparent_75%)] blur-md"
          />

          {/* PIECE 1: Sculpted Multi-Layered Silk Bow (tails 100% unobstructed!) */}
          <div className="relative z-20 translate-y-[12%]">
            <svg
              viewBox="0 0 140 104"
              shapeRendering="geometricPrecision"
              style={{
                width:
                  'clamp(68px, min(calc(var(--book-h, 540px) * 0.175), calc(var(--book-w, 438px) * 0.22)), 98px)',
                height:
                  'clamp(52px, min(calc(var(--book-h, 540px) * 0.132), calc(var(--book-w, 438px) * 0.165)), 74px)',
              }}
              className="relative overflow-visible drop-shadow-[0_6px_12px_rgba(32,10,16,0.48)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bowLeftGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#C43B59" />
                  <stop offset="52%" stopColor="#8A1C35" />
                  <stop offset="100%" stopColor="#560C1E" />
                </linearGradient>
                <linearGradient id="bowRightGrad" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#CC4160" />
                  <stop offset="52%" stopColor="#8F1E38" />
                  <stop offset="100%" stopColor="#5A0E20" />
                </linearGradient>
                <linearGradient id="bowTailGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#77162C" />
                  <stop offset="55%" stopColor="#A02844" />
                  <stop offset="100%" stopColor="#5E0F22" />
                </linearGradient>
                <linearGradient id="knotGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#CF4664" />
                  <stop offset="50%" stopColor="#94203A" />
                  <stop offset="100%" stopColor="#580D1F" />
                </linearGradient>
              </defs>

              {/* Left flowing curved ribbon tail with V-notch */}
              <motion.g
                initial={false}
                style={{ transformBox: 'view-box', transformOrigin: '68px 44px' }}
                animate={
                  isUntying
                    ? { x: -24, y: 26, rotate: -22, opacity: 0 }
                    : activeHover
                      ? { x: -2, y: 1, rotate: -7, opacity: 1 }
                      : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={isUntying ? { duration: 0.62, ease: UNTIE_EASE } : SPRING_TACTILE}
              >
                <path
                  d="M66 44 C56 61, 44 76, 33 97 L45 88 L54 99 C60 80, 66 63, 70 46 Z"
                  fill="url(#bowTailGrad)"
                  stroke="#E8C67D"
                  strokeWidth="0.95"
                  strokeOpacity="0.85"
                />
              </motion.g>

              {/* Right flowing curved ribbon tail with V-notch */}
              <motion.g
                initial={false}
                style={{ transformBox: 'view-box', transformOrigin: '72px 44px' }}
                animate={
                  isUntying
                    ? { x: 32, y: 26, rotate: 24, opacity: 0 }
                    : activeHover
                      ? { x: 2, y: 1, rotate: 8, opacity: 1 }
                      : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={isUntying ? { duration: 0.62, ease: UNTIE_EASE } : SPRING_TACTILE}
              >
                <path
                  d="M74 44 C84 61, 96 76, 108 95 L96 88 L88 99 C82 80, 75 63, 70 46 Z"
                  fill="url(#bowTailGrad)"
                  stroke="#E8C67D"
                  strokeWidth="0.95"
                  strokeOpacity="0.85"
                />
              </motion.g>

              {/* Left silk loop (back fold + sculpted front loop + inner crease) */}
              <motion.g
                initial={false}
                style={{ transformBox: 'view-box', transformOrigin: '68px 40px' }}
                animate={
                  isUntying
                    ? { x: -32, y: -8, rotate: -26, opacity: 0 }
                    : activeHover
                      ? { x: -1.5, y: 0, rotate: -5, scaleX: 1.03, opacity: 1 }
                      : { x: 0, y: 0, rotate: 0, scaleX: 1, opacity: 1 }
                }
                transition={isUntying ? { duration: 0.58, ease: UNTIE_EASE } : SPRING_TACTILE}
              >
                <path
                  d="M64 40 C42 22, 16 26, 20 44 C23 55, 45 52, 64 43 Z"
                  fill="#520B1C"
                />
                <path
                  d="M66 39 C46 11, 12 14, 14 36 C16 52, 42 52, 66 43 Z"
                  fill="url(#bowLeftGrad)"
                  stroke="#E8C67D"
                  strokeWidth="1.15"
                  strokeOpacity="0.9"
                />
                <path
                  d="M62 40 C46 31, 30 32, 24 38 C32 42, 46 42, 62 41 Z"
                  fill="#440816"
                  opacity="0.58"
                />
              </motion.g>

              {/* Right silk loop (pulls subtly toward the tag on hover) */}
              <motion.g
                initial={false}
                style={{ transformBox: 'view-box', transformOrigin: '72px 40px' }}
                animate={
                  isUntying
                    ? { x: 40, y: -6, rotate: 24, opacity: 0 }
                    : activeHover
                      ? { x: 2.5, y: 0, rotate: 6, scaleX: 1.06, opacity: 1 }
                      : { x: 0, y: 0, rotate: 0, scaleX: 1, opacity: 1 }
                }
                transition={isUntying ? { duration: 0.58, ease: UNTIE_EASE } : SPRING_TACTILE}
              >
                <path
                  d="M76 40 C98 22, 124 26, 120 44 C117 55, 95 52, 76 43 Z"
                  fill="#520B1C"
                />
                <path
                  d="M74 39 C94 11, 128 14, 126 36 C124 52, 98 52, 74 43 Z"
                  fill="url(#bowRightGrad)"
                  stroke="#E8C67D"
                  strokeWidth="1.15"
                  strokeOpacity="0.9"
                />
                <path
                  d="M78 40 C94 31, 110 32, 116 38 C108 42, 94 42, 78 41 Z"
                  fill="#440816"
                  opacity="0.58"
                />
              </motion.g>

              {/* Gathered center knot with fine gold diamond jewel */}
              <motion.g
                initial={false}
                style={{ transformBox: 'view-box', transformOrigin: '70px 40px' }}
                animate={
                  isUntying
                    ? { scale: 0.65, opacity: 0 }
                    : activeHover
                      ? { scale: 1.06, opacity: 1 }
                      : { scale: 1, opacity: 1 }
                }
                transition={isUntying ? { duration: 0.45, ease: UNTIE_EASE } : SPRING_TACTILE}
              >
                <rect
                  x="61"
                  y="31"
                  width="18"
                  height="18"
                  rx="6"
                  fill="url(#knotGrad)"
                  stroke="#E8C67D"
                  strokeWidth="1.25"
                />
                <ellipse cx="68" cy="36" rx="4" ry="1.6" fill="white" opacity="0.28" />
                <path d="M70 36.5 L73 40 L70 43.5 L67 40 Z" fill="#F2D791" opacity="0.9" />
              </motion.g>
            </svg>
          </div>

          {/* PIECE 2: Horizontal Braided Gold Silk Cord connecting knot to pull-tag eyelet */}
          <motion.svg
            viewBox="0 0 26 14"
            shapeRendering="geometricPrecision"
            fill="none"
            aria-hidden="true"
            initial={false}
            animate={
              isUntying
                ? { x: 48, opacity: 0 }
                : activeHover
                  ? { scaleX: 1.32, x: 1, opacity: 1 }
                  : { scaleX: 1, x: 0, opacity: 1 }
            }
            transition={isUntying ? { duration: 0.52, ease: UNTIE_EASE } : SPRING_TACTILE}
            style={{ transformOrigin: 'left center' }}
            className="relative z-10 -ml-2 -mr-1.5 h-3.5 w-6 overflow-visible drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
          >
            <path
              d="M1 7 C7 4.5, 16 9.5, 25 7"
              stroke="#E8C67D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M1 7 C7 4.5, 16 9.5, 25 7"
              stroke="#FFF2CC"
              strokeWidth="0.6"
              strokeDasharray="2 3"
              strokeLinecap="round"
            />
          </motion.svg>

          {/* PIECE 3: Luxury Horizontal Notched Parchment Pull-Tag (cleanly beside the bow!) */}
          <motion.div
            initial={false}
            animate={
              isUntying
                ? { x: 175, y: 6, rotate: 6, opacity: 0 }
                : activeHover
                  ? { x: 8, y: -0.5, rotate: 0, opacity: 1 }
                  : { x: 0, y: 0, rotate: 0, opacity: 1 }
            }
            whileTap={isUntying ? undefined : { x: 13 }}
            transition={isUntying ? { duration: 0.65, ease: UNTIE_EASE } : SPRING_TACTILE}
            className="relative z-20 drop-shadow-[0_7px_14px_rgba(24,10,16,0.48)]"
          >
            <div
              style={{
                clipPath:
                  'polygon(0% 18%, 7% 0%, 91% 0%, 100% 50%, 91% 100%, 7% 100%, 0% 82%)',
              }}
              className={`relative flex items-center gap-2 overflow-hidden bg-gradient-to-b py-1.5 pl-2.5 pr-3.5 transition-colors duration-300 ${
                activeHover
                  ? 'from-[#FFFDF8] via-[#FAF2E2] to-[#F2E3C4]'
                  : 'from-[#FCF7EC] via-[#F7EDD9] to-[#EBDCBD]'
              }`}
            >
              {/* Inner fine gold frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[2.5px] border border-[#C69B46]/80"
              />

              {/* Diagonal metallic shimmer sweep on hover */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={
                  activeHover
                    ? { x: ['-130%', '220%'], opacity: [0, 0.7, 0] }
                    : { x: '-130%', opacity: 0 }
                }
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-y-0 left-0 w-10 -skew-x-20 bg-gradient-to-r from-transparent via-[#FFEAB3]/75 to-transparent"
              />

              {/* Brass grommet eyelet connected to the gold cord */}
              <span className="relative z-10 block h-2.5 w-2.5 shrink-0 rounded-full border-[1.5px] border-[#B68938] bg-[#241628] shadow-inner" />

              {/* Crisp stacked typography */}
              <div className="relative z-10 flex flex-col items-start text-left">
                <span
                  style={{
                    fontSize:
                      'clamp(16px, min(calc(var(--book-h, 540px) * 0.036), calc(var(--book-w, 438px) * 0.045)), 22px)',
                  }}
                  className="whitespace-nowrap font-hand font-bold leading-none text-[#6C1428]"
                >
                  Abra aqui
                </span>
                <span
                  style={{
                    fontSize:
                      'clamp(7.5px, min(calc(var(--book-h, 540px) * 0.0145), calc(var(--book-w, 438px) * 0.0185)), 9.5px)',
                  }}
                  className="mt-0.5 whitespace-nowrap font-bold uppercase tracking-[0.14em] text-[#5C4014]"
                >
                  puxe a fita
                </span>
              </div>

              {/* Tactile gliding chevron */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ x: activeHover ? 3 : 0 }}
                transition={SPRING_TACTILE}
                className="relative z-10 -mr-0.5 flex items-center text-[#9E7328]"
              >
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.4]" />
              </motion.span>
            </div>
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
}
