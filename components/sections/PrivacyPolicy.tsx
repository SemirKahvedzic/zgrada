'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n/context';
import { privacy } from '@/lib/data/privacy';
import { site } from '@/lib/data/site';
import { Icon } from '@/components/ui/Icon';

export function PrivacyPolicy() {
  const { locale, t } = useI18n();
  const content = privacy[locale];
  const [consentReady, setConsentReady] = useState(false);

  // Same guard as CookieSettingsLink: the banner is loaded through GTM and may
  // never arrive, so the button appears only once it announces itself.
  useEffect(() => {
    if (typeof window.elleCookiePreferences === 'function') {
      setConsentReady(true);
      return;
    }
    const onReady = () => setConsentReady(true);
    window.addEventListener('elle:consentready', onReady);
    return () => window.removeEventListener('elle:consentready', onReady);
  }, []);

  return (
    <section className="pt-32 pb-24 sm:pt-40">
      {/* container-x carries max-w-content; the reading column is narrower. */}
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <a
            href="/"
            className="link-underline mb-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted transition hover:text-gold"
          >
            <Icon name="arrow-right" size={14} className="rotate-180" />
            {t.nav.home}
          </a>

          <h1 className="font-display text-3xl font-semibold sm:text-4xl">{content.title}</h1>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">{content.updated}</p>

          <div className="mt-8 space-y-4">
            {content.intro.map((p, i) => (
              <p key={i} className="leading-relaxed text-muted">{p}</p>
            ))}
          </div>

          <div className="mt-14 space-y-12">
            {content.blocks.map((block) => (
              <div key={block.heading}>
                <h2 className="font-display text-xl font-semibold sm:text-2xl">{block.heading}</h2>

                {block.paragraphs?.map((p, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-muted">{p}</p>
                ))}

                {block.list && (
                  <ul className="mt-4 space-y-2">
                    {block.list.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-muted">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {block.table && (
                  <div className="surface mt-5 overflow-x-auto rounded-2xl border">
                    <table className="w-full min-w-[560px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-hair text-xs uppercase tracking-wider text-muted">
                          {block.table.head.map((h) => (
                            <th key={h} className="p-4 font-medium">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.table.rows.map((row) => (
                          <tr key={row[0]} className="border-b border-hair align-top last:border-0">
                            {row.map((cell, i) => (
                              <td key={i} className={i === 0 ? 'p-4 font-medium' : 'p-4 text-muted'}>
                                {i === 0 ? <code className="text-xs">{cell}</code> : cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-hair pt-10 sm:flex-row sm:items-center">
            {consentReady && (
              <button
                type="button"
                onClick={() => window.elleCookiePreferences?.()}
                className="btn-ghost w-fit px-6 py-3 text-xs"
              >
                {content.cookieButton}
              </button>
            )}
            <a
              href={`mailto:${site.email}`}
              className="link-underline w-fit text-sm text-muted transition hover:text-gold sm:ml-auto"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
