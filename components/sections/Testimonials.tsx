'use client';

import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { testimonials } from '@/lib/data/content';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StaggerGroup, itemVariants } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';

export function Testimonials() {
  const { t } = useI18n();

  return (
    <section className="container-x scroll-mt-24 py-24 sm:py-32">
      <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />

      <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <motion.figure
            key={item.id}
            variants={itemVariants}
            className="surface flex flex-col rounded-2xl border p-7 shadow-soft"
          >
            <div className="mb-4 flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="sparkle" size={16} />
              ))}
            </div>
            <blockquote className="flex-1 text-lg leading-relaxed">
              “{t.testimonials.quotes[item.id as keyof typeof t.testimonials.quotes]}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gold/15 font-display text-sm font-semibold text-gold">
                {item.initials}
              </span>
              <span>
                <span className="block font-semibold">{item.name}</span>
                <span className="block text-sm text-muted">
                  {t.testimonials.roles[item.roleKey as keyof typeof t.testimonials.roles]}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </StaggerGroup>
    </section>
  );
}
