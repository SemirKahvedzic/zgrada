'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';

interface Img {
  id: string;
  src: string;
}

export function ApartmentImageManager({ apartmentId }: { apartmentId: string }) {
  const [images, setImages] = useState<Img[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/apartment-images?apartment=${encodeURIComponent(apartmentId)}`).then((r) => r.json());
      if (res?.ok) setImages(res.images);
    } finally {
      setLoading(false);
    }
  }, [apartmentId]);

  useEffect(() => {
    load();
  }, [load]);

  const upload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setError('Slika je prevelika (maks. 4 MB).');
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('apartment', apartmentId);
      const res = await fetch('/api/admin/apartment-images', { method: 'POST', body: fd }).then((r) => r.json());
      if (!res?.ok) {
        setError(
          res?.error === 'too-large' ? 'Slika je prevelika (maks. 4 MB).'
          : res?.error === 'invalid-type' ? 'Dozvoljeni formati: JPG, PNG, WEBP.'
          : res?.error === 'no-db' ? 'Baza nije konfigurisana.'
          : 'Greška pri uploadu.'
        );
        return;
      }
      if (fileRef.current) fileRef.current.value = '';
      await load();
    } catch {
      setError('Greška pri uploadu.');
    } finally {
      setUploading(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Obrisati ovu sliku stana?')) return;
    setImages((prev) => prev.filter((i) => i.id !== id));
    await fetch(`/api/admin/apartment-images?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  };

  return (
    <div className="mt-1 w-full rounded-xl border border-hair bg-faint p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-medium">
          Slike stana {loading ? '' : `(${images.length})`}
          <span className="ml-2 text-xs font-normal text-muted">
            ako nema dodanih, prikazuju se zadane slike
          </span>
        </p>
        <form onSubmit={upload} className="flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="max-w-[200px] text-xs file:mr-2 file:rounded-full file:border-0 file:bg-gold file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-ink"
          />
          <button type="submit" disabled={uploading} className="btn-primary px-4 py-2 text-xs disabled:opacity-60">
            {uploading ? '…' : <><Icon name="plus" size={14} /> Dodaj</>}
          </button>
        </form>
      </div>
      {error && <p className="mb-2 text-xs text-red-500">{error}</p>}

      {loading ? (
        <p className="text-xs text-muted">Učitavam…</p>
      ) : images.length === 0 ? (
        <p className="text-xs text-muted">Nema dodanih slika za ovaj stan.</p>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {images.map((img) => (
            <div key={img.id} className="group relative overflow-hidden rounded-lg border border-hair">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <button
                onClick={() => remove(img.id)}
                aria-label="Obriši"
                className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-ink/70 text-cream opacity-0 transition hover:bg-red-500 group-hover:opacity-100"
              >
                <Icon name="trash" size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
