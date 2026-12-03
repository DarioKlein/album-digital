import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface BookSheet {
  id: string;
  front: ReactNode;
  back: ReactNode;
}

export type BookPhase = 'intro' | 'untying' | 'rising' | 'open';

export interface BookDimensions {
  pageWidth: number;
  height: number;
}

interface Book3DProps {
  sheets: BookSheet[];
  currentSheet: number;
  mobilePage: number;
  phase: BookPhase;
  introDims: BookDimensions;
  openDims: BookDimensions;
  onChangeSheet: (sheet: number) => void;
  onChangeMobilePage: (page: number) => void;
}

/**
 * Motor de livro físico 3D unificado:
 * - Mantém o MESMO livro montado continuamente desde a mesa de mármore (`intro`),
 *   passando pela retirada da fita (`untying`), crescimento em 3D (`rising`) até
 *   a abertura real da capa dura (`rotateY(0 -> -180deg)`) e folheio das páginas (`open`).
 */
export function Book3D({
  sheets,
  currentSheet,
  mobilePage,
  phase,
  introDims,
  openDims,
  onChangeSheet,
  onChangeMobilePage,
}: Book3DProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [turningIndex, setTurningIndex] = useState<number | null>(null);
  const prevSheetRef = useRef(currentSheet);
  const prevMobilePageRef = useRef(mobilePage);
  const mobileDirectionRef = useRef(1);
  const touchStartRef = useRef<{ x: number; y: number; ignored: boolean } | null>(null);

  if (mobilePage !== prevMobilePageRef.current) {
    mobileDirectionRef.current = mobilePage > prevMobilePageRef.current ? 1 : -1;
    prevMobilePageRef.current = mobilePage;
  }

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 860);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Automatically track any programmatic or user-triggered sheet flip for z-index & lighting sheen
  useEffect(() => {
    const prev = prevSheetRef.current;
    if (prev !== currentSheet) {
      const movingIdx = currentSheet > prev ? prev : currentSheet;
      setTurningIndex(movingIdx);
      prevSheetRef.current = currentSheet;
      const flipMs = movingIdx === 0 ? 1220 : 950;
      const timer = window.setTimeout(() => {
        setTurningIndex((curr) => (curr === movingIdx ? null : curr));
      }, flipMs);
      return () => window.clearTimeout(timer);
    }
  }, [currentSheet]);

  const handleTurnTo = (next: number) => {
    const clamped = Math.max(0, Math.min(sheets.length, next));
    if (clamped === currentSheet) return;
    onChangeSheet(clamped);
  };

  // Mobile single-page book fallback (acessa todas as 32 faces: Capa, p. 1..30 e Contracapa)
  if (isMobile) {
    const pages: ReactNode[] = [];
    sheets.forEach((s) => {
      pages.push(s.front);
      pages.push(s.back);
    });
    const lastMobileIdx = pages.length - 1;
    const mobilePageIdx = Math.max(0, Math.min(lastMobileIdx, mobilePage));
    const isFrontCover = mobilePageIdx === 0;
    const isBackCover = mobilePageIdx === lastMobileIdx;
    const dir = mobileDirectionRef.current;

    const handleMobileTurn = (nextPage: number) => {
      const clamped = Math.max(0, Math.min(lastMobileIdx, nextPage));
      if (clamped === mobilePageIdx) return;
      onChangeMobilePage(clamped);
    };

    return (
      <div
        style={
          {
            '--book-h': '520px',
            '--book-w': 'min(390px, calc(100vw - 32px))',
          } as CSSProperties
        }
        onTouchStart={(e) => {
          if (phase !== 'open' || e.touches.length !== 1) return;
          const target = e.target as HTMLElement | null;
          const ignored = Boolean(target?.closest('canvas, button, a, input'));
          touchStartRef.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
            ignored,
          };
        }}
        onTouchEnd={(e) => {
          const start = touchStartRef.current;
          touchStartRef.current = null;
          if (!start || start.ignored || phase !== 'open' || e.changedTouches.length !== 1) return;
          const dx = e.changedTouches[0].clientX - start.x;
          const dy = e.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0 && mobilePageIdx < lastMobileIdx) {
              handleMobileTurn(mobilePageIdx + 1);
            } else if (dx > 0 && mobilePageIdx > 0) {
              handleMobileTurn(mobilePageIdx - 1);
            }
          }
        }}
        className="book-perspective relative mx-auto w-full max-w-[390px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={mobilePageIdx}
            initial={{ opacity: 0, rotateY: dir > 0 ? 18 : -18, scale: 0.97 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: dir > 0 ? -18 : 18, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className={`relative h-[520px] w-full rounded-2xl border border-[#E8C67D]/35 shadow-[0_25px_60px_rgba(0,0,0,0.85)] ${
              isFrontCover ? 'overflow-visible' : 'overflow-hidden'
            }`}
          >
            {pages[mobilePageIdx]}

            {/* Corner peel triggers on mobile inner pages */}
            {phase === 'open' && !isFrontCover && !isBackCover && (
              <>
                <button
                  type="button"
                  onClick={() => handleMobileTurn(mobilePageIdx - 1)}
                  aria-label="Voltar para página anterior"
                  title="Voltar página"
                  className="group absolute bottom-0 left-0 z-30 h-11 w-11 cursor-pointer overflow-hidden"
                >
                  <span className="absolute bottom-0 left-0 h-0 w-0 border-b-[22px] border-r-[22px] border-b-[#DFD0B2]/90 border-r-transparent shadow-sm transition-all duration-300 group-hover:border-b-[30px] group-hover:border-r-[30px]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileTurn(mobilePageIdx + 1)}
                  aria-label="Virar para próxima página"
                  title="Virar página"
                  className="group absolute bottom-0 right-0 z-30 h-11 w-11 cursor-pointer overflow-hidden"
                >
                  <span className="absolute bottom-0 right-0 h-0 w-0 border-b-[22px] border-l-[22px] border-b-[#DFD0B2]/90 border-l-transparent shadow-sm transition-all duration-300 group-hover:border-b-[30px] group-hover:border-l-[30px]" />
                </button>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // Desktop: Pure 2D native rendering while resting on ballroom table (intro / untying)
  // Zero perspective, zero preserve-3d, zero fractional scale => razor-sharp DOM text & SVG
  if (phase === 'intro' || phase === 'untying') {
    return (
      <div
        style={
          {
            '--book-h': `${introDims.height}px`,
            '--book-w': `${introDims.pageWidth}px`,
          } as CSSProperties
        }
        className="relative flex items-center justify-center py-2"
      >
        {/* Warm spotlight beneath the book */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,198,125,0.22)_0%,rgba(25,20,38,0.18)_48%,transparent_75%)] opacity-60 blur-2xl"
        />

        <div
          style={{
            width: introDims.pageWidth,
            height: introDims.height,
          }}
          className="relative"
        >
          {/* Right-side gilded stacked paper edge */}
          <div
            aria-hidden="true"
            style={{
              width: '15px',
              right: '-14px',
              backgroundImage:
                'repeating-linear-gradient(90deg, #D2BE99 0px, #F6EDD9 2px, #DECAA4 3px, #C7B087 4px)',
            }}
            className="pointer-events-none absolute inset-y-2 z-0 rounded-r-sm border-y border-r border-[#B69351] shadow-[10px_14px_30px_rgba(0,0,0,0.65)]"
          />

          <div className="relative z-10 h-full w-full overflow-visible rounded-r-2xl rounded-l-sm border border-[#B8924A]/70 shadow-[0_22px_50px_rgba(0,0,0,0.6)]">
            {sheets[0]?.front}
          </div>
        </div>
      </div>
    );
  }

  const totalSheets = sheets.length;
  const isFrontClosed = currentSheet === 0;
  const isBackClosed = currentSheet === totalSheets;

  // Center the book visually in exact integer pixels whether closed on front, open spread, or closed on back
  const translateX = isFrontClosed
    ? -(openDims.pageWidth / 2)
    : isBackClosed
      ? openDims.pageWidth / 2
      : 0;

  // 3D showcase tilt only while rising; perfectly flat (0 deg) while reading so text stays razor-sharp
  const targetRotateY = phase === 'rising' ? -12 : 0;
  const targetRotateX = phase === 'rising' ? 4 : 0;

  // Thickness of left & right paper stacks
  const leftThickness = Math.min(18, currentSheet * 2);
  const rightThickness = Math.min(18, (totalSheets - currentSheet) * 2);
  const isOpeningCover =
    currentSheet === 1 && (turningIndex === 0 || prevSheetRef.current === 0);
  const isReopeningBackCover =
    currentSheet === totalSheets - 1 &&
    (turningIndex === totalSheets - 1 || prevSheetRef.current === totalSheets);

  return (
    <div
      style={
        {
          '--book-h': `${openDims.height}px`,
          '--book-w': `${openDims.pageWidth}px`,
        } as CSSProperties
      }
      className="book-perspective relative flex items-center justify-center py-2"
    >
      {/* Warm spotlight beneath the book in reading stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,198,125,0.16)_0%,rgba(25,20,38,0.18)_48%,transparent_75%)] opacity-100 blur-2xl transition-opacity duration-700"
      />

      {/* Book wrapper (2x single page width = full open spread width) */}
      <motion.div
        animate={{
          x: translateX,
          rotateY: targetRotateY,
          rotateX: targetRotateX,
        }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: openDims.pageWidth * 2,
          height: openDims.height,
        }}
        className="preserve-3d relative"
      >
        {/* Closed Front Cover 3D stacked gilded paper edge on the right */}
        {isFrontClosed && (
          <div
            aria-hidden="true"
            style={{
              width: '15px',
              right: '-14px',
              backgroundImage:
                'repeating-linear-gradient(90deg, #D2BE99 0px, #F6EDD9 2px, #DECAA4 3px, #C7B087 4px)',
            }}
            className="pointer-events-none absolute inset-y-2 z-0 rounded-r-sm border-y border-r border-[#B69351] shadow-[10px_14px_30px_rgba(0,0,0,0.65)]"
          />
        )}

        {/* Open-book stacked paper edges, spine crease & gold ribbon bookmark */}
        {!isFrontClosed && !isBackClosed && (
          <>
            {leftThickness > 0 && !isOpeningCover && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{ width: `${leftThickness}px`, left: `${-leftThickness}px` }}
                className="pointer-events-none absolute inset-y-2 rounded-l-sm border-y border-l border-[#B89F72]/60 bg-gradient-to-r from-[#CFC1A5] via-[#E8DEC8] to-[#D8CBB0] shadow-md"
              />
            )}
            {rightThickness > 0 && !isReopeningBackCover && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{ width: `${rightThickness}px`, right: `${-rightThickness}px` }}
                className="pointer-events-none absolute inset-y-2 rounded-r-sm border-y border-r border-[#B89F72]/60 bg-gradient-to-l from-[#CFC1A5] via-[#E8DEC8] to-[#D8CBB0] shadow-md"
              />
            )}

            {/* Central spine crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 z-40 w-4 -translate-x-1/2 bg-gradient-to-r from-black/25 via-black/45 to-black/25 opacity-35"
            />

            {/* Gold ribbon bookmark peeking from bottom of spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 z-0 h-10 w-4 -translate-x-1/2 bg-gradient-to-b from-[#C9A04F] to-[#9E7732] shadow-md"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
            />
          </>
        )}

        {/* Render each physical 3D sheet */}
        {sheets.map((sheet, index) => {
          const isFlipped = index < currentSheet;
          const isCover = index === 0;
          const isBackCoverSheet = index === totalSheets - 1;
          const isTurning = turningIndex === index;
          const isVisibleFront = index === currentSheet || isTurning;
          const isVisibleBack = index === currentSheet - 1 || isTurning;

          let zIndex = 0;
          if (isTurning) {
            zIndex = totalSheets + 20;
          } else if (isFlipped) {
            zIndex = index + 1;
          } else {
            zIndex = totalSheets - index;
          }

          return (
            <motion.div
              key={sheet.id}
              initial={false}
              animate={{ rotateY: isFlipped ? -180 : 0 }}
              transition={{
                duration: isCover ? 1.25 : 0.9,
                ease: [0.32, 0.72, 0.2, 1],
              }}
              style={{
                zIndex,
                transformOrigin: 'left center',
              }}
              className="preserve-3d absolute right-0 top-0 h-full w-1/2"
            >
              {/* FRONT FACE (right-hand page before flip) */}
              <div
                className={`backface-hidden absolute inset-0 ${
                  isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
                } ${
                  isVisibleFront
                    ? 'shadow-[0_18px_38px_rgba(0,0,0,0.42)]'
                    : 'shadow-none'
                } ${
                  isCover
                    ? 'overflow-visible rounded-r-2xl rounded-l-sm border border-[#B8924A]/65'
                    : 'overflow-hidden rounded-r-xl border border-[#C7B38B]/60'
                }`}
              >
                {sheet.front}

                {/* Dynamic turning highlight/shadow sheen */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-500 ${
                    isTurning ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'linear-gradient(105deg, rgba(255,255,255,0.26) 0%, rgba(255,244,214,0.08) 40%, rgba(0,0,0,0.22) 100%)',
                  }}
                />

                {/* Corner peel trigger for next page on inner spreads */}
                {!isCover && !isFlipped && currentSheet < totalSheets && (
                  <button
                    type="button"
                    onClick={() => handleTurnTo(currentSheet + 1)}
                    aria-label="Virar para próxima página"
                    title="Virar página"
                    className="group absolute bottom-0 right-0 z-30 h-11 w-11 cursor-pointer overflow-hidden"
                  >
                    <span className="absolute bottom-0 right-0 h-0 w-0 border-b-[26px] border-l-[26px] border-b-[#DFD0B2] border-l-transparent shadow-sm transition-all duration-300 group-hover:border-b-[38px] group-hover:border-l-[38px]" />
                  </button>
                )}
              </div>

              {/* BACK FACE (left-hand page after flip) */}
              <div
                className={`backface-hidden rotate-y-180 absolute inset-0 overflow-hidden ${
                  isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
                } ${
                  isVisibleBack
                    ? 'shadow-[0_18px_38px_rgba(0,0,0,0.42)]'
                    : 'shadow-none'
                } ${
                  isBackCoverSheet
                    ? 'rounded-l-2xl rounded-r-sm border border-[#B8924A]/65'
                    : 'rounded-l-xl border border-[#C7B38B]/60'
                }`}
              >
                {sheet.back}

                {/* Dynamic turning sheen on back face */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-500 ${
                    isTurning ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'linear-gradient(255deg, rgba(255,255,255,0.2) 0%, rgba(255,244,214,0.05) 45%, rgba(0,0,0,0.18) 100%)',
                  }}
                />

                {/* Corner peel trigger for previous page on inner spreads */}
                {!isBackCoverSheet && isFlipped && currentSheet > 0 && (
                  <button
                    type="button"
                    onClick={() => handleTurnTo(currentSheet - 1)}
                    aria-label="Voltar para página anterior"
                    title="Voltar página"
                    className="group absolute bottom-0 left-0 z-30 h-11 w-11 cursor-pointer overflow-hidden"
                  >
                    <span className="absolute bottom-0 left-0 h-0 w-0 border-b-[26px] border-r-[26px] border-b-[#DFD0B2] border-r-transparent shadow-sm transition-all duration-300 group-hover:border-b-[38px] group-hover:border-r-[38px]" />
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
