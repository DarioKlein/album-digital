import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Dices, Eraser, RotateCcw, Sparkles } from 'lucide-react';
import { albumData } from '../../../data/albumData';
import { PhotoSlot } from '../../PhotoSlot';
import { BookDivider, BookPageFrame } from '../BookOrnaments';

function ScratchVoucher() {
  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const card = albumData.scratchCards[cardIdx];

  const paintFoil = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setRevealed(false);
    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#E8C67D');
    grad.addColorStop(0.5, '#C9A04F');
    grad.addColorStop(1, '#DFB96B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(18, 23, 46, 0.78)';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Raspe aqui para revelar ✨', w / 2, h / 2 + 4);
  };

  useEffect(() => {
    paintFoil();
  }, [cardIdx]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) * canvas.width) / rect.width;
    const y = ((clientY - rect.top) * canvas.height) / rect.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const total = data.length / 4;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) cleared += 4;
    }
    if (cleared / total > 0.45) setRevealed(true);
  };

  return (
    <div className="space-y-3 text-center">
      <div className="flex justify-center gap-1.5">
        {albumData.scratchCards.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setCardIdx(i)}
            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition ${
              i === cardIdx
                ? 'border-[#8B6A2B] bg-[#8B6A2B] text-[#FAF4E6]'
                : 'border-[#9E7732]/35 text-[#5A4738]'
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="relative mx-auto h-36 w-full max-w-[300px] overflow-hidden rounded-xl border border-[#9E7732]/50 bg-[#12172E] p-4 text-[#FAF5EC] shadow-md">
        <div className="flex h-full flex-col items-center justify-center">
          <Sparkles className="mb-1 h-4 w-4 text-[#E8C67D]" />
          <h3 className="font-serif text-lg font-semibold">{card.prizeTitle}</h3>
          <p className="mt-1 text-[11px] leading-snug text-[#D8D1C7]">
            {card.prizeDetail}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          width={320}
          height={150}
          onPointerDown={(e) => {
            drawingRef.current = true;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (drawingRef.current) scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
          }}
          onPointerLeave={() => {
            drawingRef.current = false;
          }}
          className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-500 ${
            revealed ? 'pointer-events-none opacity-0' : 'cursor-crosshair opacity-100'
          }`}
        />
      </div>

      <div className="flex justify-center gap-2">
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="inline-flex items-center gap-1 rounded-full border border-[#9E7732]/40 px-3 py-1 text-[10px] text-[#7A561A] hover:bg-[#9E7732]/10"
        >
          <Eraser className="h-3 w-3" />
          <span>Revelar</span>
        </button>
        <button
          type="button"
          onClick={paintFoil}
          className="inline-flex items-center gap-1 rounded-full border border-[#9E7732]/40 px-3 py-1 text-[10px] text-[#5A4738] hover:bg-[#9E7732]/10"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reiniciar</span>
        </button>
      </div>
    </div>
  );
}

function MiniDateRoulette() {
  const options = albumData.dateRoulette;
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    const slice = 360 / options.length;
    const targetIdx = Math.floor(Math.random() * options.length);
    const stopAngle = 360 * 4 + (360 - targetIdx * slice - slice / 2);
    setRotation((prev) => prev - (prev % 360) + stopAngle);
    window.setTimeout(() => {
      setPicked(options[targetIdx]);
      setSpinning(false);
    }, 2800);
  };

  const sliceDeg = 360 / options.length;

  return (
    <div className="flex flex-col items-center space-y-3 text-center">
      <div className="relative h-40 w-40">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1.5 border-x-[7px] border-t-[12px] border-x-transparent border-t-[#9E7732]"
        />
        <motion.svg
          viewBox="0 0 200 200"
          animate={{ rotate: rotation }}
          transition={{ duration: 2.7, ease: [0.15, 0.85, 0.25, 1] }}
          className="h-full w-full rounded-full border-2 border-[#9E7732] shadow-md"
        >
          {options.map((_, i) => {
            const s = ((i * sliceDeg - 90) * Math.PI) / 180;
            const e = (((i + 1) * sliceDeg - 90) * Math.PI) / 180;
            const x1 = 100 + 100 * Math.cos(s);
            const y1 = 100 + 100 * Math.sin(s);
            const x2 = 100 + 100 * Math.cos(e);
            const y2 = 100 + 100 * Math.sin(e);
            const m = ((i + 0.5) * sliceDeg - 90) * (Math.PI / 180);
            return (
              <g key={i}>
                <path
                  d={`M100,100 L${x1},${y1} A100,100 0 0,1 ${x2},${y2} Z`}
                  fill={i % 2 === 0 ? '#182042' : '#283261'}
                  stroke="rgba(232,198,125,0.4)"
                  strokeWidth="1"
                />
                <text
                  x={100 + 62 * Math.cos(m)}
                  y={100 + 62 * Math.sin(m)}
                  fill="#E8C67D"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
          <circle cx="100" cy="100" r="13" fill="#E8C67D" />
        </motion.svg>
      </div>

      <button
        type="button"
        onClick={spin}
        disabled={spinning}
        className="inline-flex items-center gap-1.5 rounded-full bg-[#12172E] px-4 py-1.5 text-xs font-medium text-[#E8C67D] transition hover:scale-105 disabled:opacity-60"
      >
        <Dices className="h-3.5 w-3.5" />
        <span>{spinning ? 'Girando…' : 'Sortear próximo encontro'}</span>
      </button>

      {picked && (
        <p className="rounded-lg border border-[#9E7732]/40 bg-[#FFFDF8] px-3 py-1.5 font-serif text-sm font-semibold text-[#2B2119]">
          {picked}
        </p>
      )}
    </div>
  );
}

export function SurprisesBookPage({
  side = 'right',
  pageNumber = 28,
}: {
  side?: 'left' | 'right';
  pageNumber?: number;
}) {
  const [mode, setMode] = useState<'scratch' | 'roulette'>('scratch');

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader="Enfeites & Surpresas">
      <div className="flex h-full flex-col justify-center space-y-4 text-center">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#8B6A2B]">
            Um mimo extra
          </p>
          <h2 className="font-serif text-2xl font-bold text-[#2B2119]">
            Surpresas para Nós
          </h2>

          <div className="mt-2 inline-flex rounded-full border border-[#9E7732]/35 bg-[#EFE4CE] p-0.5">
            <button
              type="button"
              onClick={() => setMode('scratch')}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                mode === 'scratch'
                  ? 'bg-[#12172E] text-[#E8C67D]'
                  : 'text-[#5A4738]'
              }`}
            >
              Raspadinha
            </button>
            <button
              type="button"
              onClick={() => setMode('roulette')}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                mode === 'roulette'
                  ? 'bg-[#12172E] text-[#E8C67D]'
                  : 'text-[#5A4738]'
              }`}
            >
              Roleta de Encontros
            </button>
          </div>
        </div>

        {mode === 'scratch' ? <ScratchVoucher /> : <MiniDateRoulette />}
      </div>
    </BookPageFrame>
  );
}

export function ClosingBookPage({
  side = 'left',
  pageNumber = 29,
}: {
  side?: 'left' | 'right';
  pageNumber?: number;
}) {
  const { couple, closingPhoto } = albumData;

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader="Encerramento">
      <div className="flex h-full flex-col items-center justify-center space-y-3 text-center">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#8B6A2B]">
          Fim do Volume I
        </p>
        <h2 className="font-serif text-2xl font-bold text-[#2B2119]">
          Feliz 2 anos, {couple.receiverName}
        </h2>

        <div className="w-full max-w-[230px] rounded-lg border border-[#9E7732]/40 bg-white/80 p-1.5 shadow-sm">
          <PhotoSlot
            src={closingPhoto.src}
            label={closingPhoto.label}
            hint={closingPhoto.hint}
            objectPosition={closingPhoto.objectPosition}
            aspectClass="aspect-[16/10]"
            className="rounded"
            zoomable
          />
        </div>

        <p className="max-w-[340px] font-serif text-[13px] italic leading-relaxed text-[#3A2C20] 2xl:text-sm">
          “{couple.closingMessage}”
        </p>

        <BookDivider />

        <p className="font-hand text-2xl font-bold text-[#8B6A2B]">
          {couple.giverName} &amp; {couple.receiverName}
        </p>
      </div>
    </BookPageFrame>
  );
}

export function BlankFutureBookPage({
  side = 'right',
  pageNumber = 30,
}: {
  side?: 'left' | 'right';
  pageNumber?: number;
}) {
  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader="Próximos Capítulos">
      <div className="lined-paper flex h-full flex-col items-center justify-center px-4 py-6 text-center">
        <div className="space-y-3">
          <p className="font-hand text-2xl text-[#5A4738]">
            Páginas em branco reservadas para o nosso futuro — novas conquistas, o nosso casamento, nossos filhos e tudo o que Deus ainda vai escrever na nossa história…
          </p>
          <p className="text-[11px] italic text-[#7B5D28]">
            (A história continua todos os dias)
          </p>
        </div>
      </div>
    </BookPageFrame>
  );
}
