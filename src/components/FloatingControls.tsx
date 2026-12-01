import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';

interface FloatingControlsProps {
  isPlaying: boolean;
  audioAvailable: boolean;
  isOpened: boolean;
  onToggleMusic: () => void;
  onReplay: () => void;
}

export function FloatingControls({
  isPlaying,
  audioAvailable,
  isOpened,
  onToggleMusic,
  onReplay,
}: FloatingControlsProps) {
  return (
    <motion.div
      className="fixed right-3 top-3 z-50 flex items-center gap-2 sm:right-5 sm:top-5"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4 }}
    >
      {isOpened && (
        <button
          type="button"
          onClick={onReplay}
          title="Replay envelope opening"
          aria-label="Replay envelope opening"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C7AE98]/85 bg-[#FAF3EA]/90 text-[#541419] shadow-[0_6px_18px_rgba(74,44,42,0.14)] backdrop-blur-sm transition-transform duration-150 hover:scale-105 hover:bg-[#FFF9F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8945F]"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      )}

      {audioAvailable && (
        <button
          type="button"
          onClick={onToggleMusic}
          title={isPlaying ? 'Pause background music' : 'Play background music'}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#B8945F]/75 bg-[#FAF3EA]/92 px-3.5 text-[#541419] shadow-[0_6px_18px_rgba(74,44,42,0.14)] backdrop-blur-sm transition-transform duration-150 hover:scale-105 hover:bg-[#FFF9F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8945F] whitespace-nowrap shrink-0"
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4 text-[#6B1D24]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#7D5E52]" />
          )}
          <span className="font-serif-invitation hidden text-sm font-medium sm:inline">
            {isPlaying ? 'Music On' : 'Music Off'}
          </span>
        </button>
      )}
    </motion.div>
  );
}
