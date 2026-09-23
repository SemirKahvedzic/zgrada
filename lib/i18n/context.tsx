'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from 'react';
import { Locale } from '@/lib/types';
import { getDictionary, locales } from './dictionaries';
import { readStored } from '@/lib/storage';

type Dict = ReturnType<typeof getDictionary>;

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
}

const I18nContext = createContext<I18nContextValue | null>(null);
const STORAGE_KEY = 'ella-locale';
const LEGACY_KEY = 'elle-locale';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('bs');

  useEffect(() => {
    const stored = (typeof window !== 'undefined'
      ? (readStored(STORAGE_KEY, LEGACY_KEY) as Locale | null)
      : null);
    if (stored && locales.includes(stored)) {
      setLocaleState(stored);
      return;
    }
    const nav = typeof navigator !== 'undefined' ? navigator.language.slice(0, 2) : 'bs';
    const detected = (['bs', 'hr', 'sr'].includes(nav)
      ? 'bs'
      : locales.includes(nav as Locale)
      ? (nav as Locale)
      : 'bs') as Locale;
    setLocaleState(detected);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.title = getDictionary(locale).meta.title;
    }
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, l);
      // Lets non-React widgets follow the switcher — the cookie banner is
      // loaded through GTM and listens for this (see public/cookie-consent).
      window.dispatchEvent(new CustomEvent('elle:localechange', { detail: l }));
    }
  }, []);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t: getDictionary(locale) }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
