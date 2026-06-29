'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { faqKeys } from '@/lib/data/content';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';

export function FAQ() {
  const { t } = useI18n();
  const [open, setOpen] = useState<string | null>(faqKeys[0]);

  return (
    <section className="scroll-mt-24 bg-[var(--bg-soft)] py-24 sm:py-32">
      <div className="container-x max-w-3xl">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />

        <div className="mt-12 flex flex-col gap-3">
          {faqKeys.map((key, i) => {
            const item = t.faq.items[key];
            const isOpen = open === key;
            return (
              <Reveal key={key} delay={i * 0.05} direction="fade">
                <div className="surface overflow-hidden rounded-2xl border">
                  <button
                    onClick={() => setOpen(isOpen ? null : key)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg font-medium">{item.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0 text-gold">
                      <Icon name="chevron-down" size={22} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-5 leading-relaxed text-muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
