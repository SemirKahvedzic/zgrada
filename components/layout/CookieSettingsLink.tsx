'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n/context';

declare global {
  interface Window {
    elleCookiePreferences?: () => void;
  }
}

/**
 * Reopens the cookie preferences dialog. The consent manager is loaded through
 * GTM (public/cookie-consent), so it may never arrive — an ad blocker is
 * enough. The link therefore renders only once the manager announces itself.
 */
export function CookieSettingsLink() {
  const { t } = useI18n();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window.elleCookiePreferences === 'function') {
      setReady(true);
      return;
    }
    const onReady = () => setReady(true);
    window.addEventListener('elle:consentready', onReady);
    return () => window.removeEventListener('elle:consentready', onReady);
  }, []);

  if (!ready) return null;

  return (
    <button
      type="button"
      onClick={() => window.elleCookiePreferences?.()}
      className="link-underline font-semibold text-current transition hover:text-gold"
    >
      {t.footer.cookies}
    </button>
  );
}
