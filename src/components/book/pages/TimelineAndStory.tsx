import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { albumData, type StoryChapter } from '../../../data/albumData';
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

export function TimelineBookPage() {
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

  return (
    <BookPageFrame side="left" pageNumber={3} runningHeader="Linha do Tempo">
      <div className="space-y-3">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-[#2B2119]">
            Nossa Linha do Tempo
          </h2>
          <p className="inline-flex items-center gap-1 text-[11px] text-[#7B5D28]">
            <Clock className="h-3 w-3" />
            <span>Contando cada instante juntos</span>
          </p>
        </div>

        {/* Compact antique counter */}
        <div className="grid grid-cols-6 gap-1.5 rounded-xl border border-[#9E7732]/35 bg-[#12172E] px-2 py-2.5 text-center shadow-inner">
          {units.map((u) => (
            <div key={u.l}>
              <span className="font-serif text-lg font-bold tabular-nums text-[#E8C67D]">
                {String(u.v).padStart(2, '0')}
              </span>
              <p className="text-[8px] uppercase tracking-wider text-[#B8B0A6]">
                {u.l}
              </p>
            </div>
          ))}
        </div>

        {/* Vertical Timeline */}
        <div className="relative ml-2 space-y-2.5 border-l-2 border-[#9E7732]/40 pl-4 pt-1">
          {albumData.timeline.map((item) => (
            <div key={item.id} className="relative">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#FAF4E6] bg-[#9E7732]" />
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-sm font-bold text-[#2B2119]">
                  {item.title}
                </h3>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[#8B6A2B]">
                  {item.date}
                </span>
              </div>
              <p className="text-[11px] leading-snug text-[#5A4738]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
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
      <div className="space-y-3">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#8B6A2B]">
            {chapter.chapterLabel} · {chapter.dateLabel}
          </p>
          <h2 className="mt-0.5 font-serif text-2xl font-bold leading-tight text-[#2B2119]">
            {chapter.title}
          </h2>
          <BookDivider className="my-1.5" />
        </div>

        {/* Framed photo inside the story */}
        <div className="mx-auto w-full max-w-[240px] rounded-lg border border-[#9E7732]/40 bg-white/75 p-1.5 shadow-sm">
          <PhotoSlot
            src={chapter.photo.src}
            label={chapter.photo.label}
            hint={chapter.photo.hint}
            aspectClass="aspect-[16/10]"
            className="rounded"
          />
        </div>

        {/* Literary paragraphs with drop-cap */}
        <div className="space-y-2 font-serif text-[14.5px] leading-relaxed text-[#2F241B]">
          {firstParagraph && (
            <p>
              <span className="float-left mr-2 mt-0.5 font-serif text-4xl font-bold leading-[0.85] text-[#8B6A2B]">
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
        <div className="rounded-lg border border-dashed border-[#9E7732]/45 bg-[#EFE4CE]/65 px-3 py-2 text-center">
          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8B6A2B]">
            {chapter.noteLabel}
          </span>
          <p className="font-hand text-lg leading-tight text-[#3A2C20]">
            {chapter.noteText}
          </p>
        </div>
      </div>
    </BookPageFrame>
  );
}
