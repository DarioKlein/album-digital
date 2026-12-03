import type { ReactNode } from 'react';
import { BOOK_TOC, albumData } from '../../../data/albumData';
import { PhotoSlot } from '../../PhotoSlot';
import { BookCoverArt, BackCoverArt } from '../BookCoverArt';

const MONTHS_PT = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

function formatSinceLongDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'desde 07 de dezembro de 2024';
  const day = String(d.getDate()).padStart(2, '0');
  const month = MONTHS_PT[d.getMonth()] ?? 'dezembro';
  const year = d.getFullYear();
  return `desde ${day} de ${month} de ${year}`;
}

export function FrontCoverPage({
  onOpen,
  ribbonOverlay,
  showOpenHint,
}: {
  onOpen: () => void;
  ribbonOverlay?: ReactNode;
  showOpenHint?: boolean;
}) {
  return (
    <BookCoverArt
      onClick={onOpen}
      ribbonOverlay={ribbonOverlay}
      showOpenHint={showOpenHint}
    />
  );
}

export function BackCoverPage() {
  return <BackCoverArt />;
}

/**
 * Fundo de gravura celeste sutil compartilhado entre as duas folhas iniciais (folhas de guarda).
 */
function EndpaperStarsPattern() {
  const stars = [
    { x: 34, y: 42, s: 1 },
    { x: 365, y: 48, s: 0.9 },
    { x: 52, y: 120, s: 0.7 },
    { x: 348, y: 135, s: 0.8 },
    { x: 28, y: 245, s: 0.85 },
    { x: 372, y: 260, s: 1 },
    { x: 46, y: 375, s: 0.75 },
    { x: 356, y: 390, s: 0.85 },
    { x: 32, y: 470, s: 0.9 },
    { x: 368, y: 465, s: 0.75 },
  ];

  const dots = [
    [76, 30], [115, 22], [285, 24], [322, 34],
    [22, 180], [380, 195], [24, 315], [376, 330],
    [68, 495], [140, 508], [260, 506], [334, 492],
  ];

  return (
    <svg
      viewBox="0 0 400 520"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
    >
      {stars.map((st, idx) => (
        <path
          key={idx}
          d={`M${st.x} ${st.y - 5 * st.s} L${st.x + 1.4 * st.s} ${st.y - 1.4 * st.s} L${st.x + 5 * st.s} ${st.y} L${st.x + 1.4 * st.s} ${st.y + 1.4 * st.s} L${st.x} ${st.y + 5 * st.s} L${st.x - 1.4 * st.s} ${st.y + 1.4 * st.s} L${st.x - 5 * st.s} ${st.y} L${st.x - 1.4 * st.s} ${st.y - 1.4 * st.s} Z`}
          fill="#E8C67D"
          fillOpacity="0.6"
        />
      ))}
      {dots.map(([dx, dy], idx) => (
        <circle
          key={`d-${idx}`}
          cx={dx}
          cy={dy}
          r={idx % 2 === 0 ? 1.1 : 0.8}
          fill="#FAF5EC"
          fillOpacity="0.4"
        />
      ))}
    </svg>
  );
}

/**
 * Faixa arqueada estilo gravura clássica: "ESTE LIVRO PERTENCE A"
 */
function ArchedOwnerRibbon() {
  return (
    <svg
      viewBox="0 0 340 64"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className="h-[54px] w-[300px] overflow-visible sm:h-[60px] sm:w-[335px]"
    >
      <defs>
        <path id="exLibrisArc" d="M 48 45 Q 170 8 292 45" />
      </defs>

      {/* Left swallowtail ribbon end */}
      <path
        d="M 52 30 L 8 41 L 20 50 L 11 59 L 56 48 Z"
        fill="#261B36"
        stroke="#E8C67D"
        strokeWidth="1.05"
        strokeOpacity="0.85"
      />
      {/* Left 3D fold triangle */}
      <path d="M 52 46 L 42 52 L 56 48 Z" fill="#171024" />

      {/* Right swallowtail ribbon end */}
      <path
        d="M 288 30 L 332 41 L 320 50 L 329 59 L 284 48 Z"
        fill="#261B36"
        stroke="#E8C67D"
        strokeWidth="1.05"
        strokeOpacity="0.85"
      />
      {/* Right 3D fold triangle */}
      <path d="M 288 46 L 298 52 L 284 48 Z" fill="#171024" />

      {/* Main arched ribbon band */}
      <path
        d="M 44 30 Q 170 -5 296 30 L 292 49 Q 170 15 48 49 Z"
        fill="#3B2B52"
        stroke="#E8C67D"
        strokeWidth="1.2"
      />

      {/* Curved text along the arch */}
      <text
        fill="#FAF5EC"
        fontSize="11.6"
        fontWeight="600"
        letterSpacing="2.9"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        <textPath href="#exLibrisArc" startOffset="50%" textAnchor="middle">
          ESTE LIVRO PERTENCE A
        </textPath>
      </text>
    </svg>
  );
}

