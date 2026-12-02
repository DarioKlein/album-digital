import { useState } from 'react';
import { Camera, Sparkles } from 'lucide-react';

interface PhotoSlotProps {
  src?: string;
  label: string;
  hint: string;
  className?: string;
  aspectClass?: string;
  compact?: boolean;
  circular?: boolean;
  objectPosition?: string;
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
}: PhotoSlotProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src && src.trim().length > 0 && !failed);

  if (showImage) {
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
