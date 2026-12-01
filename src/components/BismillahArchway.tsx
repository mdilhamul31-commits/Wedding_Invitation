import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { INVITATION_CONTENT } from '../data/invitationData';
import { DovesWithGarland, OrnamentalDivider } from './FloralArtwork';

export function BismillahArchway({ onScrollNext }: { onScrollNext: () => void }) {
  // Smoothly crossfade from Bismillah (00:04-00:09) to Quranic pair blessing (00:10-00:19) just like the video
  const [beat, setBeat] = useState<0 | 1>(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setBeat(1);
    }, 4600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center sm:px-6 sm:py-8"
      aria-label="Bismillah Blessing"
    >
      <motion.div
        className="parchment-paper paper-grain relative mx-auto flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#F6ECE0] px-6 py-8 text-center sm:min-h-[86dvh] sm:max-w-[520px] sm:rounded-[18px] sm:border sm:border-[#D4BDAA]/85 sm:px-10 sm:py-10 sm:shadow-[0_30px_72px_-18px_rgba(74,44,42,0.28)]"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Reference Video Corinthian Columns & Floral Urns Backdrop */}
        <img
          src="/assets/bg/scene_columns.png"
          alt="Classical Corinthian floral archway"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Feather-soft center luminosity */}
        <div
          className="pointer-events-none absolute inset-x-[10%] inset-y-[18%]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(250, 243, 234, 0.92) 0%, rgba(246, 236, 224, 0.65) 62%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Animated White Doves with Rose Garland at Top Arch */}
        <motion.div
          className="relative z-10 w-full max-w-[260px] opacity-85 sm:max-w-[300px]"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 0.85, y: 0 }}
          transition={{ duration: 1.2, delay: 0.25 }}
        >
          <DovesWithGarland />
        </motion.div>

        {/* Center Staged Crossfade (Beat 0: Bismillah -> Beat 1: Quranic Pair Blessing + Both accessible) */}
        <div className="relative z-10 my-auto flex max-w-[350px] flex-col items-center py-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{
              opacity: beat === 0 ? 1 : 0.88,
              y: 0,
              scale: beat === 0 ? 1 : 0.94,
            }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic-calligraphy text-[2.1rem] leading-[1.6] text-[#6B1D24] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] sm:text-[2.55rem]"
            >
              {INVITATION_CONTENT.prelude.bismillahArabic}
            </p>
            <p className="font-serif-invitation mt-1.5 whitespace-pre-line text-[1rem] leading-relaxed text-[#5A3835] sm:text-[1.12rem]">
              {INVITATION_CONTENT.prelude.bismillahEnglish}
            </p>
          </motion.div>

          <motion.div
            className="my-5 w-full"
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <OrnamentalDivider width={160} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.25, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic-naskh text-[1.7rem] font-bold leading-relaxed text-[#4A2C2A] sm:text-[2rem]"
            >
              {INVITATION_CONTENT.prelude.quranArabic}
            </p>
            <p className="font-serif-invitation mt-1 text-xs tracking-wide text-[#7A5B52] italic sm:text-sm">
              {INVITATION_CONTENT.prelude.quranTranslation}
            </p>
            <p className="font-serif-invitation mt-4 whitespace-pre-line text-[1.05rem] leading-relaxed font-medium text-[#5C1A1F] sm:text-[1.18rem]">
              {INVITATION_CONTENT.prelude.preludeMessage}
            </p>
          </motion.div>
        </div>

        {/* Minimal Unboxed Scroll Indicator */}
        <motion.button
          type="button"
          onClick={onScrollNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.1 }}
          className="relative z-10 inline-flex min-h-[44px] cursor-pointer flex-col items-center gap-1 px-5 py-2 text-[#6B1D24] transition-colors hover:text-[#4A2C2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8945F]"
        >
          <span className="font-serif-crest text-[10px] tracking-[0.24em] uppercase sm:text-[11px]">
            Scroll to Invitation
          </span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4 text-[#B8945F]" />
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  );
}
