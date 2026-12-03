import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Mail, RotateCcw, Shuffle, X } from 'lucide-react';
import { albumData, type OpenWhenItem } from '../../../data/albumData';
import { BookDivider, BookPageFrame } from '../BookOrnaments';

export function WaxLetterBookPage({
  side = 'left',
  pageNumber = 25,
}: {
  side?: 'left' | 'right';
  pageNumber?: number;
}) {
  const [opened, setOpened] = useState(false);
  const { letter, couple } = albumData;

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader="Carta de Amor">
      <div className="flex h-full flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="w-full max-w-[300px] text-center"
            >
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#8B6A2B]">
                {letter.dateLabel}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#2B2119]">
                {letter.title}
              </h2>
              <p className="mt-1 text-xs italic text-[#6D563B]">
                Rompa o lacre para ler a carta guardada aqui
              </p>

              <div className="relative mt-5 flex h-48 flex-col items-center justify-center overflow-hidden rounded-xl border border-[#9E7732]/45 bg-gradient-to-br from-[#EFE2C6] to-[#E2CFA8] p-4 shadow-md">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 border-b border-[#9E7732]/30 bg-gradient-to-b from-[#FAF2DF] to-transparent"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                />
                <p className="relative z-10 mb-3 font-hand text-xl text-[#5A4228]">
                  Para {couple.receiverName}
                </p>
                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  aria-label="Romper o lacre e abrir a carta"
                  className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-[#FAF4E6]/60 bg-gradient-to-br from-[#B8324B] to-[#7D192E] text-[#FAF4E6] shadow-lg transition hover:scale-110"
                >
                  <span className="font-serif text-base font-bold">2A</span>
                  <span className="text-[8px] uppercase tracking-widest">Abrir</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="unsealed"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex h-full min-h-0 w-full flex-col rounded-xl border border-[#9E7732]/40 bg-[#FFFDF8]/85 p-3.5 shadow-inner 2xl:p-5"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-[#9E7732]/20 pb-1.5">
                <span className="font-serif text-xs font-semibold uppercase tracking-widest text-[#8B6A2B]">
                  {letter.dateLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#9E7732]/30 px-2.5 py-0.5 text-[10px] text-[#5A4738] hover:bg-[#9E7732]/10"
                >
                  <RotateCcw className="h-2.5 w-2.5" />
                  <span>Fechar</span>
                </button>
              </div>

              <div
                data-scrollable="true"
                className="mt-2.5 min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain pr-2 font-serif text-[12.5px] leading-[1.52] text-[#2B2119] 2xl:mt-3.5 2xl:space-y-3.5 2xl:text-[15px] 2xl:leading-[1.64]"
              >
                {letter.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? 'font-hand text-xl font-bold text-[#7A561A] 2xl:text-2xl'
                        : 'text-justify hyphens-auto'
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-2 flex shrink-0 items-end justify-between border-t border-[#9E7732]/20 pt-1.5">
                <span className="text-[9.5px] italic text-[#8B6A2B]/80">
                  Deslize para ler toda a carta
                </span>
                <div className="text-right">
                  <p className="font-serif text-xs italic text-[#6D563B]">
                    {letter.signature}
                  </p>
                  <p className="font-hand text-xl font-bold leading-tight text-[#8B6A2B]">
                    {couple.giverName}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </BookPageFrame>
  );
}

export function OpenWhenBookPage({
  side = 'right',
  pageNumber = 26,
}: {
  side?: 'left' | 'right';
  pageNumber?: number;
}) {
  const [selected, setSelected] = useState<OpenWhenItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [selected]);

  const modalPortal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                data-modal-open="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 12 }}
                  onClick={(e) => e.stopPropagation()}
                  className="book-paper relative w-full max-w-lg rounded-2xl border-2 border-[#C9A04F] p-6 shadow-2xl sm:p-7"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Fechar cartinha"
                    className="absolute right-3 top-3 cursor-pointer rounded-full p-1.5 text-[#5A4738] hover:bg-black/5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8B6A2B]">
                    {selected.tag}
                  </span>
                  <h3 className="mt-1 pr-6 font-serif text-2xl font-bold leading-tight text-[#2B2119]">
                    {selected.prompt}
                  </h3>
                  <BookDivider className="my-3" />
                  <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1 font-serif text-[15px] leading-relaxed text-[#3A2C20] sm:text-base">
                    {selected.message.split('\n\n').map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                  <p className="mt-4 text-right font-hand text-xl text-[#5A4738]">
                    Com todo o meu amor, {albumData.couple.giverName}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader="Cartinhas de Lembrança">
      <div className="space-y-3">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#8B6A2B]">
            Para abrir depois
          </p>
          <h2 className="font-serif text-2xl font-bold text-[#2B2119]">
            Cartinhas “Abra quando…”
          </h2>
          <BookDivider className="my-1.5" />
        </div>

        <div className="grid grid-cols-2 gap-2.5 2xl:gap-3.5">
          {albumData.openWhenLetters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#9E7732]/35 bg-[#FAF4E6]/90 p-3 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#8B6A2B] hover:shadow-md 2xl:min-h-[118px] 2xl:p-4"
            >
              <div className="flex w-full items-center justify-between">
                <span className="rounded-full bg-[#9E7732]/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#7A561A] 2xl:text-[10px]">
                  {item.tag}
                </span>
                <Mail className="h-3.5 w-3.5 text-[#9E7732] transition group-hover:scale-110 2xl:h-4 2xl:w-4" />
              </div>
              <p className="mt-2 font-serif text-sm font-semibold leading-snug text-[#2B2119] 2xl:text-[16px]">
                {item.prompt}
              </p>
            </button>
          ))}
        </div>

        <p className="text-center text-[11px] italic text-[#6D563B]">
          Toque em qualquer envelope para ler a mensagem.
        </p>
      </div>

      {modalPortal}
    </BookPageFrame>
  );
}

export function ReasonsBookPage({
  side = 'left',
  pageNumber = 27,
}: {
  side?: 'left' | 'right';
  pageNumber?: number;
}) {
  const [idx, setIdx] = useState(0);
  const reasons = albumData.reasons;

  const prev = () => setIdx((i) => (i - 1 + reasons.length) % reasons.length);
  const next = () => setIdx((i) => (i + 1) % reasons.length);
  const random = () => {
    if (reasons.length <= 1) return;
    let r = Math.floor(Math.random() * reasons.length);
    if (r === idx) r = (idx + 1) % reasons.length;
    setIdx(r);
  };

  return (
    <BookPageFrame side={side} pageNumber={pageNumber} runningHeader="Motivos">
      <div className="flex h-full flex-col items-center justify-center space-y-5 text-center">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#8B6A2B]">
            Pequenas razões
          </p>
          <h2 className="mt-0.5 font-serif text-2xl font-bold text-[#2B2119]">
            Por que eu te amo
          </h2>
          <BookDivider className="my-2" />
        </div>

        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="w-full max-w-xs rounded-2xl border border-[#9E7732]/45 bg-[#FFFDF8] p-6 shadow-md"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8B6A2B]">
            Motivo #{idx + 1} de {reasons.length}
          </span>
          <p className="mt-3 font-serif text-lg italic leading-relaxed text-[#2B2119]">
            “{reasons[idx]}”
          </p>
        </motion.div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Motivo anterior"
            className="rounded-full border border-[#9E7732]/40 p-2 text-[#5A4738] hover:bg-[#9E7732]/15"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={random}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#12172E] px-4 py-1.5 text-xs font-medium text-[#E8C67D] shadow-xs transition hover:scale-105"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Sortear</span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Próximo motivo"
            className="rounded-full border border-[#9E7732]/40 p-2 text-[#5A4738] hover:bg-[#9E7732]/15"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </BookPageFrame>
  );
}
