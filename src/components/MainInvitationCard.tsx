import { motion } from 'motion/react';
import { INVITATION_CONTENT } from '../data/invitationData';
import { OrnamentalDivider, VintageFloralFrame } from './FloralArtwork';

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function MainInvitationCard() {
  const m = INVITATION_CONTENT.main;

  return (
    <section
      id="main-invitation"
      className="relative flex w-full flex-col items-center justify-center sm:px-6 sm:py-6"
      aria-label="Bride and Groom Invitation Card"
    >
      <motion.article
        className="parchment-paper paper-grain relative mx-auto flex min-h-[90dvh] w-full flex-col justify-start overflow-hidden px-9 pb-48 pt-20 text-center sm:aspect-[9/16] sm:min-h-0 sm:max-w-[520px] sm:rounded-[18px] sm:border sm:border-[#D4BDAA]/85 sm:px-12 sm:pb-52 sm:pt-22 sm:shadow-[0_30px_72px_-18px_rgba(74,44,42,0.28)]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Exact floral frame & classical bottom-left fountain from the reference video */}
        <VintageFloralFrame showFountain />

        {/* Central Couple & Hosts Content — compact upper spacing so S/o. Mohammad Mumtaz sits clearly above the fountain */}
        <div className="relative z-10 mx-auto flex max-w-[360px] flex-col items-center">
          {/* Top Arabic Bismillah */}
          <motion.p
            dir="rtl"
            lang="ar"
            className="font-arabic-calligraphy text-[1.55rem] leading-[1.45] text-[#6B1D24] sm:text-[1.85rem]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.08}
          >
            {m.bismillahArabic}
          </motion.p>

          {/* Parents / Hosts */}
          <motion.div
            className="mt-1.5 space-y-0"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.18}
          >
            <p className="font-serif-invitation text-[15px] font-medium tracking-wide text-[#5E3E3B] sm:text-base">
              {m.hostsTitle}
            </p>
            <p className="font-script-flourish px-2 text-[1.95rem] leading-[1.15] text-[#5C1A1F] sm:text-[2.3rem]">
              {m.hostsName}
            </p>
            <p className="font-serif-invitation text-[13px] text-[#6E524B] sm:text-sm">
              {m.hostsAddress}
            </p>
          </motion.div>

          {/* Invitation Request Lines */}
          <motion.div
            className="mt-2 space-y-0 font-serif-invitation text-[0.98rem] leading-snug text-[#4A2C2A] italic sm:text-[1.08rem]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.28}
          >
            {m.requestLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </motion.div>

          <div className="my-0.5 scale-90">
            <OrnamentalDivider width={140} />
          </div>

          {/* Bride's Name */}
          <motion.h1
            className="font-script-main mt-0.5 px-2 text-[2.95rem] leading-[1.1] text-[#6B1D24] drop-shadow-[0_1px_1px_rgba(255,250,243,0.9)] sm:text-[3.6rem]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.38}
          >
            {m.brideName}
          </motion.h1>

          {/* Connector */}
          <motion.p
            className="font-serif-invitation my-0.5 text-sm tracking-[0.18em] text-[#7A5751] italic sm:text-base"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.46}
          >
            {m.connector}
          </motion.p>

          {/* Groom's Name */}
          <motion.h2
            className="font-script-main px-2 text-[2.85rem] leading-[1.1] text-[#6B1D24] drop-shadow-[0_1px_1px_rgba(255,250,243,0.9)] sm:text-[3.5rem]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.54}
          >
            {m.groomName}
          </motion.h2>

          {/* Groom Details */}
          <motion.p
            className="font-serif-invitation mt-1 px-3 py-0.5 text-[0.98rem] font-semibold text-[#4A2C2A] sm:text-[1.08rem]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.62}
          >
            {m.groomParents}
          </motion.p>
        </div>
      </motion.article>
    </section>
  );
}
