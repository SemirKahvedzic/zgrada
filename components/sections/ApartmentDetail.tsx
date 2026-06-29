'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n/context';
import { Apartment } from '@/lib/types';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Icon, IconName } from '@/components/ui/Icon';
import { requestApartmentInquiry } from '@/lib/events';

export function ApartmentDetail({
  apartment,
  open,
  onClose,
}: {
  apartment: Apartment | null;
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const [active, setActive] = useState(0);

  if (!apartment) return null;
  const a = apartment;

  const floorLabel = a.floor === 0 ? t.apartments.ground : `${a.floor}.`;
  const specs: { icon: IconName; label: string; value: string }[] = [
    { icon: 'ruler', label: t.apartments.area, value: `${a.area} m²` },
    { icon: 'bed', label: t.apartments.rooms, value: a.rooms },
    { icon: 'bath', label: t.apartments.bathrooms, value: String(a.bathrooms) },
    { icon: 'layers', label: t.apartments.floor, value: floorLabel },
    { icon: 'compass', label: t.apartments.orientation, value: t.apartments.orientations[a.orientation] },
    { icon: 'sparkle', label: t.apartments.terraces, value: String(a.terraces) },
    { icon: 'car', label: t.apartments.parking, value: a.parking ? '✓' : '—' },
    { icon: 'box', label: t.apartments.storage, value: a.storage ? '✓' : '—' },
  ];

  return (
    <Modal open={open} onClose={onClose} size="max-w-4xl" label={`${t.apartments.number} ${a.number}`}>
      {/* Gallery */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-3xl bg-ink">
        <Image
          src={a.images[active]}
          alt={`${t.apartments.number} ${a.number}`}
          fill
          sizes="(max-width: 768px) 100vw, 56rem"
          className="object-cover"
        />
        <div className="absolute left-4 top-4">
          <StatusBadge status={a.status} />
        </div>
        {a.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {a.images.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setActive(i)}
                aria-label={`Image ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === active ? 'w-6 bg-gold' : 'w-2 bg-cream/60'}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">{t.apartments.number} {a.number} · {t.apartments.number} tip {a.type}</p>
            <h3 className="mt-1 font-display text-3xl font-semibold">{a.area} m²</h3>
          </div>
          <p className="text-right">
            <span className="block text-xs uppercase tracking-wider text-muted">{t.apartments.price}</span>
            <span className="font-display text-2xl font-semibold text-gold">
              {a.price ? `${a.price.toLocaleString('de-DE')} €` : t.apartments.priceOnRequest}
            </span>
          </p>
        </div>

        <p className="mt-5 leading-relaxed text-muted">{t.apartments.description}</p>

        {/* Specs grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {specs.map((s) => (
            <div key={s.label} className="surface rounded-xl border p-4">
              <Icon name={s.icon} size={20} className="text-gold" />
              <p className="mt-2 text-xs uppercase tracking-wider text-muted">{s.label}</p>
              <p className="font-display text-lg font-semibold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Floorplan + actions */}
        <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <a
            href={a.plan}
            target="_blank"
            rel="noreferrer"
            download
            className="btn-ghost justify-center border-mute text-sm"
          >
            <Icon name="download" size={16} />
            {t.apartments.downloadPlan}
          </a>
          <button
            onClick={() => {
              onClose();
              requestApartmentInquiry(a.id);
            }}
            disabled={a.status === 'sold'}
            className="btn-primary justify-center text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t.apartments.interested}
            <Icon name="arrow-right" size={16} />
          </button>
        </div>

        {a.brochure && (
          <a
            href={a.brochure}
            target="_blank"
            rel="noreferrer"
            download
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-gold"
          >
            <Icon name="layers" size={15} />
            {t.apartments.buildingProject}
          </a>
        )}
      </div>
    </Modal>
  );
}
