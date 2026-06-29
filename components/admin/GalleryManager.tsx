'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';

interface GItem {
  id: string;
  src: string;
  width: number;
  height: number;
  category: string;
  alt: string;
}

const CATEGORIES: { value: string; label: string }[] = [
  { value: 'exterior', label: 'Eksterijer' },
  { value: 'interior', label: 'Enterijer' },
  { value: 'render', label: 'Renderi' },
  { value: 'view', label: 'Pogledi' },
  { value: 'garage', label: 'Parking' },
  { value: 'common', label: 'Zajednički prostori' },
];

export function GalleryManager() {
  const [images, setImages] = useState<GItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('exterior');
  const [alt, setAlt] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/gallery').then((r) => r.json());
      if (res?.ok) setImages(res.images);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const upload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setError('Odaberite sliku.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError('Slika je prevelika (maks. 4 MB). Smanjite je prije uploada.');
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('category', category);
      fd.append('alt', alt);
      const res = await fetch('/api/admin/gallery', { method: 'POST', body: fd }).then((r) => r.json());
      if (!res?.ok) {
        setError(
          res?.error === 'too-large' ? 'Slika je prevelika (maks. 4 MB).'
          : res?.error === 'invalid-type' ? 'Dozvoljeni formati: JPG, PNG, WEBP.'
          : res?.error === 'no-db' ? 'Baza nije konfigurisana (DATABASE_URL).'
          : 'Greška pri uploadu.'
        );
        return;
      }
      setAlt('');
      if (fileRef.current) fileRef.current.value = '';
      await load();
    } catch {
      setError('Greška pri uploadu.');
    } finally {
      setUploading(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Obrisati ovu sliku iz galerije?')) return;
    setImages((prev) => prev.filter((i) => i.id !== id));
    await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  };

  return (
    <section className="mt-6">
      <h2 className="mb-4 font-display text-xl font-semibold">Galerija</h2>

      {/* Upload form */}
      <form onSubmit={upload} className="surface mb-6 flex flex-wrap items-end gap-4 rounded-2xl border p-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Slika (JPG/PNG/WEBP, maks. 4 MB)</span>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="text-sm file:mr-3 file:rounded-full file:border-0 file:bg-gold file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Kategorija</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-mute bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-1 flex-col gap-1 text-sm">
          <span className="text-muted">Opis (alt)</span>
          <input
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            placeholder="npr. ELLE Residence — pogled na fasadu"
            className="w-full rounded-lg border border-mute bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </label>
        <button type="submit" disabled={uploading} className="btn-primary px-5 py-2.5 text-sm disabled:opacity-60">
          {uploading ? 'Uploadujem…' : <><Icon name="plus" size={16} /> Dodaj sliku</>}
        </button>
      </form>
      {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

      {/* Grid */}
      {loading ? (
        <p className="text-muted">Učitavam…</p>
      ) : images.length === 0 ? (
        <div className="surface rounded-2xl border p-12 text-center text-muted">
          <Icon name="image" size={32} className="mx-auto text-gold" />
          <p className="mt-3">Nema slika u galeriji. Dodajte prvu iznad.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img) => (
            <div key={img.id} className="surface group relative overflow-hidden rounded-xl border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-center justify-between gap-2 p-2">
                <span className="truncate text-xs text-muted">{img.category}</span>
                <button
                  onClick={() => remove(img.id)}
                  aria-label="Obriši"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-red-500/12 text-red-600 transition hover:bg-red-500 hover:text-white"
                >
                  <Icon name="trash" size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
