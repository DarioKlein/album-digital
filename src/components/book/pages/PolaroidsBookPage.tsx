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
      <div className="flex h-full flex-col gap-2 2xl:gap-2.5">
        <div className="shrink-0 text-center">
          <h2 className="font-serif text-lg font-bold leading-tight text-[#2B2119] 2xl:text-xl">
            {title}
          </h2>
          <p className="text-[10.5px] italic text-[#6D563B] 2xl:text-[11.5px]">{subtitle}</p>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-x-2 gap-y-2.5 pt-1 2xl:gap-x-3 2xl:gap-y-3">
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
                className="perspective-1000 group relative h-full w-full cursor-pointer transition-transform duration-300 hover:z-20 hover:scale-[1.03]"
              >
                {/* Washi tape strip */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-1.5 left-1/2 z-30 h-2.5 w-8 -translate-x-1/2 -rotate-2 rounded-xs ${item.tapeColor} shadow-xs backdrop-blur-[1px] 2xl:-top-2 2xl:h-3 2xl:w-10`}
                />

                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-md border border-[#D4C3A3] bg-[#FFFDF8] p-1.5 shadow-md 2xl:p-2">
                    <PhotoSlot
                      src={item.src}
                      label={item.title}
                      hint={item.hint}
                      aspectClass="min-h-0 flex-1 w-full"
                      className="rounded-xs"
                      objectPosition={item.objectPosition}
                    />
                    <div className="flex items-end justify-between gap-1 px-0.5 pt-1">
                      <div className="min-w-0">
                        <p className="truncate pr-1 font-hand text-[12px] font-bold leading-tight text-[#2B2119] 2xl:text-[14.5px]">
                          {item.title}
                        </p>
                        <p className="truncate text-[7.5px] leading-tight text-[#7B5D28] 2xl:text-[8.5px]">
                          {item.date} · {item.location}
                        </p>
                      </div>
                      <RotateCw className="h-2.5 w-2.5 shrink-0 text-[#9E7732] 2xl:h-3 2xl:w-3" />
                    </div>
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-md border-2 border-[#C9A04F]/60 bg-[#FAF3E3] p-2 shadow-md 2xl:p-2.5">
                    <div className="flex items-center justify-between border-b border-[#9E7732]/25 pb-0.5">
                      <span className="truncate text-[7.5px] font-semibold uppercase tracking-wider text-[#8B6A2B] 2xl:text-[8.5px]">
                        {item.date}
                      </span>
                      <RotateCw className="h-2.5 w-2.5 shrink-0 text-[#9E7732] 2xl:h-3 2xl:w-3" />
                    </div>

                    <p className="font-hand text-[12px] leading-snug text-[#2B2119] 2xl:text-[14.5px] 2xl:leading-snug">
                      “{item.backNote}”
                    </p>

                    <p className="truncate text-right text-[7.5px] italic text-[#6D563B] 2xl:text-[8.5px]">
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
