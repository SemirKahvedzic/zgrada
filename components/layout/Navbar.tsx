'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { site } from '@/lib/data/site';
import { Logo } from './Logo';
import { LangThemeControls } from './LangThemeControls';
import { Icon } from '@/components/ui/Icon';

const sections = ['home', 'about', 'apartments', 'gallery', 'location', 'contact'] as const;

export function Navbar() {
  const { t } = useI18n();
  const pathname = usePathname();

  // See Footer: a bare hash only works on the page that owns the sections.
  const onHome = pathname === '/';
  const sectionHref = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Only the home page has a dark hero behind the header to sit on.
  const solid = scrolled || !onHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock the page behind the drawer. globals.css puts overflow-x on <html>, so
  // <html> is the scroller and body's overflow never propagates to the viewport
  // — locking body alone left the page scrollable under the open menu.
  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;
    const prev = { html: html.style.overflow, body: body.style.overflow, pad: body.style.paddingRight };
    const gutter = window.innerWidth - html.clientWidth;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    // Where the scrollbar takes real width, pad it back so the page doesn't jump.
    if (gutter > 0) body.style.paddingRight = `${gutter}px`;

    // iOS keeps panning the page on touch whatever overflow says, so swallow
    // any drag that isn't inside the drawer itself.
    const blockTouch = (e: TouchEvent) => {
      if (!drawerRef.current?.contains(e.target as Node)) e.preventDefault();
    };
    document.addEventListener('touchmove', blockTouch, { passive: false });

    return () => {
      html.style.overflow = prev.html;
      body.style.overflow = prev.body;
      body.style.paddingRight = prev.pad;
      document.removeEventListener('touchmove', blockTouch);
    };
  }, [open]);

  const links = sections.map((s) => ({ id: s, label: t.nav[s] }));

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'border-b border-hair bg-[var(--bg)]/80 py-3 text-[var(--fg)] backdrop-blur-xl'
          : 'py-5 text-cream'
      }`}
    >
      <nav className="container-x flex items-center justify-between gap-4">
        <Logo />

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={sectionHref(l.id)}
              className="link-underline text-sm font-medium opacity-80 transition hover:opacity-100"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LangThemeControls />
          <a href={sectionHref('contact')} className="btn-primary px-5 py-2.5 text-xs">
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <a href={sectionHref('contact')} className="btn-primary px-4 py-2 text-xs">
            {t.nav.cta}
          </a>
          <button
            onClick={() => setOpen(true)}
            aria-label={t.common.menu}
            className="grid h-10 w-10 place-items-center rounded-full border border-hair"
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </nav>
    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              ref={drawerRef}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overscroll-contain bg-cream text-ink shadow-card dark:bg-ink dark:text-cream"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-hair px-6 py-5">
                <Logo onClick={() => setOpen(false)} />
                <button
                  onClick={() => setOpen(false)}
                  aria-label={t.common.close}
                  className="grid h-10 w-10 place-items-center rounded-full border border-hair transition hover:bg-gold hover:text-ink"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>

              {/* Links */}
              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 py-6">
                {links.map((l, i) => (
                  <motion.a
                    key={l.id}
                    href={sectionHref(l.id)}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between rounded-xl px-4 py-3 text-lg font-medium transition hover:bg-faint"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.05 }}
                  >
                    {l.label}
                    <Icon
                      name="arrow-right"
                      size={16}
                      className="-translate-x-1 text-gold opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </motion.a>
                ))}
              </nav>

              {/* Footer: language/theme, phone, CTA */}
              <div className="space-y-4 border-t border-hair px-6 py-5">
                <LangThemeControls />
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2 text-sm font-medium text-muted transition hover:text-gold"
                >
                  <Icon name="phone" size={15} /> {site.phone}
                </a>
                <a href={sectionHref('contact')} onClick={() => setOpen(false)} className="btn-primary w-full">
                  {t.nav.cta}
                  <Icon name="arrow-right" size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
