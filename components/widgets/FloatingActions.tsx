'use client';

import { useI18n } from '@/lib/i18n/context';
import { site } from '@/lib/data/site';
import { Icon } from '@/components/ui/Icon';

export function FloatingActions() {
  const { t } = useI18n();

  const waText = encodeURIComponent(
    'Zdravo! Zainteresovan/a sam za stanove u ELLE Residence.'
  );

  return (
    // Viber + WhatsApp — stacked bottom-right
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 lg:bottom-8 lg:right-8">
      <a
        href={`viber://chat?number=${encodeURIComponent(site.viber)}`}
        aria-label="Viber"
        className="grid h-12 w-12 place-items-center rounded-full bg-[#7360F2] text-white shadow-card transition hover:scale-105 lg:h-14 lg:w-14"
      >
        <Icon name="viber" size={26} />
      </a>
      <a
        href={`https://wa.me/${site.whatsapp}?text=${waText}`}
        target="_blank"
        rel="noreferrer"
        aria-label={t.common.whatsapp}
        className="relative grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-card transition hover:scale-105 lg:h-14 lg:w-14"
      >
        <Icon name="viber" size={26} />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      </a>
    </div>
  );
}
