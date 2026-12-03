import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Clock, Heart, Maximize2, Sparkles, X } from 'lucide-react';
import {
  albumData,
  type PhotoSlotData,
  type StoryChapter,
  type TimelineItem,
} from '../../../data/albumData';
import { PhotoSlot } from '../../PhotoSlot';
import { BookDivider, BookPageFrame } from '../BookOrnaments';

function computeElapsed(startISO: string) {
  const start = new Date(startISO);
  const now = new Date();
  if (Number.isNaN(start.getTime()) || now <= start) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  return { years, months, days, hours, minutes, seconds };
}

function TimelineList({
  items,
  dense = false,
  onJumpToSheet,
}: {
  items: TimelineItem[];
  dense?: boolean;
  onJumpToSheet?: (sheetIndex: number, mobilePage?: number) => void;
}) {
  return (
    <div
      className={`relative ml-2 border-l-2 border-[#9E7732]/40 pl-3.5 pt-0.5 ${
        dense
          ? 'space-y-1 2xl:space-y-1.5'
          : 'space-y-1.5 2xl:space-y-2.5'
      }`}
    >
      {items.map((item) => {
        const isHighlight = Boolean(item.highlight);
        const canJump = Boolean(onJumpToSheet && item.chapterSheetIndex !== undefined);

        return (
          <div
            key={item.id}
            onClick={() => {
              if (canJump && item.chapterSheetIndex !== undefined) {
                onJumpToSheet?.(item.chapterSheetIndex, item.chapterPageNumber);
              }
            }}
            role={canJump ? 'button' : undefined}
            tabIndex={canJump ? 0 : undefined}
            onKeyDown={(e) => {
              if (
                canJump &&
                item.chapterSheetIndex !== undefined &&
                (e.key === 'Enter' || e.key === ' ')
              ) {
                e.preventDefault();
                onJumpToSheet?.(item.chapterSheetIndex, item.chapterPageNumber);
              }
            }}
            className={`relative rounded-lg transition ${
              canJump ? 'cursor-pointer hover:bg-[#9E7732]/10' : ''
            } ${
              isHighlight
                ? dense
                  ? 'border border-[#B88B3B]/65 bg-gradient-to-r from-[#8E2B44]/10 via-[#E8C67D]/18 to-[#FAF4E6]/80 px-2 py-0.5 shadow-xs 2xl:px-2.5 2xl:py-1'
                  : 'border border-[#B88B3B]/65 bg-gradient-to-r from-[#8E2B44]/10 via-[#E8C67D]/18 to-[#FAF4E6]/80 px-2.5 py-1 shadow-xs 2xl:py-1.5'
                : dense
                  ? 'px-1 py-[1px] 2xl:px-1.5 2xl:py-0.5'
                  : 'px-1.5 py-0.5 2xl:py-1'
            }`}
          >
            {/* Timeline dot / heart marker */}
            {isHighlight ? (
              <span className="absolute -left-[22px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-[#FAF4E6] bg-[#8E2B44] text-[#FAF4E6] shadow-xs 2xl:top-1.5">
                <Heart className="h-2 w-2 fill-current" />
              </span>
            ) : (
              <span className="absolute -left-[19px] top-1.5 h-2 w-2 rounded-full border-2 border-[#FAF4E6] bg-[#9E7732] 2xl:top-2" />
            )}

            <div className="flex items-baseline justify-between gap-2">
              <h3
                className={`font-serif font-bold leading-tight ${
                  dense
                    ? 'text-[12px] 2xl:text-[13.5px]'
                    : 'text-[12.5px] 2xl:text-[14.5px]'
                } ${isHighlight ? 'text-[#6D1B31]' : 'text-[#2B2119]'}`}
              >
                {item.title}
              </h3>
              <span
                className={`shrink-0 font-semibold uppercase tracking-wider ${
                  dense
                    ? 'text-[8px] 2xl:text-[9px]'
                    : 'text-[8.5px] 2xl:text-[9.5px]'
                } ${isHighlight ? 'text-[#8E2B44]' : 'text-[#8B6A2B]'}`}
              >
                {item.date}
              </span>
            </div>
            <p
              className={`text-[#5A4738] ${
                dense
                  ? 'text-[9.5px] leading-[1.22] 2xl:text-[11px] 2xl:leading-[1.3]'
                  : 'text-[10px] leading-[1.28] 2xl:text-[11.5px] 2xl:leading-[1.35]'
              }`}
            >
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Página 3 (Esquerda) — Contador ao vivo + Linha do Tempo Parte I (Antes do "Sim": 2023–2024)
 */
export function TimelineBeforeBookPage({
  onJumpToSheet,
}: {
  onJumpToSheet?: (sheetIndex: number, mobilePage?: number) => void;
}) {
  const [elapsed, setElapsed] = useState(() =>
    computeElapsed(albumData.couple.startDateISO)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed(computeElapsed(albumData.couple.startDateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { l: 'Anos', v: elapsed.years },
    { l: 'Meses', v: elapsed.months },
    { l: 'Dias', v: elapsed.days },
    { l: 'Horas', v: elapsed.hours },
    { l: 'Min', v: elapsed.minutes },
    { l: 'Seg', v: elapsed.seconds },
  ];

  const beforeItems = albumData.timeline.filter((item) => item.era === 'before');

  return (
    <BookPageFrame side="left" pageNumber={3} runningHeader="Linha do Tempo · I">
      <div className="space-y-2 2xl:space-y-3">
        <div className="space-y-1.5 2xl:space-y-2">
          <div className="text-center">
            <h2 className="font-serif text-lg font-bold leading-none text-[#2B2119] sm:text-xl 2xl:text-2xl">
              Nossa Linha do Tempo
            </h2>
            <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#7B5D28] 2xl:text-[11px]">
              <Clock className="h-3 w-3" />
              <span>Namorando há…</span>
            </p>
          </div>

          {/* Compact antique live counter */}
          <div className="rounded-xl border border-[#9E7732]/40 bg-[#12172E] px-2 py-1.5 text-center shadow-inner 2xl:py-2.5">
            <div className="grid grid-cols-6 gap-1">
              {units.map((u) => (
                <div key={u.l}>
                  <span className="font-serif text-sm font-bold tabular-nums text-[#E8C67D] sm:text-base 2xl:text-xl">
                    {String(u.v).padStart(2, '0')}
                  </span>
                  <p className="text-[7px] uppercase tracking-wider text-[#B8B0A6] 2xl:text-[8px]">
                    {u.l}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-1 border-t border-white/10 pt-1 text-[9px] italic text-[#E8C67D]/85 2xl:text-[10.5px]">
              …e nos conhecendo desde {albumData.couple.firstMetDateLabel}
            </p>
          </div>
        </div>

        {/* Section subtitle + all 7 pre-dating milestones */}
        <div className="space-y-1.5 2xl:space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#8B6A2B] 2xl:text-[10px]">
              Antes do “Sim” · 2023–2024
            </span>
            <span className="h-px flex-1 bg-[#9E7732]/25" />
          </div>

          <TimelineList items={beforeItems} onJumpToSheet={onJumpToSheet} />
        </div>
      </div>
    </BookPageFrame>
  );
}

/**
 * Página 4 (Direita) — Linha do Tempo Parte II (Nosso Namoro: 07 Dez 2024 – 07 Dez 2026)
 */
export function TimelineDatingBookPage({
  onJumpToSheet,
}: {
  onJumpToSheet?: (sheetIndex: number, mobilePage?: number) => void;
}) {
  const datingItems = albumData.timeline.filter((item) => item.era === 'dating');

  return (
    <BookPageFrame side="right" pageNumber={4} runningHeader="Linha do Tempo · II">
      <div className="space-y-1.5 2xl:space-y-2">
        <div className="text-center">
          <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#8E2B44] 2xl:text-[9.5px]">
            A partir de 07 de Dezembro de 2024
          </p>
          <h2 className="mt-0.5 font-serif text-lg font-bold leading-none text-[#2B2119] sm:text-xl 2xl:text-2xl">
            Nosso Namoro
          </h2>
          <BookDivider className="my-1 2xl:my-1.5" />
        </div>

        <TimelineList items={datingItems} dense onJumpToSheet={onJumpToSheet} />

        <p className="pt-0.5 text-center text-[9.5px] italic text-[#7B5D28] 2xl:pt-1 2xl:text-[10.5px]">
          Toque em qualquer marco para ir direto ao capítulo dele.
        </p>
      </div>
    </BookPageFrame>
  );
}

const CHAPTER_TAPE_COLORS = [
  'bg-[#E8C67D]/60',
  'bg-[#9CB4D8]/60',
  'bg-[#E6A8B8]/60',
];

/**
 * Galeria híbrida estilo Polaroide para os capítulos:
 * - 1 foto: 1 polaroide centralizada com fita washi.
 * - 2 fotos: 2 polaroides lado a lado (igual à página "Mais Lembranças").
 * - 3+ fotos: carrossel de polaroides (2 por vez) com setas e bolinhas.
 * - Clique em qualquer foto preenchida abre o lightbox ampliado com navegação entre as fotos do capítulo.
 */
function ChapterPolaroidGallery({
  photos,
  dateLabel,
}: {
  photos: PhotoSlotData[];
  dateLabel: string;
}) {
  const [startIdx, setStartIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const count = photos.length;
  const isSingle = count === 1;
  const isCarousel = count > 2;
  const maxStart = Math.max(0, count - 2);
  const clampedStart = Math.min(startIdx, maxStart);
  const visiblePhotos = isSingle
    ? [{ item: photos[0], idx: 0 }]
    : photos.slice(clampedStart, clampedStart + 2).map((item, offset) => ({
        item,
        idx: clampedStart + offset,
      }));

  const activeLightboxPhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;
  const filledIndices = photos
    .map((p, i) => (p.src && p.src.trim().length > 0 ? i : -1))
    .filter((i) => i >= 0);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight' && filledIndices.length > 1) {
        e.preventDefault();
        e.stopPropagation();
        const pos = filledIndices.indexOf(lightboxIdx);
        setLightboxIdx(filledIndices[(pos + 1) % filledIndices.length]);
      } else if (e.key === 'ArrowLeft' && filledIndices.length > 1) {
        e.preventDefault();
        e.stopPropagation();
        const pos = filledIndices.indexOf(lightboxIdx);
        setLightboxIdx(
          filledIndices[(pos - 1 + filledIndices.length) % filledIndices.length]
        );
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [filledIndices, lightboxIdx]);

  const lightboxPortal =
    activeLightboxPhoto &&
    activeLightboxPhoto.src &&
    typeof document !== 'undefined'
      ? createPortal(
          <div
            data-modal-open="true"
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-[92vw] flex-col items-center rounded-2xl border border-[#E8C67D]/50 bg-[#11162B]/95 p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Fechar visualização"
                className="absolute -right-3 -top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E8C67D]/60 bg-[#12172E] text-[#FAF5EC] shadow-lg transition hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex items-center justify-center">
                {filledIndices.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const pos = filledIndices.indexOf(lightboxIdx!);
                      setLightboxIdx(
                        filledIndices[
                          (pos - 1 + filledIndices.length) % filledIndices.length
                        ]
                      );
                    }}
                    aria-label="Foto anterior"
                    className="mr-2 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E8C67D]/45 bg-[#12172E]/90 text-[#E8C67D] transition hover:scale-105"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                )}

                <img
                  src={activeLightboxPhoto.fullSrc ?? activeLightboxPhoto.src}
                  alt={activeLightboxPhoto.label}
                  className="max-h-[78vh] max-w-[78vw] rounded-lg object-contain"
                />

                {filledIndices.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const pos = filledIndices.indexOf(lightboxIdx!);
                      setLightboxIdx(
                        filledIndices[(pos + 1) % filledIndices.length]
                      );
                    }}
                    aria-label="Próxima foto"
                    className="ml-2 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E8C67D]/45 bg-[#12172E]/90 text-[#E8C67D] transition hover:scale-105"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="mt-2 flex items-center gap-2 text-center">
                <p className="font-serif text-sm italic text-[#E8C67D]">
                  {activeLightboxPhoto.label}
                </p>
                {filledIndices.length > 1 && (
                  <span className="text-[11px] tabular-nums text-[#B8B0A6]">
                    ({filledIndices.indexOf(lightboxIdx!) + 1}/{filledIndices.length})
                  </span>
                )}
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="relative pt-1">
      <div className="relative flex items-center justify-center">
        <div
          className={
            isSingle
              ? 'mx-auto w-full max-w-[190px] 2xl:max-w-[270px]'
              : 'mx-auto grid w-full max-w-[330px] grid-cols-2 gap-3 2xl:max-w-[445px] 2xl:gap-4'
          }
        >
          {visiblePhotos.map(({ item, idx }, slotIdx) => {
            const hasImage = Boolean(item.src && item.src.trim().length > 0);
            const rotation = isSingle ? -0.8 : slotIdx === 0 ? -1.5 : 1.5;
            const tapeClass = CHAPTER_TAPE_COLORS[idx % CHAPTER_TAPE_COLORS.length];

            return (
              <div
                key={`${item.hint}-${idx}`}
                style={{ transform: `rotate(${rotation}deg)` }}
                className="group relative transition-transform duration-300 hover:z-20 hover:scale-[1.03]"
              >
                {/* Washi tape strip */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-1.5 left-1/2 z-30 h-3 w-10 -translate-x-1/2 -rotate-2 rounded-xs ${tapeClass} shadow-xs backdrop-blur-[1px] 2xl:h-3.5 2xl:w-12`}
                />

                {/* Polaroid card */}
                <div className="flex flex-col rounded-md border border-[#D4C3A3] bg-[#FFFDF8] p-1.5 pb-1.5 shadow-md 2xl:p-2 2xl:pb-2">
                  {hasImage ? (
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`Ampliar foto: ${item.label}`}
                      title="Clique para ampliar"
                      className="relative block w-full cursor-zoom-in overflow-hidden rounded-xs text-left"
                    >
                      <PhotoSlot
                        src={item.src}
                        label={item.label}
                        hint={item.hint}
                        objectPosition={item.objectPosition}
                        aspectClass={isSingle ? 'aspect-[16/10]' : 'aspect-[5/4]'}
                        className="rounded-xs"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1 right-1 inline-flex items-center gap-0.5 rounded-full bg-black/65 px-1.5 py-0.5 text-[8.5px] font-medium text-[#FAF5EC] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Maximize2 className="h-2.5 w-2.5 text-[#E8C67D]" />
                        <span>Ampliar</span>
                      </span>
                    </button>
                  ) : (
                    <PhotoSlot
                      src={item.src}
                      label={item.label}
                      hint={item.hint}
                      aspectClass={isSingle ? 'aspect-[16/10]' : 'aspect-[5/4]'}
                      className="rounded-xs"
                      compact={!isSingle}
                    />
                  )}

                  {/* Polaroid handwritten caption strip */}
                  <div className="flex items-baseline justify-between gap-1.5 px-0.5 pt-1">
                    <p className="truncate pr-1.5 font-hand text-[13px] font-bold leading-tight text-[#2B2119] 2xl:text-[15.5px]">
                      {item.label}
                    </p>
                    <span className="shrink-0 text-[8px] text-[#7B5D28] 2xl:text-[9px]">
                      {dateLabel}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean carousel controls (< ● ○ >) below polaroids — never clipped by page edges */}
      {isCarousel && (
        <div className="mt-2 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setStartIdx((i) => Math.max(0, i - 1))}
            disabled={clampedStart === 0}
            aria-label="Fotos anteriores do capítulo"
            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#9E7732]/45 bg-[#FAF4E6] text-[#5A4738] shadow-xs transition hover:border-[#8B6A2B] hover:bg-[#EFE4CE] hover:text-[#2B2119] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-3 w-3" />
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxStart + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setStartIdx(dotIdx)}
                aria-label={`Ver fotos ${dotIdx + 1} e ${dotIdx + 2}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  dotIdx === clampedStart
                    ? 'w-4 bg-[#8B6A2B]'
                    : 'w-1.5 bg-[#9E7732]/35 hover:bg-[#9E7732]/65'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setStartIdx((i) => Math.min(maxStart, i + 1))}
            disabled={clampedStart >= maxStart}
            aria-label="Próximas fotos do capítulo"
            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#9E7732]/45 bg-[#FAF4E6] text-[#5A4738] shadow-xs transition hover:border-[#8B6A2B] hover:bg-[#EFE4CE] hover:text-[#2B2119] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      )}

      {lightboxPortal}
    </div>
  );
}

export function StoryChapterBookPage({
  chapter,
  side,
  pageNumber,
}: {
  chapter: StoryChapter;
  side: 'left' | 'right';
  pageNumber: number;
}) {
  const firstParagraph = chapter.paragraphs[0] ?? '';
  const firstLetter = firstParagraph.charAt(0);
  const restOfFirst = firstParagraph.slice(1);
  const chapterPhotos =
    chapter.photos && chapter.photos.length > 0 ? chapter.photos : [chapter.photo];

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader={chapter.chapterLabel}>
      <div className="space-y-2.5 2xl:space-y-3.5">
        <div className="text-center">
          <p
            className={`inline-flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.22em] ${
              chapter.highlight ? 'text-[#8E2B44]' : 'text-[#8B6A2B]'
            }`}
          >
            {chapter.highlight && <Sparkles className="h-3 w-3" />}
            <span>
              {chapter.chapterLabel} · {chapter.dateLabel}
            </span>
          </p>
          <h2 className="mt-0.5 font-serif text-[19px] font-bold leading-tight text-[#2B2119] 2xl:text-[24px]">
            {chapter.title}
          </h2>
          <BookDivider className="my-1" />
        </div>

        {/* Polaroid / Hybrid Carousel photo gallery */}
        <ChapterPolaroidGallery
          photos={chapterPhotos}
          dateLabel={chapter.dateLabel}
        />

        {/* Literary paragraphs with drop-cap */}
        <div className="space-y-1.5 font-serif text-[12.5px] leading-[1.42] text-[#2F241B] 2xl:space-y-2.5 2xl:text-[15.5px] 2xl:leading-[1.58]">
          {firstParagraph && (
            <p>
              <span className="float-left mr-1.5 mt-0.5 font-serif text-[32px] font-bold leading-[0.82] text-[#8B6A2B] 2xl:text-[42px]">
                {firstLetter}
              </span>
              {restOfFirst}
            </p>
          )}
          {chapter.paragraphs.slice(1).map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Margin note / stamp */}
        <div
          className={`rounded-lg border border-dashed px-2.5 py-1.5 text-center 2xl:px-3.5 2xl:py-2 ${
            chapter.highlight
              ? 'border-[#8E2B44]/50 bg-[#8E2B44]/8'
              : 'border-[#9E7732]/45 bg-[#EFE4CE]/65'
          }`}
        >
          <span
            className={`text-[8.5px] font-semibold uppercase tracking-[0.22em] 2xl:text-[9.5px] ${
              chapter.highlight ? 'text-[#8E2B44]' : 'text-[#8B6A2B]'
            }`}
          >
            {chapter.noteLabel}
          </span>
          <p className="font-hand text-[15px] leading-tight text-[#3A2C20] 2xl:text-[19px]">
            {chapter.noteText}
          </p>
        </div>
      </div>
    </BookPageFrame>
  );
}
