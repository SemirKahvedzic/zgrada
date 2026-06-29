'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { site } from '@/lib/data/site';
import { Icon } from '@/components/ui/Icon';

export function FloatingActions() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waText = encodeURIComponent(
    'Zdravo! Zainteresovan/a sam za stanove u ELLE Residence.'
  );

  return (
    <>
      {/* Viber + WhatsApp — stacked bottom-right, lift above the sticky mobile CTA */}
      <div
        className={`fixed right-4 z-40 flex flex-col gap-3 transition-all duration-300 lg:bottom-8 lg:right-8 ${
          show ? 'bottom-[5.5rem]' : 'bottom-5'
        }`}
      >
        <a
          href={`viber://chat?number=${encodeURIComponent(site.viber)}`}
          aria-label="Viber"
          className="grid h-14 w-14 place-items-center rounded-full bg-[#7360F2] text-white shadow-card transition hover:scale-105"
        >
          <Icon name="viber" size={28} />
        </a>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${waText}`}
          target="_blank"
          rel="noreferrer"
          aria-label={t.common.whatsapp}
          className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-card transition hover:scale-105"
        >
          <Icon name="whatsapp" size={28} />
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
        </a>
      </div>

      {/* Sticky mobile CTA bar */}
      <AnimatePresence>
        {show && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-hair bg-[var(--bg)]/90 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden"
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          >
            <a href={site.phoneHref} className="btn-ghost flex-1 py-3 text-sm">
              <Icon name="phone" size={16} /> {t.common.callNow}
            </a>
            <a href="#contact" className="btn-primary flex-[1.4] py-3 text-sm">
              {t.nav.cta}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
