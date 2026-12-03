import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import type { PolaroidItem } from '../../../data/albumData';
import { PhotoSlot } from '../../PhotoSlot';
import { BookPageFrame } from '../BookOrnaments';

interface PolaroidsBookPageProps {
  items: PolaroidItem[];
  side: 'left' | 'right';
  pageNumber: number;
  title: string;
  subtitle: string;
}

export function PolaroidsBookPage({
  items,
  side,
  pageNumber,
  title,
  subtitle,
}: PolaroidsBookPageProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader="Álbum de Polaroides">
      <div className="flex h-full flex-col justify-between space-y-2">
        <div className="text-center">
          <h2 className="font-serif text-xl font-bold text-[#2B2119]">{title}</h2>
          <p className="text-[11px] italic text-[#6D563B]">{subtitle}</p>
        </div>

        <div className="grid flex-1 grid-cols-1 content-center gap-3 sm:grid-cols-2 sm:gap-4">
          {items.map((item) => {
            const isFlipped = Boolean(flippedIds[item.id]);
            return (
              <div
                key={item.id}
                style={{ transform: `rotate(${item.rotation}deg)` }}
                onClick={() => toggleFlip(item.id)}
                role="button"
                tabIndex={0}
                aria-label={`Virar polaroide: ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(item.id);
                  }
                }}
                className="perspective-1000 group relative h-[170px] cursor-pointer transition-transform duration-300 hover:z-20 hover:scale-[1.03] sm:h-[200px] 2xl:h-[260px]"
              >
                {/* Washi tape strip */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-2 left-1/2 z-30 h-3.5 w-12 -translate-x-1/2 -rotate-2 rounded-xs ${item.tapeColor} shadow-xs backdrop-blur-[1px]`}
                />

                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-md border border-[#D4C3A3] bg-[#FFFDF8] p-2 shadow-md">
                    <PhotoSlot
                      src={item.src}
                      label={item.title}
                      hint={item.hint}
                      aspectClass="min-h-0 flex-1 w-full"
                      className="rounded-xs"
                    />
                    <div className="flex items-end justify-between px-0.5 pt-1">
                      <div className="min-w-0">
                        <p className="truncate pr-1.5 font-hand text-base font-bold leading-tight text-[#2B2119]">
                          {item.title}
                        </p>
                        <p className="truncate text-[9px] text-[#7B5D28]">
                          {item.date} · {item.location}
                        </p>
                      </div>
                      <RotateCw className="h-3 w-3 shrink-0 text-[#9E7732]" />
                    </div>
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-md border-2 border-[#C9A04F]/60 bg-[#FAF3E3] p-3 shadow-md">
                    <div className="flex items-center justify-between border-b border-[#9E7732]/25 pb-1">
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-[#8B6A2B]">
                        {item.date}
                      </span>
                      <RotateCw className="h-3 w-3 text-[#9E7732]" />
                    </div>

                    <p className="font-hand text-lg leading-snug text-[#2B2119]">
                      “{item.backNote}”
                    </p>

                    <p className="text-right text-[9px] italic text-[#6D563B]">
                      {item.location}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </BookPageFrame>
  );
}
