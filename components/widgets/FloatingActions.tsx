'use client';

import { useI18n } from '@/lib/i18n/context';
import { site } from '@/lib/data/site';
import { Icon } from '@/components/ui/Icon';

/** Digits only — Viber deep links choke on spaces and on a literal "+". */
const viberDigits = site.viber.replace(/\D/g, '');
/** Documented Viber scheme: the number must arrive percent-encoded with %2B. */
const viberUrl = `viber://chat?number=%2B${viberDigits}`;

export function FloatingActions() {
  const { t } = useI18n();

  const waText = encodeURIComponent(
    'Zdravo! Zainteresovan/a sam za stanove u ELLE Residence.'
  );

  /** `viber://` has no web fallback (unlike wa.me), so a visitor without the
   *  app installed gets a silently dead link. Try the app, and if we're still
   *  on the page a moment later, send them to the contact form instead. */
  function openViber(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const startedAt = performance.now();
    window.location.href = viberUrl;
    window.setTimeout(() => {
      const stillHere = !document.hidden && performance.now() - startedAt < 2500;
      if (stillHere) {
        document
          .getElementById('contact')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 1200);
  }

  return (
    // Viber + WhatsApp — stacked bottom-right
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 lg:bottom-8 lg:right-8">
      <a
        href={viberUrl}
        onClick={openViber}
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
        <Icon name="whatsapp" size={26} />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      </a>
    </div>
  );
}
