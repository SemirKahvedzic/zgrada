'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { apartments as allApartments } from '@/lib/data/apartments';
import { Apartment, ApartmentStatus } from '@/lib/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, StaggerGroup, itemVariants } from '@/components/ui/Reveal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PriceTag } from '@/components/ui/PriceTag';
import { Icon } from '@/components/ui/Icon';
import { ApartmentDetail } from './ApartmentDetail';

type Filter = 'all' | ApartmentStatus;
const filters: Filter[] = ['all', 'available', 'reserved', 'sold'];

export function Apartments() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<Apartment | null>(null);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Apartment[]>(allApartments);

  // Reflect live availability/price set in the admin panel (static data as instant fallback).
  useEffect(() => {
    let active = true;
    fetch('/api/apartments')
      .then((r) => r.json())
      .then((res) => {
        if (active && res?.ok && Array.isArray(res.apartments)) setData(res.apartments);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const list = useMemo(
    () => (filter === 'all' ? data : data.filter((a) => a.status === filter)),
    [filter, data]
  );

  const openDetail = (a: Apartment) => {
    setSelected(a);
    setOpen(true);
  };

  const filterLabel = (f: Filter) => (f === 'all' ? t.apartments.filterAll : t.apartments[f]);

  return (
    <section id="apartments" className="container-x scroll-mt-24 py-24 sm:py-32">
      <SectionHeading eyebrow={t.apartments.eyebrow} title={t.apartments.title} lead={t.apartments.lead} />

      <Reveal direction="fade" className="mt-10 flex justify-center">
        <div className="flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                filter === f ? 'bg-gold text-ink' : 'surface border border-hair text-muted hover:text-current'
              }`}
            >
              {filterLabel(f)}
            </button>
          ))}
        </div>
      </Reveal>

      <StaggerGroup key={filter} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => {
          const floorLabel = a.floor === 0 ? t.apartments.ground : `${a.floor}.`;
          return (
            <motion.button
              key={a.id}
              variants={itemVariants}
              onClick={() => openDetail(a)}
              className="surface group flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={a.images[0]}
                  alt={`${t.apartments.number} ${a.number}`}
                  width={1600}
                  height={1100}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                  unoptimized={a.images[0]?.startsWith('/api/')}
                />
                <div className="absolute left-3 top-3"><StatusBadge status={a.status} /></div>
                <div className="absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-cream backdrop-blur-sm">
                  Tip {a.type}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-xl font-semibold">
                    {t.apartments.number} {a.number}
                  </h3>
                  <span className="font-display text-xl font-semibold text-gold">{a.area} m²</span>
                </div>

                <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="surface rounded-lg border border-hair py-2">
                    <dt className="text-muted">{t.apartments.rooms}</dt>
                    <dd className="mt-0.5 font-semibold">{a.rooms}</dd>
                  </div>
                  <div className="surface rounded-lg border border-hair py-2">
                    <dt className="text-muted">{t.apartments.floor}</dt>
                    <dd className="mt-0.5 font-semibold">{floorLabel}</dd>
                  </div>
                  <div className="surface rounded-lg border border-hair py-2">
                    <dt className="text-muted">{t.apartments.orientation}</dt>
                    <dd className="mt-0.5 font-semibold">{t.apartments.orientations[a.orientation]}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center justify-between border-t border-hair pt-4">
                  <span><PriceTag eur={a.price} km={a.priceKm} variant="card" /></span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition group-hover:gap-2.5">
                    {t.apartments.details}
                    <Icon name="arrow-right" size={16} />
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </StaggerGroup>

      <ApartmentDetail apartment={selected} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
