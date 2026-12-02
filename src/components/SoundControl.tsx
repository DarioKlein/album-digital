import { Volume2, VolumeX } from 'lucide-react';

interface SoundControlProps {
  isPlaying: boolean;
  hasTrack: boolean;
  songTitle: string;
  onToggle: () => void;
}

export function SoundControl({
  isPlaying,
  hasTrack,
  songTitle,
  onToggle,
}: SoundControlProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
      title={
        hasTrack
          ? `${isPlaying ? 'Pausar' : 'Tocar'}: ${songTitle}`
          : 'Som ambiente suave (adicione seu MP3 em public/audio/nossa-musica.mp3)'
      }
      className="inline-flex items-center gap-2 rounded-full border border-[#E8C67D]/30 bg-[#11162B]/80 px-3 py-1.5 text-xs font-medium text-[#FAF5EC] backdrop-blur-md transition hover:border-[#E8C67D]/70 hover:bg-[#192040]"
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4 text-[#E8C67D]" />
      ) : (
        <VolumeX className="h-4 w-4 text-[#B8B0A6]" />
      )}
      <span className="hidden sm:inline">
        {isPlaying ? songTitle : 'Som'}
      </span>
    </button>
  );
}
