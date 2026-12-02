import type { CSSProperties, ReactNode } from 'react';
import { Heart } from 'lucide-react';
import { albumData } from '../../data/albumData';
import { PhotoSlot } from '../PhotoSlot';

interface BookCoverArtProps {
  onClick?: () => void;
  ribbonOverlay?: ReactNode;
  showOpenHint?: boolean;
}

function formatStartDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '07 · 12 · 2024';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd} · ${mm} · ${yyyy}`;
}

/**
 * Ornamento barroco em vetor SVG de altíssima definição para as 4 cantoneiras da capa.
 */
function BaroqueCorner({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      style={{
        width: 'clamp(38px, calc(var(--book-h, 540px) * 0.11), 64px)',
        height: 'clamp(38px, calc(var(--book-h, 540px) * 0.11), 64px)',
        ...style,
      }}
      className={`pointer-events-none ${className}`}
    >
      {/* Outer sculpted L-frame */}
      <path
        d="M4 76 L4 18 C4 10, 10 4, 18 4 L76 4"
        stroke="#A3772A"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M10 72 L10 22 C10 15, 15 10, 22 10 L72 10"
        stroke="#C29845"
        strokeWidth="1.1"
        strokeOpacity="0.9"
      />
      {/* Baroque scrollwork curls */}
      <path
        d="M16 56 C16 42, 26 36, 20 26 C16 20, 22 14, 29 18 C36 22, 32 32, 24 30"
        stroke="#916722"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M56 16 C42 16, 36 26, 26 20 C20 16, 14 22, 18 29 C22 36, 32 32, 30 24"
        stroke="#916722"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Delicate corner floral jewel */}
      <path
        d="M14 14 L22 17 L17 22 Z"
        fill="#B68B3C"
        fillOpacity="0.9"
      />
      <circle cx="15" cy="15" r="2.6" fill="#B5596E" stroke="#855E1C" strokeWidth="0.9" />
      <circle cx="38" cy="14" r="1.5" fill="#B68B3C" />
      <circle cx="14" cy="38" r="1.5" fill="#B68B3C" />
    </svg>
  );
}

/**
 * Moldura lateral botânica em ouro fino para dar cara de livro de luxo encadernado.
 */
function VerticalFiligreeBorder({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 320"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      style={
        side === 'left'
          ? { left: 'clamp(23px, calc(var(--book-w, 438px) * 0.072), 34px)' }
          : { right: '11px' }
      }
      className="pointer-events-none absolute top-1/2 h-[64%] w-5 -translate-y-1/2"
    >
      <line x1="12" y1="8" x2="12" y2="312" stroke="#A88034" strokeWidth="1" strokeOpacity="0.78" />
      {[32, 82, 132, 182, 232, 282].map((y) => (
        <g key={y}>
          <path
            d={`M12 ${y - 12} C6 ${y - 6}, 6 ${y + 6}, 12 ${y + 12} C18 ${y + 6}, 18 ${y - 6}, 12 ${y - 12} Z`}
            stroke="#9E7328"
            strokeWidth="1"
            fill="#D4AE60"
            fillOpacity="0.2"
          />
          <circle cx="12" cy={y} r="1.7" fill="#A65066" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Capa dura de luxo estilo livro encadernado artesanalmente:
 * lombada esquerda com 5 nervuras douradas em relevo, moldura barroca em ouro,
 * guirlanda botânica/celeste detalhada ao redor do medalhão circular da foto,
 * tipografia nítida em alto contraste e respiro limpo para a fita de cetim (~64.5%).
 */
export function BookCoverArt({
  onClick,
  ribbonOverlay,
  showOpenHint = true,
}: BookCoverArtProps) {
  const { couple, coverPhoto } = albumData;
  const dateStr = formatStartDate(couple.startDateISO);

  return (
    <div
      onClick={onClick}
      style={{
        paddingLeft: 'calc(var(--book-w, 438px) * 0.068)',
        paddingRight: 'calc(var(--book-w, 438px) * 0.068)',
        paddingTop: 'max(24px, calc(var(--book-h, 540px) * 0.052))',
        paddingBottom: 'max(28px, calc(var(--book-h, 540px) * 0.058))',
      }}
      className={`linen-cover relative flex h-full w-full select-none flex-col items-center justify-between overflow-visible text-center ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Sculpted Hardcover Left Spine Hinge + 5 Raised Gold Ribs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 overflow-hidden rounded-l-sm"
        style={{
          width: 'clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px)',
          background:
            'linear-gradient(90deg, rgba(64,42,28,0.34) 0%, rgba(255,250,240,0.65) 22%, rgba(78,52,36,0.32) 48%, rgba(255,252,245,0.45) 68%, rgba(168,128,62,0.18) 84%, transparent 100%)',
        }}
      >
        {[14, 32, 50, 68, 86].map((pct) => (
          <div
            key={pct}
            style={{ top: `${pct}%` }}
            className="absolute inset-x-0.5 h-[4px] rounded-full bg-gradient-to-b from-[#F2D99B] via-[#B88B3B] to-[#6E4D19] opacity-80 shadow-xs"
          />
        ))}
      </div>

      {/* Rich Double Embossed Gold Outer Contour */}
      <div
        aria-hidden="true"
        style={{ left: 'clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px)' }}
        className="pointer-events-none absolute bottom-[10px] right-[10px] top-[10px] rounded-lg border-[1.5px] border-[#A47A2C]/85 shadow-[inset_0_0_0_2px_rgba(255,250,240,0.55)]"
      />
      <div
        aria-hidden="true"
        style={{ left: 'calc(clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px) + 6px)' }}
        className="pointer-events-none absolute bottom-[16px] right-[16px] top-[16px] rounded-md border border-[#B88E3D]/55"
      />

      {/* 4 Intricate Baroque Corner Flourishes */}
      <BaroqueCorner
        style={{ left: 'calc(clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px) - 1px)' }}
        className="absolute top-[9px] z-10"
      />
      <BaroqueCorner className="absolute right-[9px] top-[9px] z-10 rotate-90" />
      <BaroqueCorner
        style={{ left: 'calc(clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px) - 1px)' }}
        className="absolute bottom-[9px] z-10 -rotate-90"
      />
      <BaroqueCorner className="absolute bottom-[9px] right-[9px] z-10 rotate-180" />

      {/* Left & Right Vertical Gold Botanical Borders */}
      <VerticalFiligreeBorder side="left" />
      <VerticalFiligreeBorder side="right" />

      {/* Top Royal Header & Filigree Crest */}
      <div
        style={{ paddingLeft: 'calc(clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px) - 10px)' }}
        className="relative z-20 flex flex-col items-center"
      >
        <div className="flex items-center gap-2 text-[#8F631E]">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#9E7328]" />
          <span className="text-[10px]">✦</span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#9E7328]" />
        </div>
        <p
          style={{ fontSize: 'clamp(10px, calc(var(--book-h, 540px) * 0.0215), 13px)' }}
          className="mt-0.5 font-semibold uppercase tracking-[0.2em] text-[#583B14]"
        >
          O Livro da Nossa História
        </p>
      </div>

      {/* Grand Heirloom Floral/Celestial Wreath + Double-Bezel Gold Medallion */}
      <div
        style={{ paddingLeft: 'calc(clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px) - 10px)' }}
        className="relative z-20 flex w-full items-center justify-center"
      >
        <div
          style={{
            width: 'calc(var(--book-h, 540px) * 0.41)',
            height: 'calc(var(--book-h, 540px) * 0.41)',
          }}
          className="relative flex items-center justify-center"
        >
          <svg
            viewBox="0 0 260 260"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
          <defs>
            <linearGradient id="goldWreath" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D2A74E" />
              <stop offset="50%" stopColor="#8F631E" />
              <stop offset="100%" stopColor="#C69940" />
            </linearGradient>
          </defs>

          {/* Outer dotted celestial ring */}
          <circle
            cx="130"
            cy="130"
            r="116"
            stroke="url(#goldWreath)"
            strokeWidth="1.25"
            strokeDasharray="2.5 5"
          />
          {/* Sculpted scalloped floral ring */}
          <circle
            cx="130"
            cy="130"
            r="105"
            stroke="url(#goldWreath)"
            strokeWidth="1.45"
          />
          <circle
            cx="130"
            cy="130"
            r="97"
            stroke="#B35C72"
            strokeWidth="1"
            strokeOpacity="0.72"
          />

          {/* 16 golden botanical petals/rays radiating around the medallion */}
          {Array.from({ length: 16 }).map((_, i) => {
            const deg = i * 22.5;
            const rad = (deg * Math.PI) / 180;
            const inner = 98;
            const outer = i % 2 === 0 ? 116 : 110;
            const x1 = 130 + inner * Math.cos(rad);
            const y1 = 130 + inner * Math.sin(rad);
            const x2 = 130 + outer * Math.cos(rad);
            const y2 = 130 + outer * Math.sin(rad);
            return (
              <g key={deg}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="url(#goldWreath)"
                  strokeWidth={i % 2 === 0 ? 1.55 : 1.05}
                  strokeLinecap="round"
                />
                {i % 2 === 0 && (
                  <circle
                    cx={130 + 119 * Math.cos(rad)}
                    cy={130 + 119 * Math.sin(rad)}
                    r={i % 4 === 0 ? 3 : 2}
                    fill={i % 4 === 0 ? '#B5596E' : '#B68B3C'}
                  />
                )}
              </g>
            );
          })}

          {/* Top royal crown ornament */}
          <path
            d="M112 18 L120 8 L130 15 L140 8 L148 18 Z"
            fill="#BA8E38"
            stroke="#7A5216"
            strokeWidth="0.95"
          />
          <circle cx="130" cy="6" r="2.5" fill="#B5596E" />
        </svg>

        {/* Sculpted Double-Bezel Gold Locket Frame */}
        <div
          style={{
            width: 'calc(var(--book-h, 540px) * 0.295)',
            height: 'calc(var(--book-h, 540px) * 0.295)',
          }}
          className="relative overflow-hidden rounded-full border-[3.5px] border-[#B68630] bg-[#141932] p-1 shadow-[0_12px_28px_rgba(68,45,30,0.28),inset_0_0_0_2px_rgba(248,229,179,0.75)]"
        >
          <PhotoSlot
            src={coverPhoto.src}
            label={coverPhoto.label}
            hint={coverPhoto.hint}
            aspectClass="h-full w-full"
            className="rounded-full"
            circular
            objectPosition="center"
          />
        </div>
        </div>
      </div>

      {/* Clean breathing corridor for satin ribbon sash at ~62% */}
      <div style={{ height: 'calc(var(--book-h, 540px) * 0.072)' }} />

      {/* Bottom High-Contrast Embossed Names, Date & 2-Year Crest */}
      <div
        style={{ paddingLeft: 'calc(clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px) - 10px)' }}
        className="relative z-20 flex w-full flex-col items-center pb-0"
      >
        <p
          style={{
            fontSize:
              'clamp(16px, min(calc(var(--book-h, 540px) * 0.044), calc(var(--book-w, 438px) * 0.052)), 26px)',
          }}
          className="grid w-full grid-cols-[1fr_auto_1fr] items-baseline font-display font-semibold uppercase leading-none tracking-[0.1em] text-[#24140D]"
        >
          <span className="text-right">{couple.giverName}</span>
          <span className="mx-[0.28em] inline-block font-medium text-[#96364E]">
            &amp;
          </span>
          <span className="text-left">{couple.receiverName}</span>
        </p>

        {/* Delicate gold filigree rule */}
        <div
          style={{ marginTop: 'calc(var(--book-h, 540px) * 0.016)' }}
          className="flex items-center gap-2 text-[#A3772A]"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#A3772A]" />
          <span className="text-[9px]">◆</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#A3772A]" />
        </div>

        <p
          style={{
            fontSize: 'clamp(10px, calc(var(--book-h, 540px) * 0.021), 12.5px)',
            marginTop: 'calc(var(--book-h, 540px) * 0.012)',
          }}
          className="font-bold tracking-[0.22em] text-[#583B14]"
        >
          DESDE {dateStr}
        </p>

        <div
          style={{
            fontSize: 'clamp(9.5px, calc(var(--book-h, 540px) * 0.019), 11.5px)',
            marginTop: 'calc(var(--book-h, 540px) * 0.016)',
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#9E7328]/75 bg-gradient-to-r from-[#C46C80]/15 via-[#E8C67D]/25 to-[#C46C80]/15 px-3.5 py-0.5 font-bold uppercase tracking-[0.2em] text-[#6D1F34] shadow-xs"
        >
          <Heart className="h-3 w-3 fill-[#96364E] text-[#96364E]" />
          <span>2 Anos</span>
          <Heart className="h-3 w-3 fill-[#96364E] text-[#96364E]" />
        </div>

        {showOpenHint && (
          <p className="mt-1.5 text-[11px] italic text-[#5C411D]">
            Clique na capa para abrir o livro
          </p>
        )}
      </div>

      {/* Ribbon Seal Overlay directly attached to physical front cover */}
      {ribbonOverlay}
    </div>
  );
}

