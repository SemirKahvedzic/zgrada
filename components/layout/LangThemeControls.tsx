'use client';

import { useI18n } from '@/lib/i18n/context';
import { useTheme } from '@/components/providers/ThemeProvider';
import { locales, localeNames } from '@/lib/i18n/dictionaries';
import { Icon } from '@/components/ui/Icon';

export function LangThemeControls({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();
  const { theme, toggle } = useTheme();

  return (
    <div className="flex items-center gap-1">
      <div
        className="flex items-center rounded-full border border-hair p-0.5"
        role="group"
        aria-label="Language"
      >
        {locales.map((l) => (
          <button
            key={l}
            onClick={() => setLocale(l)}
            aria-pressed={locale === l}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition ${
              locale === l ? 'bg-gold text-ink' : 'opacity-70 hover:opacity-100'
            }`}
          >
            {localeNames[l]}
          </button>
        ))}
      </div>
      <button
        onClick={toggle}
        aria-label={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
        className="grid h-9 w-9 place-items-center rounded-full border border-hair transition hover:bg-faint"
      >
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
      </button>
    </div>
  );
}
