'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n/context';
import { Apartment } from '@/lib/types';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PriceTag } from '@/components/ui/PriceTag';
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
  const [view, setView] = useState<'photos' | 'plan'>('photos');

  useEffect(() => {
    setActive(0);
    setView('photos');
  }, [apartment?.id]);

  if (!apartment) return null;
  const a = apartment;

  const floorLabel = a.floor === 0 ? t.apartments.ground : `${a.floor}.`;
  const fmt = (n: number) => new Intl.NumberFormat('de-DE').format(n);
  const perM2Km =
    typeof a.pricePerM2Km === 'number'
      ? a.pricePerM2Km
      : typeof a.priceKm === 'number' && a.area > 0
      ? a.priceKm / a.area
      : undefined;
  const specs: { icon: IconName; label: string; value: string }[] = [
    { icon: 'ruler', label: t.apartments.area, value: `${a.area} m²` },
    { icon: 'bed', label: t.apartments.rooms, value: a.rooms },
    { icon: 'bath', label: t.apartments.bathrooms, value: String(a.bathrooms) },
    { icon: 'layers', label: t.apartments.floor, value: floorLabel },
    { icon: 'compass', label: t.apartments.orientation, value: t.apartments.orientations[a.orientation] },
    { icon: 'sparkle', label: t.apartments.terraces, value: String(a.terraces) },
    { icon: 'car', label: t.apartments.parking, value: t.apartments.parkingByArrangement },
  ];

  return (
    <Modal open={open} onClose={onClose} size="max-w-4xl" label={`${t.apartments.number} ${a.number}`}>
      {/* Media: photos / floor plan */}
      <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-t-3xl ${view === 'plan' ? 'bg-white' : 'bg-ink'}`}>
        {view === 'photos' ? (
          <Image
            src={a.images[active]}
            alt={`${t.apartments.number} ${a.number}`}
            width={1600}
            height={1000}
            sizes="(max-width: 768px) 100vw, 56rem"
            className="absolute inset-0 h-full w-full object-cover"
            unoptimized={a.images[active]?.startsWith('/api/')}
          />
        ) : (
          <a href={a.plan} target="_blank" rel="noreferrer" className="group block h-full w-full" title={t.apartments.downloadPlan}>
            <Image
              src={a.planImage}
              alt={`${t.apartments.floorplan} — ${t.apartments.number} ${a.number}`}
              width={1600}
              height={1000}
              sizes="(max-width: 768px) 100vw, 56rem"
              className="absolute inset-0 h-full w-full object-contain p-3 transition group-hover:scale-[1.02]"
            />
          </a>
        )}

        <div className="absolute left-4 top-4">
          <StatusBadge status={a.status} />
        </div>

        {view === 'photos' && a.images.length > 1 && (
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
        {/* View switch: photos / floor plan */}
        <div className="mb-5 inline-flex gap-0.5 rounded-full border border-hair p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setView('photos')}
            className={`rounded-full px-4 py-2 transition ${view === 'photos' ? 'bg-gold text-ink' : 'text-muted hover:text-current'}`}
          >
            {t.apartments.tabPhotos}
          </button>
          <button
            type="button"
            onClick={() => setView('plan')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition ${view === 'plan' ? 'bg-gold text-ink' : 'text-muted hover:text-current'}`}
          >
            <Icon name="ruler" size={14} />
            {t.apartments.floorplan}
          </button>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">{t.apartments.number} {a.number} · {t.apartments.number} tip {a.type}</p>
            <h3 className="mt-1 font-display text-3xl font-semibold">{a.area} m²</h3>
            {typeof perM2Km === 'number' && (
              <p className="mt-1 text-sm text-muted">
                {t.apartments.pricePerM2}: <span className="font-medium text-current">{fmt(Math.round(perM2Km))} KM/m²</span>
              </p>
            )}
          </div>
          {(typeof a.price === 'number' || typeof a.priceKm === 'number') && (
            <p className="text-right">
              <span className="block text-xs uppercase tracking-wider text-muted">{t.apartments.price}</span>
              <PriceTag eur={a.price} km={a.priceKm} variant="detail" />
            </p>
          )}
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
