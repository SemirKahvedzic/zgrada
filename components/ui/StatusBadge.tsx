'use client';

import { ApartmentStatus } from '@/lib/types';
import { useI18n } from '@/lib/i18n/context';

const styles: Record<ApartmentStatus, string> = {
  available:
    'bg-emerald-500/12 text-emerald-600 ring-emerald-500/70 dark:text-emerald-400',
  reserved:
    'bg-amber-500/12 text-amber-600 ring-amber-500/70 dark:text-amber-400',
  sold: 'bg-red-500/12 text-red-600 ring-red-500/70 dark:text-red-400',
};

const dot: Record<ApartmentStatus, string> = {
  available: 'bg-emerald-500',
  reserved: 'bg-amber-500',
  sold: 'bg-red-500',
};

export function StatusBadge({ status }: { status: ApartmentStatus }) {
  const { t } = useI18n();
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-2 ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} />
      {t.apartments[status]}
    </span>
  );
}
