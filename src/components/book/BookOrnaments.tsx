import type { ReactNode } from 'react';

export function GoldCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`pointer-events-none h-6 w-6 text-[#B68E45]/75 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 38V10C2 5.58 5.58 2 10 2H38"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6 30V12C6 8.69 8.69 6 12 6H30"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.65"
      />
      <circle cx="9" cy="9" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function BookDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 text-[#9E7732]/70 ${className}`}>
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#9E7732]/60" />
      <svg viewBox="0 0 24 12" className="h-3 w-6" fill="none" aria-hidden="true">
        <path
          d="M12 1L14.5 6L12 11L9.5 6L12 1Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.2"
        />
        <circle cx="4" cy="6" r="1.2" fill="currentColor" />
        <circle cx="20" cy="6" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#9E7732]/60" />
    </div>
  );
}

interface BookPageFrameProps {
  side: 'left' | 'right';
  pageNumber?: number;
  runningHeader?: string;
  children: ReactNode;
}

/**
 * Moldura interna padrão de uma página de livro:
 * textura de papel antigo, cantoneiras douradas, sombra da lombada e número da página.
 */
export function BookPageFrame({
  side,
  pageNumber,
  runningHeader,
  children,
}: BookPageFrameProps) {
  return (
    <div className="book-paper relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 sm:px-7 sm:py-4">
      {/* Spine gutter shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 ${
          side === 'left' ? 'spine-shadow-left' : 'spine-shadow-right'
        }`}
      />

      {/* Subtle corner flourishes */}
      <GoldCorner className="absolute left-2.5 top-2.5" />
      <GoldCorner className="absolute right-2.5 top-2.5 rotate-90" />
      <GoldCorner className="absolute bottom-2.5 left-2.5 -rotate-90" />
      <GoldCorner className="absolute bottom-2.5 right-2.5 rotate-180" />

      {/* Running header */}
      <div className="relative z-20 flex items-center justify-between border-b border-[#9E7732]/20 pb-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8B6A2B]/80">
        <span>{side === 'left' ? runningHeader ?? '2 Anos de Nós' : ''}</span>
        <span>{side === 'right' ? runningHeader ?? '2 Anos de Nós' : ''}</span>
      </div>

      {/* Main page content — strictly no internal scrollbar like a real printed page */}
      <div className="relative z-20 my-2 min-h-0 flex-1 overflow-hidden">
        {children}
      </div>

      {/* Page number footer */}
      <div
        className={`relative z-20 flex items-center pt-1 font-serif text-xs italic text-[#7B5D28]/80 ${
          side === 'left' ? 'justify-start' : 'justify-end'
        }`}
      >
        {pageNumber !== undefined && <span>{pageNumber}</span>}
      </div>
    </div>
  );
}
