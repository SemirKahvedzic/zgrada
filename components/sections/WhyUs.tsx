'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { features } from '@/lib/data/content';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StaggerGroup, itemVariants } from '@/components/ui/Reveal';
import { Icon, IconName } from '@/components/ui/Icon';

export function WhyUs() {
  const { t } = useI18n();

  return (
    <section className="relative scroll-mt-24 overflow-hidden py-24 text-cream sm:py-32">
      <Image
        src="/images/exterior-parking.webp"
        alt=""
        width={1600}
        height={900}
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-ink/85" />
      <div className="container-x relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center"><span className="h-px w-6 bg-gold" />{t.why.eyebrow}</span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl md:text-[2.75rem]">{t.why.title}</h2>
          <p className="mt-4 text-cream/75">{t.why.lead}</p>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {features.map((f) => {
            const data = t.about.features[f.key];
            return (
              <motion.div
                key={f.key}
                variants={itemVariants}
                className="rounded-2xl border border-cream/15 bg-cream/5 p-6 backdrop-blur-sm transition hover:border-gold/50 hover:bg-cream/10"
              >
                <Icon name={f.icon as IconName} size={28} className="text-gold" />
                <h3 className="mt-4 font-display text-lg font-semibold">{data.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">{data.desc}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
