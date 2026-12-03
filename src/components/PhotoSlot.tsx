import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Camera, Maximize2, Sparkles, X } from 'lucide-react';

interface PhotoSlotProps {
  src?: string;
  label: string;
  hint: string;
  className?: string;
  aspectClass?: string;
  compact?: boolean;
  circular?: boolean;
  objectPosition?: string;
  zoomable?: boolean;
}

/**
 * Exibe a foto quando `src` está preenchido e carrega normalmente.
 * Caso contrário, renderiza um espaço elegante reservado para você adicionar a foto depois.
 */
export function PhotoSlot({
  src,
  label,
  hint,
  className = '',
  aspectClass = 'aspect-[4/3]',
  compact = false,
  circular = false,
  objectPosition = 'center',
  zoomable = false,
}: PhotoSlotProps) {
  const [failed, setFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const showImage = Boolean(src && src.trim().length > 0 && !failed);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxOpen]);

  if (showImage) {
    const lightboxPortal =
      zoomable && lightboxOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
              data-modal-open="true"
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 z-[95] flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex max-h-[90vh] max-w-[92vw] flex-col items-center rounded-2xl border border-[#E8C67D]/50 bg-[#11162B]/95 p-3 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Fechar visualização"
                  className="absolute -right-3 -top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E8C67D]/60 bg-[#12172E] text-[#FAF5EC] shadow-lg transition hover:scale-105"
                >
                  <X className="h-4 w-4" />
                </button>
                <img
                  src={src}
                  alt={label}
                  className="max-h-[80vh] max-w-[86vw] rounded-lg object-contain"
                />
                <p className="mt-2 font-serif text-sm italic text-[#E8C67D]">
                  {label}
                </p>
              </div>
            </div>,
            document.body
          )
        : null;

    if (zoomable) {
      return (
        <>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Ampliar foto: ${label}`}
            title="Clique para ampliar"
            className={`group relative block w-full cursor-zoom-in overflow-hidden text-left ${aspectClass} ${className}`}
          >
            <img
              src={src}
              alt={label}
              onError={() => setFailed(true)}
              style={{ objectPosition }}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[9px] font-medium text-[#FAF5EC] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
            >
              <Maximize2 className="h-2.5 w-2.5 text-[#E8C67D]" />
              <span>Ampliar</span>
            </span>
          </button>
          {lightboxPortal}
        </>
      );
    }

    return (
      <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={label}
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden border border-dashed border-[#E8C67D]/45 bg-gradient-to-br from-[#161B36] via-[#10152B] to-[#1A203E] text-center ${
        compact || circular ? 'p-2' : 'p-4'
      } ${aspectClass} ${className}`}
    >
      <div
        className={`pointer-events-none absolute border border-[#E8C67D]/20 ${
          compact ? 'inset-1 rounded-full' : circular ? 'inset-1.5 rounded-full' : 'inset-2 rounded-lg'
        }`}
      />
      <div
        style={
          circular
            ? {
                width: 'clamp(22px, calc(var(--book-h, 540px) * 0.056), 34px)',
                height: 'clamp(22px, calc(var(--book-h, 540px) * 0.056), 34px)',
              }
            : undefined
        }
        className={`flex items-center justify-center rounded-full border border-[#E8C67D]/40 bg-[#E8C67D]/12 text-[#E8C67D] ${
          compact ? 'mb-1 h-7 w-7' : circular ? 'mb-1' : 'mb-2 h-10 w-10'
        }`}
      >
        <Camera
          style={
            circular
              ? {
                  width: 'clamp(11px, calc(var(--book-h, 540px) * 0.028), 16px)',
                  height: 'clamp(11px, calc(var(--book-h, 540px) * 0.028), 16px)',
                }
              : undefined
          }
          className={compact ? 'h-3.5 w-3.5' : circular ? '' : 'h-5 w-5'}
        />
      </div>
      <p
        style={
          circular
            ? { fontSize: 'clamp(12px, calc(var(--book-h, 540px) * 0.028), 16px)' }
            : undefined
        }
        className={`font-serif font-semibold tracking-wide text-[#FAF5EC] ${
          compact
            ? 'text-[11px] leading-tight'
            : circular
              ? 'whitespace-nowrap leading-tight'
              : 'text-base'
        }`}
      >
        {label}
      </p>
      {!compact && (
        <>
          <p
            style={
              circular
                ? { fontSize: 'clamp(9px, calc(var(--book-h, 540px) * 0.0195), 11.5px)' }
                : undefined
            }
            className={`flex items-center gap-1 ${
              circular
                ? 'mt-0.5 whitespace-nowrap leading-none text-[#E8C67D]/90'
                : 'mt-1 text-[11px] text-[#E8C67D]/80'
            }`}
          >
            <Sparkles className={circular ? 'h-2.5 w-2.5 shrink-0' : 'h-3 w-3 shrink-0'} />
            <span>Espaço para foto</span>
          </p>
          {!circular && (
            <code className="mt-1.5 max-w-[84%] truncate rounded bg-black/35 px-1.5 py-0.5 text-[9px] text-[#B8B0A6]">
              {hint}
            </code>
          )}
        </>
      )}
    </div>
  );
}
