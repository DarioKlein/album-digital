import { useEffect, useState } from 'react';
import { Clock, Heart, Sparkles } from 'lucide-react';
import { albumData, type StoryChapter, type TimelineItem } from '../../../data/albumData';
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
  onJumpToSheet,
}: {
  items: TimelineItem[];
  onJumpToSheet?: (sheetIndex: number) => void;
}) {
  return (
    <div className="relative ml-2 space-y-1.5 border-l-2 border-[#9E7732]/40 pl-3.5 pt-0.5">
      {items.map((item) => {
        const isHighlight = Boolean(item.highlight);
        const canJump = Boolean(onJumpToSheet && item.chapterSheetIndex !== undefined);

        return (
          <div
            key={item.id}
            onClick={() => {
              if (canJump && item.chapterSheetIndex !== undefined) {
                onJumpToSheet?.(item.chapterSheetIndex);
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
                onJumpToSheet?.(item.chapterSheetIndex);
              }
            }}
            className={`relative rounded-lg transition ${
              canJump ? 'cursor-pointer hover:bg-[#9E7732]/10' : ''
            } ${
              isHighlight
                ? 'border border-[#B88B3B]/65 bg-gradient-to-r from-[#8E2B44]/10 via-[#E8C67D]/18 to-[#FAF4E6]/80 px-2 py-1 shadow-xs'
                : 'px-1 py-0.5'
            }`}
          >
            {/* Timeline dot / heart marker */}
            {isHighlight ? (
              <span className="absolute -left-[22px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#FAF4E6] bg-[#8E2B44] text-[#FAF4E6] shadow-xs">
                <Heart className="h-2 w-2 fill-current" />
              </span>
            ) : (
              <span className="absolute -left-[19px] top-1.5 h-2 w-2 rounded-full border-2 border-[#FAF4E6] bg-[#9E7732]" />
            )}

            <div className="flex items-baseline justify-between gap-2">
              <h3
                className={`font-serif text-[13px] font-bold leading-tight ${
                  isHighlight ? 'text-[#6D1B31]' : 'text-[#2B2119]'
                }`}
              >
                {item.title}
              </h3>
              <span
                className={`shrink-0 text-[9px] font-semibold uppercase tracking-wider ${
                  isHighlight ? 'text-[#8E2B44]' : 'text-[#8B6A2B]'
                }`}
              >
                {item.date}
              </span>
            </div>
            <p className="text-[10px] leading-tight text-[#5A4738]">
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
  onJumpToSheet?: (sheetIndex: number) => void;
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
      <div className="space-y-2.5">
        <div className="text-center">
          <h2 className="font-serif text-xl font-bold leading-none text-[#2B2119] sm:text-2xl">
            Nossa Linha do Tempo
          </h2>
          <p className="mt-0.5 inline-flex items-center gap-1 text-[10.5px] text-[#7B5D28]">
            <Clock className="h-3 w-3" />
            <span>Namorando há…</span>
          </p>
        </div>

        {/* Compact antique live counter */}
        <div className="rounded-xl border border-[#9E7732]/40 bg-[#12172E] px-2 py-2 text-center shadow-inner">
          <div className="grid grid-cols-6 gap-1">
            {units.map((u) => (
              <div key={u.l}>
                <span className="font-serif text-base font-bold tabular-nums text-[#E8C67D] sm:text-lg">
                  {String(u.v).padStart(2, '0')}
                </span>
                <p className="text-[7.5px] uppercase tracking-wider text-[#B8B0A6]">
                  {u.l}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-1 border-t border-white/10 pt-1 text-[9.5px] italic text-[#E8C67D]/85">
            …e nos conhecendo desde {albumData.couple.firstMetDateLabel}
          </p>
        </div>

        {/* Section subtitle */}
        <div className="flex items-center gap-2 pt-0.5">
          <span className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#8B6A2B]">
            Antes do “Sim” · 2023–2024
          </span>
          <span className="h-px flex-1 bg-[#9E7732]/25" />
        </div>

        <TimelineList items={beforeItems} onJumpToSheet={onJumpToSheet} />
      </div>
    </BookPageFrame>
  );
}

/**
 * Página 4 (Direita) — Linha do Tempo Parte II (Nosso Namoro: 07 Dez 2024 em diante)
 */
export function TimelineDatingBookPage({
  onJumpToSheet,
}: {
  onJumpToSheet?: (sheetIndex: number) => void;
}) {
  const datingItems = albumData.timeline.filter((item) => item.era === 'dating');

  return (
    <BookPageFrame side="right" pageNumber={4} runningHeader="Linha do Tempo · II">
      <div className="space-y-2.5">
        <div className="text-center">
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#8E2B44]">
            A partir de 07 de Dezembro de 2024
          </p>
          <h2 className="mt-0.5 font-serif text-xl font-bold leading-none text-[#2B2119] sm:text-2xl">
            Nosso Namoro
          </h2>
          <BookDivider className="my-1.5" />
        </div>

        <TimelineList items={datingItems} onJumpToSheet={onJumpToSheet} />

        <p className="pt-0.5 text-center text-[10px] italic text-[#7B5D28]">
          Toque em qualquer marco para ir direto ao capítulo dele.
        </p>
      </div>
    </BookPageFrame>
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

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader={chapter.chapterLabel}>
      <div className="space-y-2">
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
          <h2 className="mt-0.5 font-serif text-[20px] font-bold leading-tight text-[#2B2119]">
            {chapter.title}
          </h2>
          <BookDivider className="my-1" />
        </div>

        {/* Framed photo inside the story */}
        <div className="mx-auto w-full max-w-[200px] rounded-lg border border-[#9E7732]/40 bg-white/75 p-1 shadow-sm">
          <PhotoSlot
            src={chapter.photo.src}
            label={chapter.photo.label}
            hint={chapter.photo.hint}
            aspectClass="aspect-[16/10]"
            className="rounded"
          />
        </div>

        {/* Literary paragraphs with drop-cap */}
        <div className="space-y-1.5 font-serif text-[13.5px] leading-[1.45] text-[#2F241B]">
          {firstParagraph && (
            <p>
              <span className="float-left mr-1.5 mt-0.5 font-serif text-[34px] font-bold leading-[0.82] text-[#8B6A2B]">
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
          className={`rounded-lg border border-dashed px-2.5 py-1.5 text-center ${
            chapter.highlight
              ? 'border-[#8E2B44]/50 bg-[#8E2B44]/8'
              : 'border-[#9E7732]/45 bg-[#EFE4CE]/65'
          }`}
        >
          <span
            className={`text-[8.5px] font-semibold uppercase tracking-[0.22em] ${
              chapter.highlight ? 'text-[#8E2B44]' : 'text-[#8B6A2B]'
            }`}
          >
            {chapter.noteLabel}
          </span>
          <p className="font-hand text-[16px] leading-tight text-[#3A2C20]">
            {chapter.noteText}
          </p>
        </div>
      </div>
    </BookPageFrame>
  );
}
