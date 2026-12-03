import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { albumData } from '../../../data/albumData';
import { BookPageFrame } from '../BookOrnaments';

interface LocalShootingStar {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function ConstellationBookPage({
  onShootingStar,
  side = 'right',
  pageNumber = 20,
}: {
  onShootingStar: () => void;
  side?: 'left' | 'right';
  pageNumber?: number;
}) {
  const [selectedId, setSelectedId] = useState(albumData.constellations[0].id);
  const [localStars, setLocalStars] = useState<LocalShootingStar[]>([]);
  const selected =
    albumData.constellations.find((c) => c.id === selectedId) ??
    albumData.constellations[0];

  const handleTriggerShootingStar = () => {
    onShootingStar();
    const id = Date.now() + Math.random();
    const startX = 40 + Math.random() * 240;
    const startY = 22 + Math.random() * 90;
    const dx = 230 + Math.random() * 140;
    const dy = 95 + Math.random() * 75;
    const star: LocalShootingStar = {
      id,
      x1: startX,
      y1: startY,
      x2: Math.min(620, startX + dx),
      y2: Math.min(315, startY + dy),
    };
    setLocalStars((prev) => [...prev.slice(-3), star]);
    window.setTimeout(() => {
      setLocalStars((prev) => prev.filter((item) => item.id !== id));
    }, 1050);
  };

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader="O Céu de Nós">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8B6A2B]">
              Mapa Celeste
            </p>
            <h2 className="font-serif text-xl font-bold text-[#2B2119]">
              O Céu da Nossa História
            </h2>
          </div>

          <button
            type="button"
            onClick={handleTriggerShootingStar}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#9E7732]/50 bg-[#12172E] px-2.5 py-1 text-[10px] font-medium text-[#E8C67D] transition hover:scale-105 active:scale-95"
          >
            <Sparkles className="h-3 w-3" />
            <span>Estrela cadente</span>
          </button>
        </div>

        {/* Embedded dark-sky SVG map */}
        <div className="overflow-hidden rounded-xl border-2 border-[#9E7732]/50 bg-gradient-to-b from-[#070B18] via-[#0D132B] to-[#131A38] p-1 shadow-inner">
          <svg
            viewBox="0 0 640 340"
            className="h-auto w-full select-none"
            role="img"
            aria-label="Mapa de constelações interativo"
          >
            <defs>
              <linearGradient id="shootingStarTail" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFE6A7" stopOpacity="0" />
                <stop offset="65%" stopColor="#E8C67D" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FFF8E1" stopOpacity="1" />
              </linearGradient>
              <filter id="shootingStarGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <circle
              cx="320"
              cy="170"
              r="142"
              fill="none"
              stroke="rgba(232, 198, 125, 0.16)"
              strokeDasharray="4 6"
            />
            {albumData.constellations.map((c) => {
              const active = c.id === selected.id;
              return (
                <g
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className="cursor-pointer"
                >
                  {c.edges.map(([a, b], idx) => {
                    const sa = c.stars[a];
                    const sb = c.stars[b];
                    if (!sa || !sb) return null;
                    return (
                      <line
                        key={`${c.id}-e-${idx}`}
                        x1={sa.x}
                        y1={sa.y}
                        x2={sb.x}
                        y2={sb.y}
                        stroke={
                          active
                            ? 'rgba(232, 198, 125, 0.9)'
                            : 'rgba(245, 239, 230, 0.22)'
                        }
                        strokeWidth={active ? 2 : 1}
                      />
                    );
                  })}
                  {c.stars.map((st, sIdx) => (
                    <circle
                      key={`${c.id}-s-${sIdx}`}
                      cx={st.x}
                      cy={st.y}
                      r={active ? (st.r ?? 3) * 1.25 : st.r ?? 2.4}
                      fill={active ? '#FFE6A7' : '#D5D0C8'}
                    />
                  ))}
                  <text
                    x={c.stars[0].x}
                    y={c.stars[0].y - 12}
                    fill={active ? '#E8C67D' : 'rgba(216, 209, 199, 0.68)'}
                    fontSize="12"
                    fontWeight={active ? '600' : '400'}
                    textAnchor="middle"
                  >
                    {c.name}
                  </text>
                </g>
              );
            })}

            {/* Animated shooting stars streaking inside the constellation map */}
            <AnimatePresence>
              {localStars.map((st) => {
                const angle =
                  (Math.atan2(st.y2 - st.y1, st.x2 - st.x1) * 180) / Math.PI;
                return (
                  <motion.g
                    key={st.id}
                    initial={{ x: st.x1, y: st.y1, opacity: 0 }}
                    animate={{
                      x: st.x2,
                      y: st.y2,
                      opacity: [0, 1, 1, 0],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.92, ease: [0.16, 1, 0.3, 1] }}
                    filter="url(#shootingStarGlow)"
                  >
                    <g transform={`rotate(${angle})`}>
                      <rect
                        x="-92"
                        y="-1.4"
                        width="92"
                        height="2.8"
                        rx="1.4"
                        fill="url(#shootingStarTail)"
                      />
                      <circle cx="0" cy="0" r="3" fill="#FFFDF4" />
                    </g>
                  </motion.g>
                );
              })}
            </AnimatePresence>
          </svg>
        </div>

        {/* Constellation selector pills */}
        <div className="flex flex-wrap gap-1.5">
          {albumData.constellations.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition ${
                c.id === selected.id
                  ? 'border-[#8B6A2B] bg-[#8B6A2B] text-[#FAF4E6]'
                  : 'border-[#9E7732]/35 text-[#5A4738] hover:border-[#8B6A2B]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Story card */}
        <div className="rounded-lg border border-[#9E7732]/35 bg-[#FAF4E6]/85 px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8B6A2B]">
            {selected.date} · {selected.name}
          </p>
          <p className="mt-0.5 font-serif text-sm leading-snug text-[#2B2119]">
            {selected.story}
          </p>
        </div>
      </div>
    </BookPageFrame>
  );
}