/**
 * Divisória de gravura botânica com rosa central e ramos folhados.
 */
function EngravedRoseDivider() {
  return (
    <svg
      viewBox="0 0 240 28"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className="h-5 w-48 text-[#E8C67D]"
    >
      {/* Left curving vine & tiny leaves */}
      <path
        d="M 18 15 C 46 12, 74 17, 102 14"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.75"
      />
      <path
        d="M 42 13 C 38 7, 46 6, 48 13 M 64 15 C 62 21, 70 21, 71 15 M 84 14 C 81 8, 88 8, 90 14"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />

      {/* Right curving vine & tiny leaves */}
      <path
        d="M 222 15 C 194 12, 166 17, 138 14"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.75"
      />
      <path
        d="M 198 13 C 202 7, 194 6, 192 13 M 176 15 C 178 21, 170 21, 169 15 M 156 14 C 159 8, 152 8, 150 14"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />

      {/* Center rose & twin leaves */}
      <path d="M 113 18 C 106 20, 104 25, 111 23 Z" fill="#C46C80" fillOpacity="0.75" />
      <path d="M 127 18 C 134 20, 136 25, 129 23 Z" fill="#C46C80" fillOpacity="0.75" />
      <circle cx="120" cy="14" r="7" fill="#2A1F3D" stroke="currentColor" strokeWidth="1" />
      <path
        d="M120 10 C123 10, 124 14, 121 16 C118 18, 115 15, 117 12 C119 10, 122 12, 120 14"
        stroke="#FAF5EC"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx="10" cy="15" r="1.1" fill="currentColor" fillOpacity="0.65" />
      <circle cx="230" cy="15" r="1.1" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

/**
 * Página 1 — Folha de guarda ilustrada (Ex Libris):
 * gravura celeste com espaço para foto dela, faixa arqueada "ESTE LIVRO PERTENCE A",
 * nome em destaque e dedicatória.
 */
export function DedicationBookPage() {
  const { couple, dedicationPhoto } = albumData;
  const sinceText = formatSinceLongDate(couple.startDateISO);

  return (
    <div className="endpaper-plum relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-4 text-center sm:px-6 sm:py-5">
      {/* Spine shadow on right edge of left page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-black/30 via-black/10 to-transparent"
      />

      {/* Fine inner frame border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#E8C67D]/25"
      />

      <EndpaperStarsPattern />

      {/* Top Illustrated Celestial Engraving + Her Portrait Medallion */}
      <div className="relative z-20 flex flex-col items-center pt-0.5">
        <div className="relative flex h-[142px] w-[250px] items-center justify-center sm:h-[154px]">
          {/* Engraved sunbeams, crescent, stars & romantic cloud swirls */}
          <svg
            viewBox="0 0 260 156"
            fill="none"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Radiating delicate engraving rays */}
            {Array.from({ length: 17 }).map((_, i) => {
              const deg = -160 + i * 20;
              const rad = (deg * Math.PI) / 180;
              const r1 = 56;
              const r2 = i % 2 === 0 ? 78 : 70;
              return (
                <line
                  key={i}
                  x1={130 + r1 * Math.cos(rad)}
                  y1={74 + r1 * Math.sin(rad)}
                  x2={130 + r2 * Math.cos(rad)}
                  y2={74 + r2 * Math.sin(rad)}
                  stroke="#E8C67D"
                  strokeOpacity={i % 2 === 0 ? 0.52 : 0.3}
                  strokeWidth="0.85"
                  strokeLinecap="round"
                />
              );
            })}

            {/* Outer delicate celestial orbit */}
            <circle
              cx="130"
              cy="74"
              r="60"
              stroke="#E8C67D"
              strokeOpacity="0.35"
              strokeWidth="0.9"
              strokeDasharray="2 4"
            />

            {/* Left & Right engraved cloud scrolls */}
            <path
              d="M 28 122 C 36 112, 54 112, 62 120 C 70 112, 86 115, 90 124"
              stroke="#FAF5EC"
              strokeOpacity="0.45"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
            <path
              d="M 170 124 C 174 115, 190 112, 198 120 C 206 112, 224 112, 232 122"
              stroke="#FAF5EC"
              strokeOpacity="0.45"
              strokeWidth="1.05"
              strokeLinecap="round"
            />

            {/* Tiny crescent moon & sparkles flanking the portrait */}
            <path
              d="M 42 52 A 9 9 0 1 0 51 63 A 7 7 0 1 1 42 52 Z"
              fill="#E8C67D"
              fillOpacity="0.7"
            />
            <path
              d="M 216 48 L 218 53 L 223 55 L 218 57 L 216 62 L 214 57 L 209 55 L 214 53 Z"
              fill="#E8C67D"
              fillOpacity="0.75"
            />
            <circle cx="62" cy="30" r="1.4" fill="#FAF5EC" fillOpacity="0.6" />
            <circle cx="198" cy="28" r="1.4" fill="#FAF5EC" fillOpacity="0.6" />
          </svg>

          {/* Her Portrait Frame */}
          <div className="relative h-[112px] w-[112px] overflow-hidden rounded-full border-2 border-[#E8C67D] bg-[#191329] p-1 shadow-[0_10px_28px_rgba(0,0,0,0.45),0_0_24px_rgba(232,198,125,0.18)] sm:h-[120px] sm:w-[120px]">
            <PhotoSlot
              src={dedicationPhoto.src}
              label={dedicationPhoto.label}
              hint={dedicationPhoto.hint}
              aspectClass="h-full w-full"
              className="rounded-full"
              compact
            />
          </div>
        </div>
      </div>

      {/* Middle Ex Libris Emblem */}
      <div className="relative z-20 flex flex-col items-center">
        <ArchedOwnerRibbon />

        <h2 className="-mt-1 font-display text-3xl font-bold uppercase tracking-[0.14em] text-[#FAF5EC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:text-[35px]">
          {couple.receiverName}
        </h2>

        <div className="my-1">
          <EngravedRoseDivider />
        </div>

        <p className="font-serif text-[18px] italic leading-snug text-[#E8C67D] sm:text-[19px]">
          um presente de {couple.giverName}
        </p>
        <p className="font-serif text-[15px] italic leading-snug text-[#FAF5EC]/85 sm:text-[16px]">
          {sinceText}
        </p>

        <p className="mt-2.5 max-w-[325px] font-serif text-[14.5px] italic leading-snug text-[#FAF5EC]/90 sm:text-[15.5px]">
          “{couple.dedication}”
        </p>
      </div>

      {/* Bottom Colophon & Page Number */}
      <div className="relative z-20 flex items-center justify-between pt-1">
        <span className="font-serif text-xs italic text-[#E8C67D]/80">1</span>
        <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#E8C67D]/75">
          Exemplar Único · Nº 1
        </span>
        <span className="w-3" />
      </div>
    </div>
  );
}

/**
 * Arco botânico perfeitamente concêntrico ao cartão do Sumário:
 * usa a mesma geometria de raio (`rounded-t-[100px]` a 12px de distância do cartão `rounded-t-[88px]`),
 * garantindo curvatura 100% paralela em toda a volta.
 */
function BotanicalArchFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-[14px] bottom-[14px] top-[14px] z-10 rounded-t-[100px] rounded-b-xl border-x border-t border-[#E8C67D]/60"
    >
      {/* Top center heart jewel sitting cleanly on the arch apex */}
      <svg
        viewBox="0 0 24 20"
        fill="none"
        shapeRendering="geometricPrecision"
        className="absolute left-1/2 top-0 h-4 w-5 -translate-x-1/2 -translate-y-1/2"
      >
        <path
          d="M12 16.5 C6.5 11.5, 3 7.5, 6.8 4.2 C9.2 2.2, 11.4 4.5, 12 6.5 C12.6 4.5, 14.8 2.2, 17.2 4.2 C21 7.5, 17.5 11.5, 12 16.5 Z"
          fill="#E8C67D"
        />
      </svg>

      {/* Left vertical vine buds & tiny leaves */}
      <svg
        viewBox="0 0 24 380"
        fill="none"
        shapeRendering="geometricPrecision"
        className="absolute -left-[12px] bottom-2 top-[102px] h-[calc(100%-110px)] w-6"
      >
        {[24, 86, 148, 210, 272, 334].map((y, idx) => (
          <g key={y}>
            <circle
              cx="12"
              cy={y}
              r={idx % 2 === 0 ? 3.2 : 2.2}
              fill="#2B203D"
              stroke="#E8C67D"
              strokeWidth="0.95"
              strokeOpacity="0.88"
            />
            <path
              d={`M 12 ${y - 11} C 5 ${y - 16}, 6 ${y - 23}, 12 ${y - 20}`}
              stroke="#FAF5EC"
              strokeOpacity="0.52"
              strokeWidth="0.85"
              strokeLinecap="round"
            />
            <path
              d={`M 12 ${y + 11} C 18 ${y + 15}, 18 ${y + 21}, 12 ${y + 19}`}
              stroke="#FAF5EC"
              strokeOpacity="0.4"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>

      {/* Right vertical vine buds & tiny leaves */}
      <svg
        viewBox="0 0 24 380"
        fill="none"
        shapeRendering="geometricPrecision"
        className="absolute -right-[12px] bottom-2 top-[102px] h-[calc(100%-110px)] w-6"
      >
        {[24, 86, 148, 210, 272, 334].map((y, idx) => (
          <g key={y}>
            <circle
              cx="12"
              cy={y}
              r={idx % 2 === 0 ? 3.2 : 2.2}
              fill="#2B203D"
              stroke="#E8C67D"
              strokeWidth="0.95"
              strokeOpacity="0.88"
            />
            <path
              d={`M 12 ${y - 11} C 19 ${y - 16}, 18 ${y - 23}, 12 ${y - 20}`}
              stroke="#FAF5EC"
              strokeOpacity="0.52"
              strokeWidth="0.85"
              strokeLinecap="round"
            />
            <path
              d={`M 12 ${y + 11} C 6 ${y + 15}, 6 ${y + 21}, 12 ${y + 19}`}
              stroke="#FAF5EC"
              strokeOpacity="0.4"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Flecha dourada gravada atravessando um pequeno coração (divisória do Sumário).
 */
function GoldenArrowDivider() {
  return (
    <svg
      viewBox="0 0 210 22"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className="mx-auto h-4 w-44"
    >
      <defs>
        <linearGradient id="tocArrowGold" gradientUnits="userSpaceOnUse" x1="12" y1="11" x2="194" y2="11">
          <stop offset="0%" stopColor="#9E7328" />
          <stop offset="50%" stopColor="#DEB45C" />
          <stop offset="100%" stopColor="#8F631E" />
        </linearGradient>
      </defs>
      {/* Arrow feather fletching on left */}
      <path
        d="M 24 11 L 12 6 L 18 11 L 12 16 Z M 32 11 L 23 7 M 32 11 L 23 15"
        stroke="url(#tocArrowGold)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrow shaft (uses userSpaceOnUse gradient so horizontal line always renders) */}
      <line
        x1="20"
        y1="11"
        x2="178"
        y2="11"
        stroke="url(#tocArrowGold)"
        strokeWidth="1.5"
      />
      {/* Center pierced burgundy heart */}
      <path
        d="M105 16.5 C99 12, 96 8.5, 99 6 C101 4.5, 103.5 6, 105 8 C106.5 6, 109 4.5, 111 6 C114 8.5, 111 12, 105 16.5 Z"
        fill="#8E2B44"
        stroke="#5E1629"
        strokeWidth="0.7"
      />
      {/* Arrowhead on right */}
      <path d="M 176 6.5 L 194 11 L 176 15.5 L 180 11 Z" fill="url(#tocArrowGold)" />
    </svg>
  );
}

/**
 * Pequeno ornamento floral no rodapé interno do Sumário.
 */
function TocBottomFlourish() {
  return (
    <svg
      viewBox="0 0 140 16"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className="mx-auto mt-1 h-3.5 w-32"
    >
      <path
        d="M 16 8 C 34 5, 48 11, 62 8 M 124 8 C 106 5, 92 11, 78 8"
        stroke="#9E7732"
        strokeWidth="0.95"
        strokeOpacity="0.7"
      />
      <circle cx="34" cy="7.5" r="1.6" fill="#43325C" />
      <circle cx="50" cy="8.8" r="1.4" fill="#9E7732" />
      <circle cx="90" cy="8.8" r="1.4" fill="#9E7732" />
      <circle cx="106" cy="7.5" r="1.6" fill="#43325C" />
      <path
        d="M70 12.2 C66.8 9.6, 65.2 7.2, 67 5.5 C68.2 4.4, 69.5 5.4, 70 6.6 C70.5 5.4, 71.8 4.4, 73 5.5 C74.8 7.2, 73.2 9.6, 70 12.2 Z"
        fill="#8E2B44"
      />
    </svg>
  );
}

/**
 * Página 2 — Sumário preenchendo toda a altura da página, cercado apenas pela borda botânica personalizada.
 */
export function TocBookPage({
  onJumpToSheet,
}: {
  onJumpToSheet: (sheetIndex: number, mobilePage?: number) => void;
}) {
  const { couple } = albumData;

  return (
    <div className="endpaper-plum relative flex h-full w-full flex-col overflow-hidden p-[26px]">
      {/* Spine shadow on left edge of right page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-black/30 via-black/10 to-transparent"
      />

      <EndpaperStarsPattern />
      <BotanicalArchFrame />

      {/* Full-height Arched Antique Parchment Card (exact 12px concentric inset: 100px - 12px = 88px) */}
      <div className="book-paper relative z-20 mx-auto flex min-h-0 w-full flex-1 flex-col justify-between rounded-t-[88px] rounded-b-lg border border-[#C59B48]/85 px-5 pb-3.5 pt-5 shadow-[0_14px_34px_rgba(0,0,0,0.42)] sm:px-6 sm:pb-4 sm:pt-6">
        {/* Inner fine double border (exact 6px concentric inset: 88px - 6px = 82px) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6px] rounded-t-[82px] rounded-b-md border border-[#9E7732]/45"
        />

        <div className="relative z-10 text-center">
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#7A5724]">
            O Livro de {couple.giverName} &amp; {couple.receiverName}
          </p>
          <h2 className="mt-0.5 font-serif text-2xl font-bold leading-none text-[#2B2119] sm:text-[30px]">
            Sumário
          </h2>
          <div className="mt-1.5">
            <GoldenArrowDivider />
          </div>
        </div>

        <nav className="relative z-10 my-2 flex min-h-0 flex-1 flex-col justify-evenly overflow-hidden">
          {BOOK_TOC.map((entry) => (
            <button
              key={entry.roman}
              type="button"
              onClick={() => onJumpToSheet(entry.sheetIndex, entry.mobilePage)}
              className="group flex w-full items-baseline gap-1.5 rounded px-1.5 py-[2px] text-left transition hover:bg-[#9E7732]/12"
            >
              <span className="w-6 shrink-0 font-serif text-[11.5px] font-bold text-[#8B6A2B]">
                {entry.roman}.
              </span>
              <span className="font-serif text-[14px] font-semibold text-[#2B2119] group-hover:text-[#7A561A] sm:text-[15px]">
                {entry.title}
              </span>
              <span className="mx-1 flex-1 border-b border-dotted border-[#9E7732]/45" />
              <span className="shrink-0 font-serif text-[12px] italic text-[#7B5D28]">
                {entry.pagesLabel}
              </span>
            </button>
          ))}
        </nav>

        <div className="relative z-10 pt-1 text-center">
          <p className="font-serif text-[12px] italic text-[#6D563B]">
            Toque em um capítulo para folhear até lá
          </p>
          <TocBottomFlourish />
        </div>
      </div>

      {/* Subtle page number in bottom-right margin */}
      <span className="pointer-events-none absolute bottom-1.5 right-3 z-20 font-serif text-xs italic text-[#E8C67D]/80">
        2
      </span>
    </div>
  );
}
