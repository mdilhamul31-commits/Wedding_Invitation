import { motion } from 'motion/react';
import { INVITATION_CONTENT } from '../data/invitationData';
import { OrnamentalDivider, VintageFloralFrame } from './FloralArtwork';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.0,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function VenueScheduleCard() {
  const m = INVITATION_CONTENT.main;

  return (
    <section
      id="venue-schedule"
      className="relative flex w-full flex-col items-center justify-center sm:px-6 sm:py-6"
      aria-label="Date, Time and Venue Details"
    >
      <motion.article
        className="parchment-paper paper-grain relative mx-auto flex min-h-[92dvh] w-full flex-col justify-start overflow-hidden px-9 pb-56 pt-20 text-center sm:aspect-[9/16] sm:min-h-0 sm:max-w-[520px] sm:rounded-[18px] sm:border sm:border-[#D4BDAA]/85 sm:px-12 sm:pb-60 sm:pt-24 sm:shadow-[0_30px_72px_-18px_rgba(74,44,42,0.28)]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Exact floral frame & classical bottom-left fountain from the reference video */}
        <VintageFloralFrame showFountain />

        {/* Central Date, Time & Venue Details */}
        <div className="relative z-10 mx-auto my-auto flex max-w-[360px] flex-col items-center pb-10">
          <motion.p
            className="font-script-flourish text-[2.15rem] leading-snug text-[#6B1D24] sm:text-[2.55rem]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.1}
          >
            In Sha Allah
          </motion.p>

          <OrnamentalDivider width={140} />

          {/* Date (Hijri & Gregorian) */}
          <motion.div
            className="mt-3 space-y-1"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.22}
          >
            <p className="font-serif-invitation text-[1.12rem] font-medium text-[#5A3E3A] sm:text-[1.24rem]">
              {m.dateHijri}
            </p>
            <p className="font-serif-display text-[1.35rem] font-semibold tracking-wide text-[#6B1D24] sm:text-[1.55rem]">
              {m.dateGregorian}
            </p>
          </motion.div>

          <OrnamentalDivider width={170} />

          {/* Nikah Ceremony & Masjid Address */}
          <motion.div
            className="mt-3 space-y-1"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.36}
          >
            <p className="font-serif-crest text-[11px] tracking-[0.22em] text-[#8A6758] uppercase">
              Nikah Ceremony
            </p>
            <p className="font-serif-display pt-0.5 text-[1.16rem] font-semibold text-[#541419] sm:text-[1.3rem]">
              {m.ceremonyTitle}
            </p>
            <p className="font-serif-invitation text-[1.14rem] font-semibold text-[#4A2C2A] sm:text-[1.26rem]">
              {m.ceremonyPlace}
            </p>
            <p className="font-serif-invitation pt-0.5 text-[1.02rem] text-[#5F433E] sm:text-[1.08rem]">
              {m.ceremonyAddressLine1}
            </p>
            <p className="font-serif-invitation text-[0.96rem] text-[#6E524B] italic sm:text-base">
              {m.ceremonyAddressLine2}
            </p>
          </motion.div>

          <OrnamentalDivider width={150} />

          {/* Lunch & VIP Hall Venue */}
          <motion.div
            className="mt-3 space-y-1"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.5}
          >
            <p className="font-serif-invitation text-[1.16rem] font-semibold text-[#6B1D24] sm:text-[1.28rem]">
              {m.lunchNote}
            </p>
            <p className="font-serif-display pt-1 text-[1.2rem] font-semibold text-[#4A2C2A] sm:text-[1.32rem]">
              {m.lunchVenueName}
            </p>
            <p className="font-serif-invitation text-[1.02rem] text-[#5F433E] sm:text-[1.08rem]">
              {m.lunchVenueAddress1}
            </p>
            <p className="font-serif-invitation text-[1.02rem] font-medium text-[#5F433E] sm:text-[1.08rem]">
              {m.lunchVenueAddress2}
            </p>
          </motion.div>
        </div>
      </motion.article>
    </section>
  );
}