/**
 * Fileira vertical barroca de corações e espirais gravados para as laterais da contracapa.
 */
function BackCoverVerticalFiligree({ side }: { side: 'left' | 'right' }) {
  const motifs = [30, 74, 118, 162, 206, 250, 294, 338, 382, 426];

  return (
    <svg
      viewBox="0 0 36 456"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      style={
        side === 'left'
          ? { left: '14px' }
          : { right: 'calc(clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px) + 10px)' }
      }
      className="pointer-events-none absolute inset-y-6 h-[calc(100%-48px)] w-6"
    >
      <line x1="18" y1="6" x2="18" y2="450" stroke="#4A3059" strokeWidth="0.7" strokeOpacity="0.45" />
      {motifs.map((y) => (
        <g key={y}>
          {/* Sculpted double-scroll heart medallion */}
          <path
            d={`M18 ${y - 12} C10 ${y - 16}, 6 ${y - 5}, 18 ${y + 9} C30 ${y - 5}, 26 ${y - 16}, 18 ${y - 12} Z`}
            stroke="#4A3059"
            strokeWidth="0.95"
            strokeOpacity="0.72"
            fill="none"
          />
          {/* Small inner curl flourishes */}
          <path
            d={`M18 ${y + 11} C13 ${y + 15}, 12 ${y + 18}, 15 ${y + 19} M18 ${y + 11} C23 ${y + 15}, 24 ${y + 18}, 21 ${y + 19}`}
            stroke="#4A3059"
            strokeWidth="0.8"
            strokeOpacity="0.6"
            strokeLinecap="round"
          />
          {/* Top tiny plum heart */}
          <path
            d={`M18 ${y - 11.5} C16.3 ${y - 13.5}, 14.8 ${y - 15.2}, 16.2 ${y - 16.4} C17 ${y - 17}, 17.7 ${y - 16.2}, 18 ${y - 15.5} C18.3 ${y - 16.2}, 19 ${y - 17}, 19.8 ${y - 16.4} C21.2 ${y - 15.2}, 19.7 ${y - 13.5}, 18 ${y - 11.5} Z`}
            fill="#4A3059"
            fillOpacity="0.82"
          />
          {/* Tiny gold center jewel */}
          <circle cx="18" cy={y - 2} r="1.4" fill="#C59843" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Brasão solar encantado com 12 raios flamejantes, coração central marfim e pontinhos dourados.
 */
function EnchantedSunEmblem({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className={className}
    >
      {/* 12 orbiting gold stardust dots */}
      {Array.from({ length: 12 }).map((_, i) => {
        const rad = ((i * 30 + 15) * Math.PI) / 180;
        return (
          <circle
            key={`dot-${i}`}
            cx={110 + 96 * Math.cos(rad)}
            cy={110 + 96 * Math.sin(rad)}
            r={i % 2 === 0 ? 2.2 : 1.5}
            fill="#C99E48"
            fillOpacity="0.85"
          />
        );
      })}

      {/* 12 curved fairytale sun-flame rays */}
      {Array.from({ length: 12 }).map((_, i) => {
        const deg = i * 30;
        const isMajor = i % 2 === 0;
        return (
          <path
            key={`ray-${deg}`}
            d={
              isMajor
                ? 'M 103 46 C 98 28, 108 16, 114 4 C 113 18, 121 30, 117 46 Z'
                : 'M 105 47 C 102 34, 109 24, 113 15 C 113 26, 118 35, 115 47 Z'
            }
            fill="#432B54"
            transform={`rotate(${deg} 110 110)`}
          />
        );
      })}

      {/* Deep plum sun disc + double inner ivory ring */}
      <circle cx="110" cy="110" r="56" fill="#432B54" />
      <circle
        cx="110"
        cy="110"
        r="50"
        stroke="#F6EFE4"
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      <circle
        cx="110"
        cy="110"
        r="45"
        stroke="#E8C67D"
        strokeWidth="0.9"
        strokeOpacity="0.6"
        strokeDasharray="2 4"
      />

      {/* Center ivory heart */}
      <path
        d="M110 132 C93 119, 84 108, 91 96.5 C96 89, 105.5 91.5, 110 99 C114.5 91.5, 124 89, 129 96.5 C136 108, 127 119, 110 132 Z"
        fill="#FAF5EC"
      />
    </svg>
  );
}

function HorizontalDiamondRule() {
  return (
    <div className="flex w-full items-center justify-center gap-2 px-6">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#4A3059]/45 to-[#4A3059]/55" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#C59843]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#4A3059]/45 to-[#4A3059]/55" />
    </div>
  );
}

export function BackCoverArt() {
  const { couple } = albumData;

  return (
    <div
      style={{
        paddingLeft: 'calc(var(--book-w, 438px) * 0.09)',
        paddingRight: 'calc(clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px) + var(--book-w, 438px) * 0.075)',
        paddingTop: 'max(18px, calc(var(--book-h, 540px) * 0.04))',
        paddingBottom: 'max(18px, calc(var(--book-h, 540px) * 0.04))',
      }}
      className="linen-cover relative flex h-full w-full flex-col items-center justify-between text-center text-[#3D264C]"
    >
      {/* Right spine hinge & raised gold ribs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 overflow-hidden rounded-r-sm"
        style={{
          width: 'clamp(22px, calc(var(--book-w, 438px) * 0.068), 32px)',
          background:
            'linear-gradient(270deg, rgba(64,42,28,0.34) 0%, rgba(255,250,240,0.65) 22%, rgba(78,52,36,0.32) 48%, rgba(255,252,245,0.45) 68%, transparent 100%)',
        }}
      >
        {[14, 32, 50, 68, 86].map((pct) => (
          <div
            key={pct}
            style={{ top: `${pct}%` }}
            className="absolute inset-x-0.5 h-[4px] rounded-full bg-gradient-to-b from-[#F2D99B] via-[#B88B3B] to-[#6E4D19] opacity-80"
          />
        ))}
      </div>

      {/* Left & Right ornate vertical heart-filigree columns */}
      <BackCoverVerticalFiligree side="left" />
      <BackCoverVerticalFiligree side="right" />

      {/* Top rule + fairytale header */}
      <div className="relative z-10 flex w-full flex-col items-center gap-3">
        <HorizontalDiamondRule />
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#4A3059]/85 sm:text-[10.5px]">
          E viveram felizes para sempre
        </p>
      </div>

      {/* Center Enchanted Sun Emblem */}
      <div className="relative z-10 flex items-center justify-center">
        <EnchantedSunEmblem className="h-[138px] w-[138px] drop-shadow-[0_4px_10px_rgba(67,43,84,0.18)] sm:h-[154px] sm:w-[154px]" />
      </div>

      {/* Poetic quote with gold drop-cap "A" + Couple Names */}
      <div className="relative z-10 flex w-full flex-col items-center">
        <div className="inline-flex items-start gap-1.5 text-left">
          <span className="font-display text-[38px] font-semibold leading-[0.82] text-[#C59843] sm:text-[42px]">
            A
          </span>
          <p className="font-serif text-[16px] italic leading-[1.25] text-[#4A3059] sm:text-[17.5px]">
            melhor parte da
            <br />
            nossa história
          </p>
        </div>
        <p className="mt-0.5 font-serif text-[16px] italic leading-[1.25] text-[#4A3059] sm:text-[17.5px]">
          ainda nem aconteceu.
        </p>

        <p className="mt-3.5 grid w-full grid-cols-[1fr_auto_1fr] items-baseline font-display text-[20px] font-bold uppercase leading-none tracking-[0.09em] text-[#432B54] sm:text-[23px]">
          <span className="text-right">{couple.giverName}</span>
          <span className="mx-[0.24em] inline-block font-medium text-[#96364E]">&amp;</span>
          <span className="text-left">{couple.receiverName}</span>
        </p>
      </div>

      {/* Bottom Colophon + Mini Sun Emblem + Bottom Rule */}
      <div className="relative z-10 flex w-full flex-col items-center gap-2">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#4A3059]/75">
          Feito com amor
        </p>
        <EnchantedSunEmblem className="h-9 w-9" />
        <HorizontalDiamondRule />
      </div>
    </div>
  );
}
