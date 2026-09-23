'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { site } from '@/lib/data/site';
import { Icon } from '@/components/ui/Icon';

export function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '40%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const stats = [
    { value: site.units.total, label: t.hero.stat1 },
    { value: `${site.units.fromArea}–${site.units.toArea} m²`, label: t.hero.stat2 },
    { value: 4, label: t.hero.stat3 },
  ];

  return (
    <section id="home" ref={ref} className="relative h-[100svh] min-h-[560px] w-full overflow-hidden sm:min-h-[640px]">
      {/* Parallax background */}
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <Image
          src="/images/exterior-corner.webp"
          alt="Ella — luksuzna stambena zgrada u Doglodima, Sarajevo"
          width={1600}
          height={900}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink/90"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10 flex h-full flex-col justify-center pb-20 pt-24 text-cream sm:pb-28"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 hidden w-fit items-center gap-2 rounded-full border border-cream/25 bg-cream/5 px-3.5 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] backdrop-blur-sm sm:mb-6 sm:inline-flex sm:px-4 sm:py-2 sm:text-xs"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {t.hero.badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-4xl font-display text-[2rem] font-semibold leading-[1.08] text-balance sm:text-6xl sm:leading-[1.05] lg:text-7xl"
        >
          {t.hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-4 max-w-xl text-base text-cream/85 sm:mt-6 sm:text-xl"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center"
        >
          <a href="#contact" className="btn-primary text-sm">
            {t.hero.ctaPrimary}
            <Icon name="arrow-right" size={16} />
          </a>
          <a href="#apartments" className="btn-ghost border-cream/40 text-sm text-cream">
            {t.hero.ctaSecondary}
          </a>
        </motion.div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-9 flex max-w-lg gap-5 border-t border-cream/15 pt-6 sm:mt-14 sm:gap-8 sm:pt-7"
        >
          {stats.map((s) => (
            <div key={s.label} className="min-w-0">
              <dt className="font-display text-xl font-semibold text-gold sm:text-3xl">{s.value}</dt>
              <dd className="mt-1 text-[0.7rem] uppercase tracking-wider text-cream/70 sm:text-xs">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label={t.hero.scroll}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/70 md:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">{t.hero.scroll}</span>
        <Icon name="arrow-down" size={18} />
      </motion.a>
    </section>
  );
}
