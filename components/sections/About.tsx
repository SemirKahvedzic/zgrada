'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { features } from '@/lib/data/content';
import { Reveal, StaggerGroup, itemVariants } from '@/components/ui/Reveal';
import { Icon, IconName } from '@/components/ui/Icon';

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="container-x scroll-mt-24 py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image collage */}
        <Reveal direction="right" className="order-2 lg:order-1">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card">
              <Image
                src="/images/exterior-front.webp"
                alt="Ella — moderna arhitektura"
                width={1600}
                height={900}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="surface absolute -bottom-6 -right-4 w-44 rounded-2xl border p-5 shadow-card sm:-right-8 sm:w-52"
            >
              <p className="font-display text-3xl font-semibold text-gold">57–63 m²</p>
              <p className="mt-1 text-xs text-muted">{t.about.features.design.title}</p>
            </motion.div>
          </div>
        </Reveal>

        {/* Text */}
        <div className="order-1 flex flex-col gap-5 lg:order-2">
          <Reveal direction="fade">
            <span className="eyebrow"><span className="h-px w-6 bg-gold" />{t.about.eyebrow}</span>
          </Reveal>
          <Reveal>
            <h2 className="text-3xl font-semibold leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
              {t.about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">{t.about.lead}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="leading-relaxed text-muted">{t.about.body}</p>
          </Reveal>
        </div>
      </div>

      {/* Feature cards */}
      <StaggerGroup className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
        {features.map((f) => {
          const data = t.about.features[f.key];
          return (
            <motion.div
              key={f.key}
              variants={itemVariants}
              className="surface group rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gold/12 text-gold transition group-hover:bg-gold group-hover:text-ink">
                <Icon name={f.icon as IconName} size={24} />
              </div>
              <h3 className="font-display text-lg font-semibold">{data.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{data.desc}</p>
            </motion.div>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
