import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import {
  BLACKSTONEX_URL,
  CONTACT_EMAIL,
  DESK_OFFERINGS,
  SOCIAL_LINKS,
  TELEGRAM_HANDLE,
  UNIFIED_HANDLE,
} from './data/brandData';
import { Navbar } from './components/Navbar';
import { GlowCard } from './components/GlowCard';
import { SocialGlyph, StarOfDavidMark } from './components/SocialIcons';
import {
  CelestialConjunctionDivider,
  DoubleHeadedEagleMark,
  HeraldicEagleDivider,
  OuroborosMark,
  SunAndMoonMark,
} from './components/BrandSymbols';

const PORTRAIT_SRC = '/assets/aistudio/20261225_120855_440ed5ca.png';

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [portraitError, setPortraitError] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const purpleDriftY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const goldDriftY = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const portraitScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.04]);

  const handleCopyText = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API restricted
    }
  };

  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#020104] text-[#F6F2FA] selection:bg-[#3D0966]/60 selection:text-white"
    >
      {/* Top Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#2B064A] via-[#6E23B3] to-[#D99B26]"
      />

      {/* Ambient Nearly-Black Canvas with Deep Imperial Purple & Dark Gold Halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <motion.div
          style={{ y: purpleDriftY }}
          className="absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,7,100,0.34),rgba(27,4,46,0.18)_48%,transparent_72%)] blur-3xl will-change-transform"
        />
        <motion.div
          style={{ y: goldDriftY }}
          className="absolute top-[45%] -right-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(143,94,10,0.14),transparent_70%)] blur-3xl will-change-transform"
        />
        <motion.div
          style={{ y: purpleDriftY }}
          className="absolute bottom-[-140px] -left-36 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(43,6,74,0.32),transparent_70%)] blur-3xl will-change-transform"
        />
      </div>

      <Navbar />

      <main className="relative z-10">
        {/* HERO SECTION — PROFILE PICTURE AT THE TOP */}
        <section className="relative mx-auto max-w-4xl px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16">
          {/* Subtle Sun & Moon Conjunction flanking hero canvas (desktop only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-16 hidden xl:block text-[#E8B84B] animate-celestial-breathe"
          >
            <SunAndMoonMark className="h-28 w-28" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 bottom-20 hidden xl:block text-[#E8B84B] animate-celestial-breathe"
          >
            <SunAndMoonMark className="h-24 w-24" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: REVEAL_EASE }}
            className="relative"
          >
            {/* Subtle Elite Purple + Dark Gold Halo Behind Top Portrait Card */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[28px] bg-gradient-to-b from-[#3D0966]/45 via-[#1C0333]/35 to-[#9E690C]/20 opacity-85 blur-2xl"
            />

            {/* Top Hero Portrait Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-[#5B1291]/50 bg-[#08020F] shadow-[0_28px_80px_-16px_rgba(0,0,0,0.95),0_0_50px_-18px_rgba(61,9,102,0.7)]">
              <div className="relative mx-auto w-full aspect-[4/4.3] sm:aspect-[16/11] md:aspect-[16/10] max-h-[560px] overflow-hidden bg-[#040108]">
                {!portraitError ? (
                  <motion.img
                    style={{ scale: portraitScale }}
                    src={PORTRAIT_SRC}
                    alt="Kng Jehu Of Wall Street wearing a bespoke dark royal purple suit and Santa hat"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-[50%_18%] will-change-transform"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B064A] via-[#120220] to-[#020104] p-8 text-center">
                    <span className="font-display text-6xl font-extrabold text-purple-elite">
                      KJ
                    </span>
                  </div>
                )}

                {/* Deep Measured Contrast Scrim Blending Portrait Into Nearly-Black Card Base */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08020F] via-[#08020F]/55 to-transparent"
                />
              </div>

              {/* Hero Identity Overlay / Docked Anchor */}
              <div className="relative z-10 -mt-20 sm:-mt-28 px-6 pb-8 pt-2 sm:px-10 sm:pb-10 text-center">
                {/* Hebrew Motto */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: REVEAL_EASE }}
                  className="inline-flex items-center justify-center gap-2.5 text-sm text-[#F6F2FA]/90"
                >
                  <StarOfDavidMark className="h-4 w-4 text-[#D99B26]" />
                  <span dir="rtl" lang="he" className="font-medium tracking-wide">
                    יהוה הוא האלוהים
                  </span>
                </motion.div>

                {/* Website Name in Bold Creato Display */}
                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: REVEAL_EASE }}
                  className="mt-3 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white text-balance sm:text-6xl md:text-7xl"
                >
                  Kng Jehu{' '}
                  <span className="block font-extrabold text-purple-elite">
                    Of Wall Street
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.18, ease: REVEAL_EASE }}
                  className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#F6F2FA]/70"
                >
                  Forex Strategist · Prop Trading Mentor · Founder, BlackstoneX Labs
                </motion.p>

                {/* Gold Buttons Linking Outside the Page (All 8 Social Platforms) */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.22, ease: REVEAL_EASE }}
                  className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
                >
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.id === 'email' ? undefined : '_blank'}
                      rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                      aria-label={`${item.name} (${item.handle})`}
                      title={`${item.name} · ${item.handle}`}
                      className="btn-gold-external group flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
                    >
                      <SocialGlyph
                        id={item.id}
                        className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110"
                      />
                    </a>
                  ))}
                </motion.div>

                {/* Primary Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.26, ease: REVEAL_EASE }}
                  className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
                >
                  <a
                    href="#trading-desk"
                    className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-[#5B1291]/70 bg-gradient-to-r from-[#2B064A] via-[#3D0966] to-[#24043D] px-6 py-3 text-sm font-bold text-[#F6F2FA] shadow-[0_12px_36px_-10px_rgba(61,9,102,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8D42D1] hover:shadow-[0_14px_42px_-8px_rgba(91,18,145,0.95)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D42D1]"
                  >
                    <span>Learn to Trade Smarter</span>
                    <ArrowDown className="h-4 w-4 text-[#C49BFF] transition-transform duration-200 group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href={BLACKSTONEX_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-external group inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
                  >
                    <span>BlackstoneX Labs</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* HERALDIC SECTION DIVIDER — DOUBLE-HEADED EAGLE */}
        <HeraldicEagleDivider />

        {/* SECTION 01: LEARN TO TRADE SMARTER — LINK STACK */}
        <section
          id="trading-desk"
          className="relative mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16"
        >
          {/* Subtle Ouroboros circular watermark framing the trading education section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 flex justify-center sm:top-2"
          >
            <OuroborosMark className="h-[240px] w-[240px] sm:h-[310px] sm:w-[310px] text-[#E8B84B] opacity-[0.22] animate-ouroboros-slow" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: REVEAL_EASE }}
            className="relative z-10 text-center"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-[#D99B26]">
              01 · Elite Access
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Learn to Trade Smarter
            </h2>
          </motion.div>

          <div className="relative z-10 mt-10 space-y-4">
            {DESK_OFFERINGS.map((offering, idx) => {
              const isMentorship = offering.id === 'mentorship-signals';
              const cardContent = (
                <div className="relative flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
                  {/* Subtle heraldic eagle insignia inside the course/mentorship card */}
                  {isMentorship && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 sm:block"
                    >
                      <DoubleHeadedEagleMark className="h-24 w-32 text-[#E8B84B] opacity-[0.18] transition-opacity duration-300 group-hover:opacity-[0.3]" />
                    </div>
                  )}
                  <div className="relative z-10 min-w-0">
                    <p className="font-mono text-xs tracking-widest text-[#D99B26] tabular-nums">
                      {offering.index} · {offering.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#F6F2FA] sm:text-3xl">
                      {offering.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#F6F2FA]/70">
                      {offering.summary}
                    </p>
                  </div>

                  <div className="relative z-10 shrink-0">
                    {offering.external ? (
                      <span className="btn-gold-external inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold tracking-wide whitespace-nowrap">
                        <span>{offering.actionLabel}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-xl border border-[#5B1291]/60 bg-[#17032B] px-5 py-3 text-xs font-bold tracking-wide text-[#F6F2FA] transition-colors group-hover:border-[#D99B26]/70 group-hover:text-[#FFF8E7] whitespace-nowrap">
                        <span>{offering.actionLabel}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    )}
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={offering.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: REVEAL_EASE,
                  }}
                >
                    <GlowCard
                      as="a"
                      href={offering.href || BLACKSTONEX_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      featured={offering.featured}
                    >
                      {cardContent}
                    </GlowCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* CELESTIAL SECTION DIVIDER — SUN & MOON CONJUNCTION */}
        <CelestialConjunctionDivider />

        {/* SECTION 02: DIRECT SOCIALS */}
        <section
          id="channels"
          className="relative mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20"
        >
          {/* Subtle Sun & Moon background accent in empty outer right space */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 top-12 hidden xl:block text-[#E8B84B] opacity-[0.22]"
          >
            <SunAndMoonMark className="h-36 w-36" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: REVEAL_EASE }}
            className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-[#D99B26]">
                02 · Connect
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Official Channels
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleCopyText(UNIFIED_HANDLE, 'copy-handle')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#5B1291]/50 bg-[#140324] px-3.5 py-2 text-xs font-medium text-[#F6F2FA]/85 transition-colors hover:border-[#D99B26]/65 cursor-pointer"
              >
                {copiedId === 'copy-handle' ? (
                  <Check className="h-3.5 w-3.5 text-[#D99B26]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#D99B26]" />
                )}
                <span>
                  {copiedId === 'copy-handle' ? 'Copied @kngjehu' : UNIFIED_HANDLE}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleCopyText(TELEGRAM_HANDLE, 'copy-tg')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#5B1291]/50 bg-[#140324] px-3.5 py-2 text-xs font-medium text-[#F6F2FA]/85 transition-colors hover:border-[#D99B26]/65 cursor-pointer"
              >
                {copiedId === 'copy-tg' ? (
                  <Check className="h-3.5 w-3.5 text-[#D99B26]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#D99B26]" />
                )}
                <span>
                  {copiedId === 'copy-tg'
                    ? 'Copied Telegram'
                    : `Telegram ${TELEGRAM_HANDLE}`}
                </span>
              </button>
            </div>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_LINKS.map((channel, idx) => (
              <motion.div
                key={channel.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.04,
                  ease: REVEAL_EASE,
                }}
              >
                <GlowCard
                  as="a"
                  href={channel.href}
                  target={channel.id === 'email' ? undefined : '_blank'}
                  rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="h-full p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#5B1291]/55 bg-[#1B0430] text-[#D99B26] transition-colors duration-200 group-hover:border-[#D99B26]/70">
                      <SocialGlyph id={channel.id} className="h-4.5 w-4.5" />
                    </div>
                    <span className="btn-gold-external inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold">
                      <span>Open</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-sm font-bold text-white">{channel.name}</h3>
                    <p className="mt-0.5 truncate text-xs text-[#D99B26]">
                      {channel.handle}
                    </p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* QUIET MINIMAL FOOTER */}
      <footer className="relative z-10 overflow-hidden border-t border-[#5B1291]/25 bg-[#020104]">
        {/* Subtle Double-Headed Eagle footer watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <DoubleHeadedEagleMark className="h-24 w-32 text-[#E8B84B] opacity-[0.2]" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-start justify-between gap-5 px-5 py-9 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-lg font-bold text-white">
                Kng Jehu Of Wall Street
              </span>
              <span aria-hidden="true" className="text-[#D99B26]/65">
                ·
              </span>
              <span dir="rtl" lang="he" className="text-sm text-[#F6F2FA]/80">
                יהוה הוא האלוהים
              </span>
            </div>
            <p className="mt-1 text-xs text-[#F6F2FA]/45">
              © {new Date().getFullYear()} Kng Jehu. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="btn-gold-external inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a
              href={BLACKSTONEX_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-external inline-flex items-center gap-1 rounded-lg px-3.5 py-2 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <span>BlackstoneX Labs</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}
