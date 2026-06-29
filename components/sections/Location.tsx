'use client';

import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { site } from '@/lib/data/site';
import { locationPoints } from '@/lib/data/content';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, StaggerGroup, itemVariants } from '@/components/ui/Reveal';
import { Icon, IconName } from '@/components/ui/Icon';

export function Location() {
  const { t } = useI18n();

  return (
    <section id="location" className="scroll-mt-24 bg-[var(--bg-soft)] py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={t.location.eyebrow} title={t.location.title} lead={t.location.lead} />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Map */}
          <Reveal direction="right" className="overflow-hidden rounded-3xl border border-hair shadow-card">
            <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full">
              <iframe
                title="ELLE Residence — Doglodi, Sarajevo"
                src={site.mapsEmbed}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          {/* Distance cards */}
          <div className="flex flex-col gap-4">
            <StaggerGroup className="grid grid-cols-2 gap-3">
              {locationPoints.map((p) => (
                <motion.div
                  key={p.key}
                  variants={itemVariants}
                  className="surface flex items-center gap-3 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/12 text-gold">
                    <Icon name={p.icon as IconName} size={22} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{t.location.points[p.key as keyof typeof t.location.points]}</p>
                    <p className="font-display text-lg font-semibold text-gold">{p.distance}</p>
                  </div>
                </motion.div>
              ))}
            </StaggerGroup>
            <Reveal delay={0.2}>
              <a href={site.mapsLink} target="_blank" rel="noreferrer" className="btn-primary w-full text-sm">
                <Icon name="map-pin" size={16} />
                {t.location.directions}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
