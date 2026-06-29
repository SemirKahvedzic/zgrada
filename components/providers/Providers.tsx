'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { I18nProvider } from '@/lib/i18n/context';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <I18nProvider>{children}</I18nProvider>
    </ThemeProvider>
  );
}
