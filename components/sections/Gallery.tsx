'use client';

import { useMemo, useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { galleryImages } from '@/lib/data/gallery';
import { GalleryImage } from '@/lib/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';

const categories = ['all', 'exterior', 'interior', 'render', 'view', 'garage'] as const;

export function Gallery() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<(typeof categories)[number]>('all');
  const [index, setIndex] = useState<number | null>(null);
  const [all, setAll] = useState<GalleryImage[]>(galleryImages);

  // Load gallery managed from the admin panel (static data as instant fallback).
  useEffect(() => {
    let active = true;
    fetch('/api/gallery')
      .then((r) => r.json())
      .then((res) => {
        if (active && res?.ok && Array.isArray(res.images) && res.images.length) {
          setAll(res.images);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const PAGE = 10;
  const [visible, setVisible] = useState(PAGE);

  const images = useMemo(
    () => (filter === 'all' ? all : all.filter((i) => i.category === filter)),
    [filter, all]
  );

  // Reset paging when the filter (or dataset) changes.
  useEffect(() => {
    setVisible(PAGE);
  }, [filter, all]);

  const shown = useMemo(() => images.slice(0, visible), [images, visible]);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(() => setIndex((i) => (i === null ? i : (i + 1) % images.length)), [images.length]);
  const prev = useCallback(() => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, close, next, prev]);

  const active: GalleryImage | null = index !== null ? images[index] : null;

  return (
    <section id="gallery" className="scroll-mt-24 bg-[var(--bg-soft)] py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} lead={t.gallery.lead} />

        <Reveal direction="fade" className="mt-10">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition ${
                  filter === c
                    ? 'bg-gold text-ink'
                    : 'surface border border-hair text-muted hover:text-current'
                }`}
              >
                {t.gallery.filters[c]}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="masonry mt-10">
          {shown.map((img, i) => (
            <motion.button
              key={img.src + i}
              layout
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative block w-full overflow-hidden rounded-2xl"
              aria-label={`${t.gallery.open} — ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
                unoptimized={img.src.startsWith('/api/')}
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="flex w-full items-center justify-between p-4 text-cream">
                  <span className="text-sm font-medium">{img.alt}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink">
                    <Icon name="plus" size={18} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {images.length > visible && (
          <div className="mt-10 flex justify-center">
            <button onClick={() => setVisible((v) => v + PAGE)} className="btn-ghost border-mute text-sm">
              {t.gallery.seeMore}
              <Icon name="chevron-down" size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-ink/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button onClick={close} aria-label={t.common.close} className="absolute right-5 top-5 z-20 grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream transition hover:bg-cream hover:text-ink">
              <Icon name="close" size={20} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="absolute left-3 z-20 grid h-12 w-12 place-items-center rounded-full border border-cream/25 text-cream transition hover:bg-cream hover:text-ink sm:left-6">
              <Icon name="arrow-right" size={22} className="rotate-180" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="absolute right-3 z-20 grid h-12 w-12 place-items-center rounded-full border border-cream/25 text-cream transition hover:bg-cream hover:text-ink sm:right-6">
              <Icon name="arrow-right" size={22} />
            </button>
            <motion.div
              key={active.src}
              className="relative max-h-[85vh] w-full max-w-5xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="mx-auto max-h-[85vh] w-auto rounded-xl object-contain"
                priority
                unoptimized={active.src.startsWith('/api/')}
              />
              <p className="mt-3 text-center text-sm text-cream/80">{active.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
