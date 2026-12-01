import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AmbientFlyingDove,
  FallingRosePetals,
  GoldenLightMotes,
} from './components/AmbientEffects';
import { BismillahArchway } from './components/BismillahArchway';
import { ClosingScreen } from './components/ClosingScreen';
import { EnvelopeScreen } from './components/EnvelopeScreen';
import { FloatingControls } from './components/FloatingControls';
import { MainInvitationCard } from './components/MainInvitationCard';
import { VenueScheduleCard } from './components/VenueScheduleCard';
import { INVITATION_CONTENT } from './data/invitationData';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  // Brief luxury paper loading transition while fonts settle
  useEffect(() => {
    let mounted = true;
    const minWait = new Promise<void>((resolve) => window.setTimeout(resolve, 480));
    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();
    const maxTimeout = new Promise<void>((resolve) => window.setTimeout(resolve, 1400));

    Promise.race([Promise.all([minWait, fontsReady]), maxTimeout]).then(() => {
      if (mounted) setIsReady(true);
    });

    return () => {
      mounted = false;
    };
  }, []);

  // Initialize background music extracted from the reference video
  useEffect(() => {
    const audio = new Audio(INVITATION_CONTENT.audio.src);
    audio.preload = 'auto';
    audio.volume = 0.65;

    const handleEnded = () => {
      audio.currentTime = INVITATION_CONTENT.audio.loopStartSeconds;
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    };

    const handleError = () => {
      setAudioAvailable(false);
      setIsPlaying(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audioRef.current = null;
    };
  }, []);

  const startMusicFromBeginning = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audioAvailable) return;
    try {
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } catch {
      setIsPlaying(false);
    }
  }, [audioAvailable]);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audioAvailable) return;

    if (audio.paused) {
      if (audio.currentTime < INVITATION_CONTENT.audio.loopStartSeconds && isOpened) {
        audio.currentTime = INVITATION_CONTENT.audio.loopStartSeconds;
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [audioAvailable, isOpened]);

  const handleEnvelopeOpenStart = useCallback(() => {
    startMusicFromBeginning();
  }, [startMusicFromBeginning]);

  const handleOpenComplete = useCallback(() => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpened(false);
    setEnvelopeKey((prev) => prev + 1);
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
    }
  }, []);

  const handleScrollToMainCard = useCallback(() => {
    const target = document.getElementById('main-invitation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#EFE2D2] text-[#4A2C2A]">
      {/* Warm ambient paper canvas backdrop */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, #FAF1E6 0%, #EFE1D0 58%, #E4D0BC 100%)',
        }}
        aria-hidden="true"
      />

      {/* Gentle Golden Motes */}
      <GoldenLightMotes count={16} />

      {/* Falling Rose Petals & Drifting Doves once invitation opens */}
      <FallingRosePetals active={isOpened} count={15} />
      {isOpened && (
        <>
          <AmbientFlyingDove delay={1.2} topPercent={14} direction="ltr" />
          <AmbientFlyingDove delay={10.5} topPercent={28} direction="rtl" />
        </>
      )}

      {/* Minimal Top-Right Audio & Replay Controls */}
      <FloatingControls
        isPlaying={isPlaying}
        audioAvailable={audioAvailable}
        isOpened={isOpened}
        onToggleMusic={handleToggleMusic}
        onReplay={handleReplay}
      />

      {/* Elegant Loading Curtain */}
      <AnimatePresence>
        {!isReady && (
          <motion.div
            key="loading-curtain"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F3E8DB] px-6 text-center"
            exit={{ opacity: 0, transition: { duration: 0.75, ease: 'easeOut' } }}
          >
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic-calligraphy text-3xl text-[#6B1D24]"
            >
              {INVITATION_CONTENT.opening.bismillahArabic}
            </p>
            <motion.div
              className="mt-4 h-px w-24 bg-[#B8945F]/70"
              animate={{ scaleX: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Invitation Experience */}
      <main className="relative z-10 w-full">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <EnvelopeScreen
              key={`envelope-${envelopeKey}`}
              onInteractionStart={handleEnvelopeOpenStart}
              onOpenComplete={handleOpenComplete}
            />
          ) : (
            <motion.div
              key="opened-invitation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-col items-center gap-5 sm:gap-2"
            >
              <BismillahArchway onScrollNext={handleScrollToMainCard} />
              <MainInvitationCard />
              <VenueScheduleCard />
              <ClosingScreen onReplay={handleReplay} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
