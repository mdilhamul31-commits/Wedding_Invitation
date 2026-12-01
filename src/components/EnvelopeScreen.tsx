import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { INVITATION_CONTENT } from '../data/invitationData';
import {
  EnvelopeFloralPatternSVG,
  OrnamentalDivider,
  WaxSealRoseEmblem,
} from './FloralArtwork';

interface EnvelopeScreenProps {
  onOpenComplete: () => void;
  onInteractionStart: () => void;
}

export function EnvelopeScreen({
  onOpenComplete,
  onInteractionStart,
}: EnvelopeScreenProps) {
  const [phase, setPhase] = useState<'sealed' | 'unsealing' | 'opening'>('sealed');
  const prefersReduced = useReducedMotion();

  const handleOpen = () => {
    if (phase !== 'sealed') return;
    onInteractionStart();

    if (prefersReduced) {
      onOpenComplete();
      return;
    }

    setPhase('unsealing');
    window.setTimeout(() => {
      setPhase('opening');
    }, 900);
    window.setTimeout(() => {
      onOpenComplete();
    }, 3000);
  };

  const isUnsealing = phase === 'unsealing' || phase === 'opening';
  const isOpening = phase === 'opening';

  return (
    <motion.section
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden sm:px-6 sm:py-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
      aria-label="Invitation Envelope"
    >
      {/* Hidden SVG clipPaths with true smooth rounded scalloped lobes matching 00:00 of the video */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="scallop-left-flap" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 0.80,0 C 0.96,0.025 0.96,0.145 0.82,0.17 C 0.99,0.20 0.99,0.32 0.84,0.345 C 1.00,0.375 1.00,0.50 0.85,0.525 C 1.00,0.555 1.00,0.68 0.84,0.705 C 0.99,0.735 0.99,0.855 0.82,0.88 C 0.95,0.91 0.95,0.985 0.80,1 L 0,1 Z" />
          </clipPath>
          <clipPath id="scallop-right-flap" clipPathUnits="objectBoundingBox">
            <path d="M 1,0 L 0.20,0 C 0.04,0.025 0.04,0.145 0.18,0.17 C 0.01,0.20 0.01,0.32 0.16,0.345 C 0.00,0.375 0.00,0.50 0.15,0.525 C 0.00,0.555 0.00,0.68 0.16,0.705 C 0.01,0.735 0.01,0.855 0.18,0.88 C 0.05,0.91 0.05,0.985 0.20,1 L 1,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Soft warm golden ambient lighting */}
      <div
        className="animate-golden-pulse pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 248, 234, 0.9) 0%, rgba(242, 226, 206, 0.5) 52%, rgba(224, 204, 182, 0.72) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Full-screen mobile / framed 9:16 portrait folio desktop */}
      <motion.div
        className="relative z-10 h-[100dvh] w-full sm:h-auto sm:max-w-[460px]"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: isOpening ? 1.02 : 1 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          role="button"
          tabIndex={0}
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
          aria-label="Tap to open Nikah invitation envelope"
          className="group relative mx-auto h-full w-full cursor-pointer overflow-hidden bg-[#EAE0D4] sm:aspect-[9/16] sm:max-h-[90dvh] sm:rounded-[18px] sm:border sm:border-[#D4BDAA]/80 sm:shadow-[0_32px_75px_-16px_rgba(74,44,42,0.36),0_10px_24px_-6px_rgba(74,44,42,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8696A]"
        >
          {/* Inner glowing Corinthian column archway revealed behind flaps (matching 00:02 - 00:03) */}
          <motion.div
            className="parchment-paper paper-grain absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            animate={{
              scale: isOpening ? 1 : 0.95,
              opacity: isOpening ? 1 : 0.82,
            }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/assets/bg/scene_columns.png"
              alt=""
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
          </motion.div>

          {/* Top & Bottom Inner Scalloped Pocket Curves (matching 00:01 - 00:03 of video) */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-[#F4EAE0]"
            style={{
              clipPath: 'ellipse(68% 72% at 50% 10%)',
              filter: 'drop-shadow(0 6px 12px rgba(74,44,42,0.14))',
            }}
            animate={{ y: isOpening ? '-110%' : '0%', opacity: isOpening ? 0 : 0.95 }}
            transition={{ duration: 1.75, ease: [0.25, 0.9, 0.28, 1] }}
            aria-hidden="true"
          />
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-[#EDE1D4]"
            style={{
              clipPath: 'ellipse(68% 78% at 50% 96%)',
              filter: 'drop-shadow(0 -6px 12px rgba(74,44,42,0.14))',
            }}
            animate={{ y: isOpening ? '110%' : '0%', opacity: isOpening ? 0 : 0.95 }}
            transition={{ duration: 1.75, ease: [0.25, 0.9, 0.28, 1] }}
            aria-hidden="true"
          />

          {/* LEFT ROUNDED SCALLOPED GATEFOLD FLAP */}
          <motion.div
            className="absolute inset-y-0 left-0 z-20 w-[56%] origin-left will-change-transform"
            animate={{
              x: isOpening ? '-98%' : '0%',
              rotateY: isOpening ? -24 : 0,
              opacity: isOpening ? 0.12 : 1,
            }}
            transition={{ duration: 1.9, ease: [0.24, 0.88, 0.26, 1] }}
            style={{
              filter: 'drop-shadow(8px 0px 14px rgba(74, 44, 42, 0.2))',
            }}
          >
            <div
              className="parchment-paper paper-grain relative h-full w-full overflow-hidden"
              style={{ clipPath: 'url(#scallop-left-flap)' }}
            >
              <EnvelopeFloralPatternSVG idSuffix="left" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#C9B09A]/25 to-transparent" />
            </div>
          </motion.div>

          {/* RIGHT ROUNDED SCALLOPED GATEFOLD FLAP */}
          <motion.div
            className="absolute inset-y-0 right-0 z-20 w-[56%] origin-right will-change-transform"
            animate={{
              x: isOpening ? '98%' : '0%',
              rotateY: isOpening ? 24 : 0,
              opacity: isOpening ? 0.12 : 1,
            }}
            transition={{ duration: 1.9, ease: [0.24, 0.88, 0.26, 1] }}
            style={{
              filter: 'drop-shadow(-8px 0px 14px rgba(74, 44, 42, 0.2))',
            }}
          >
            <div
              className="parchment-paper paper-grain relative h-full w-full overflow-hidden"
              style={{ clipPath: 'url(#scallop-right-flap)' }}
            >
              <EnvelopeFloralPatternSVG idSuffix="right" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#C9B09A]/25 to-transparent" />
            </div>
          </motion.div>

          {/* UPPER CALLIGRAPHIC HEADER (Feather-soft parchment mist, NO boxy card!) */}
          <AnimatePresence>
            {!isOpening && (
              <motion.div
                className="pointer-events-none absolute inset-x-4 top-[7%] z-30 flex flex-col items-center text-center"
                exit={{ opacity: 0, y: -14, transition: { duration: 0.65 } }}
              >
                <div
                  className="px-4 py-4"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(250, 243, 234, 0.92) 0%, rgba(250, 243, 234, 0.72) 58%, transparent 100%)',
                  }}
                >
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic-calligraphy text-[1.6rem] leading-relaxed text-[#6B1D24] drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)] sm:text-[1.85rem]"
                  >
                    {INVITATION_CONTENT.opening.bismillahArabic}
                  </p>
                  <p className="font-serif-invitation mt-1 text-xs tracking-[0.14em] text-[#5F413D] sm:text-[13px]">
                    {INVITATION_CONTENT.opening.bismillahTranslit}
                  </p>
                  <OrnamentalDivider width={135} />
                  <p className="font-script-flourish mt-0.5 text-[1.85rem] leading-tight text-[#541419] sm:text-[2.1rem]">
                    {INVITATION_CONTENT.opening.cordialLine}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* IVORY CHIFFON RIBBON BAND & SOFT DRAPED TAILS */}
          <div className="pointer-events-none absolute inset-x-0 top-[52%] z-30 -translate-y-1/2">
            {/* Draped silk ribbon tails hanging below wax seal */}
            <motion.div
              className="absolute left-1/2 top-4 flex -translate-x-1/2 gap-3.5"
              animate={{
                opacity: isUnsealing ? 0 : 0.94,
                y: isUnsealing ? 28 : 0,
                scaleY: isUnsealing ? 0.65 : 1,
              }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="silk-ribbon h-28 w-7 origin-top -rotate-[12deg] opacity-90 sm:h-32 sm:w-8"
                style={{ clipPath: 'polygon(0 0, 100% 0, 86% 100%, 42% 91%, 0 100%)' }}
              />
              <div
                className="silk-ribbon h-32 w-7 origin-top rotate-[9deg] opacity-95 sm:h-36 sm:w-8"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 54% 89%, 10% 100%)' }}
              />
            </motion.div>

            {/* Left ribbon strap */}
            <motion.div
              className="silk-ribbon absolute left-0 top-0 h-11 w-[52%] origin-left sm:h-12"
              animate={{
                x: isUnsealing ? '-106%' : '0%',
                opacity: isUnsealing ? 0 : 1,
              }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.25, 0.9, 0.28, 1] }}
            />
            {/* Right ribbon strap */}
            <motion.div
              className="silk-ribbon absolute right-0 top-0 h-11 w-[52%] origin-right sm:h-12"
              animate={{
                x: isUnsealing ? '106%' : '0%',
                opacity: isUnsealing ? 0 : 1,
              }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.25, 0.9, 0.28, 1] }}
            />

            {/* DUSTY ROSE WAX SEAL */}
            <div className="relative mx-auto flex h-12 items-center justify-center">
              <motion.div
                className="wax-seal-disc relative flex h-22 w-22 items-center justify-center rounded-full sm:h-24 sm:w-24"
                style={{
                  borderRadius: '51% 49% 52% 48% / 49% 52% 48% 51%',
                }}
                whileHover={phase === 'sealed' ? { scale: 1.05 } : undefined}
                whileTap={phase === 'sealed' ? { scale: 0.96 } : undefined}
                animate={
                  isUnsealing
                    ? {
                        scale: [1, 1.14, 0.35],
                        opacity: [1, 0.85, 0],
                        rotate: [0, 8, -14],
                      }
                    : {
                        boxShadow: [
                          '0 10px 26px rgba(107, 29, 36, 0.25)',
                          '0 14px 34px rgba(184, 148, 95, 0.38)',
                          '0 10px 26px rgba(107, 29, 36, 0.25)',
                        ],
                      }
                }
                transition={
                  isUnsealing
                    ? { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <WaxSealRoseEmblem />
              </motion.div>
            </div>
          </div>

          {/* BOTTOM ELEGANT UNBOXED TAP PROMPT */}
          <AnimatePresence>
            {phase === 'sealed' && (
              <motion.div
                className="pointer-events-none absolute inset-x-0 bottom-7 z-30 flex flex-col items-center justify-center"
                exit={{ opacity: 0, y: 12, transition: { duration: 0.5 } }}
              >
                <motion.div
                  className="px-6 py-2 text-center"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(250, 243, 234, 0.9) 0%, rgba(250, 243, 234, 0.65) 60%, transparent 100%)',
                  }}
                  animate={{ y: [0, -3, 0], opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <p className="font-serif-crest text-[11px] font-medium tracking-[0.26em] text-[#541419] uppercase sm:text-xs">
                    {INVITATION_CONTENT.opening.tapPrompt}
                  </p>
                  <div className="mx-auto mt-1.5 h-px w-20 bg-gradient-to-r from-transparent via-[#B8945F] to-transparent" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.section>
  );
}
