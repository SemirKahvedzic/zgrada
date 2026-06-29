'use client';

import { useI18n } from '@/lib/i18n/context';
import { site } from '@/lib/data/site';
import { Logo } from './Logo';
import { Icon } from '@/components/ui/Icon';

const navIds = ['about', 'apartments', 'gallery', 'location', 'contact'] as const;

export function Footer() {
  const { t } = useI18n();
  const year = 2026;

  return (
    <footer className="border-t border-hair bg-[var(--bg-soft)]">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          <a href={site.projectPdf} className="btn-ghost w-fit px-5 py-2.5 text-xs" download>
            <Icon name="download" size={15} />
            {t.footer.brochure}
          </a>
          <div className="mt-2 flex gap-3">
            <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-hair transition hover:bg-gold hover:text-ink">
              <Icon name="facebook" size={18} />
            </a>
            <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-hair transition hover:bg-gold hover:text-ink">
              <Icon name="instagram" size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{t.footer.explore}</h3>
          <ul className="flex flex-col gap-3 text-sm text-muted">
            {navIds.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="link-underline transition hover:text-current">{t.nav[id]}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{t.footer.contact}</h3>
          <ul className="flex flex-col gap-3 text-sm text-muted">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-2 transition hover:text-current">
                <Icon name="phone" size={15} /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition hover:text-current">
                <Icon name="mail" size={15} /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-current">
                <Icon name="map-pin" size={15} /> {site.address.street}, {site.address.city}
              </a>
            </li>
            <li>
              <a href={`https://${site.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-current">
                <Icon name="globe" size={15} /> {site.website}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-hair">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted sm:flex-row">
          <p>© {year} {site.brand} {site.brandSuffix}. {t.footer.rights}</p>
          <p>
            {t.footer.investor}: <span className="font-semibold text-current">{site.investor}</span>
            <span className="mx-2 opacity-40">·</span>
            {t.footer.builtBy} <span className="font-semibold text-current">{site.agency}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
