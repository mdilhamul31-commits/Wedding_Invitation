import { motion } from 'motion/react';
import { Check, Copy, RotateCcw, Share2 } from 'lucide-react';
import { useState } from 'react';
import { INVITATION_CONTENT } from '../data/invitationData';
import { DovesWithGarland, OrnamentalDivider, VintageFloralFrame } from './FloralArtwork';

interface ClosingScreenProps {
  onReplay: () => void;
}

export function ClosingScreen({ onReplay }: ClosingScreenProps) {
  const [copied, setCopied] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setShareStatus('Copy URL from your browser address bar');
      window.setTimeout(() => setShareStatus(null), 3000);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Nikah Invitation — Aniqua Saadia & Mohammad Ibrahim',
      text: 'Bismillah-ir-Rahman-ir-Raheem. You are cordially invited to the Nikah Masnoon Ceremony of Aniqua Saadia with Mohammad Ibrahim on Thursday, 24th Dec., 2026.',
      url: window.location.href,
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }
    await handleCopyLink();
  };

  return (
    <section
      id="closing-card"
      className="relative flex w-full flex-col items-center justify-center sm:px-6 sm:pb-16 sm:pt-8"
      aria-label="Closing Greeting"
    >
      {/* Closing Invitation Page Card (matching 00:50 - 00:54) */}
      <motion.div
        className="parchment-paper paper-grain relative mx-auto flex min-h-[88dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center sm:aspect-[9/16] sm:min-h-0 sm:max-w-[520px] sm:rounded-[18px] sm:border sm:border-[#D4BDAA]/85 sm:px-10 sm:shadow-[0_30px_72px_-18px_rgba(74,44,42,0.28)]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <VintageFloralFrame showFountain />

        {/* Soft golden light halo */}
        <div
          className="animate-golden-pulse pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 54% 46%, rgba(255, 248, 228, 0.5) 0%, transparent 62%)',
          }}
          aria-hidden="true"
        />

        {/* Doves crest near upper area */}
        <motion.div
          className="relative z-10 mb-4 w-full max-w-[220px] opacity-90 sm:max-w-[250px]"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 0.9, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, delay: 0.2 }}
        >
          <DovesWithGarland />
        </motion.div>

        {/* Exact Closing Greeting & Family Name */}
        <div className="relative z-10 mb-24 flex flex-col items-center px-3 sm:mb-20">
          <motion.p
            className="font-script-flourish text-[2.25rem] leading-snug text-[#5C1A1F] sm:text-[2.85rem]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {INVITATION_CONTENT.closing.greeting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.7 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            <OrnamentalDivider width={150} />
          </motion.div>

          <motion.h2
            className="font-script-flourish mt-2 px-2 text-[3.1rem] leading-[1.2] text-[#6B1D24] drop-shadow-[0_1px_1px_rgba(255,250,243,0.9)] sm:text-[3.75rem]"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.25, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {INVITATION_CONTENT.closing.familyName}
          </motion.h2>
        </div>
      </motion.div>

      {/* Subtle tactile actions below the closing invitation sheet */}
      <motion.div
        className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-4 px-4 pb-8"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 0.4 }}
      >
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b border-[#B8945F]/60 px-2 py-2 font-serif-invitation text-[15px] font-semibold text-[#541419] transition-colors hover:border-[#6B1D24] hover:text-[#6B1D24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8945F] whitespace-nowrap shrink-0"
        >
          <Share2 className="h-3.5 w-3.5 text-[#6B1D24]" />
          <span>Share</span>
        </button>

        <span className="text-[#C7AE98]" aria-hidden="true">·</span>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b border-[#B8945F]/60 px-2 py-2 font-serif-invitation text-[15px] font-semibold text-[#541419] transition-colors hover:border-[#6B1D24] hover:text-[#6B1D24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8945F] whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#6B1D24]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#7D5E52]" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        <span className="text-[#C7AE98]" aria-hidden="true">·</span>

        <button
          type="button"
          onClick={onReplay}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b border-[#B8945F]/60 px-2 py-2 font-serif-invitation text-[15px] font-semibold text-[#541419] transition-colors hover:border-[#6B1D24] hover:text-[#6B1D24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8945F] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#7D5E52]" />
          <span>Replay</span>
        </button>
      </motion.div>

      {shareStatus && (
        <p className="relative z-10 mt-1 pb-4 font-serif-invitation text-xs text-[#6E524B]" role="status">
          {shareStatus}
        </p>
      )}
    </section>
  );
}
