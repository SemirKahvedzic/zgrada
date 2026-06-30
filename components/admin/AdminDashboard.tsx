'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Apartment, ApartmentStatus } from '@/lib/types';
import type { Inquiry } from '@/lib/server/store';
import { priceFromPerM2Km, KM_PER_EUR } from '@/lib/pricing';
import { Icon } from '@/components/ui/Icon';

const fmt = (n: number) => new Intl.NumberFormat('de-DE').format(n);
import { GalleryManager } from './GalleryManager';
import { ApartmentImageManager } from './ApartmentImageManager';

type Tab = 'inquiries' | 'apartments' | 'gallery';

const statusOptions: { value: ApartmentStatus; label: string; color: string }[] = [
  { value: 'available', label: 'Dostupan', color: 'text-emerald-600' },
  { value: 'reserved', label: 'Rezervisan', color: 'text-amber-600' },
  { value: 'sold', label: 'Prodat', color: 'text-red-600' },
];

export function AdminDashboard({
  initialInquiries,
  initialApartments,
}: {
  initialInquiries: Inquiry[];
  initialApartments: Apartment[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('inquiries');
  const [inquiries, setInquiries] = useState(initialInquiries);

  const deleteInquiry = async (id: string) => {
    if (!confirm('Obrisati ovaj upit?')) return;
    setInquiries((prev) => prev.filter((q) => q.id !== id));
    await fetch(`/api/admin/inquiries?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  };
  const [apartments, setApartments] = useState(initialApartments);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [imagesFor, setImagesFor] = useState<string | null>(null);

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  };

  const updateApartment = async (
    id: string,
    patch: { status?: ApartmentStatus; pricePerM2Km?: number | null; priceKmManual?: number | null; price?: number | null; priceKm?: number | null; area?: number; floor?: number; type?: 'A' | 'B' }
  ) => {
    setApartments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const next = { ...a, ...patch } as typeof a;
        if (patch.price === null) next.price = undefined;
        if (patch.priceKm === null) next.priceKm = undefined;
        // price/m² change → reset any manual total and recompute the auto total.
        if (patch.pricePerM2Km === null) {
          next.pricePerM2Km = undefined;
          next.priceKm = undefined;
          next.price = undefined;
        } else if (patch.pricePerM2Km !== undefined) {
          next.pricePerM2Km = patch.pricePerM2Km;
        }
        if ((patch.pricePerM2Km !== undefined || patch.area !== undefined) && typeof next.pricePerM2Km === 'number' && next.pricePerM2Km > 0) {
          const { km, eur } = priceFromPerM2Km(next.pricePerM2Km, next.area);
          next.priceKm = km;
          next.price = eur;
        }
        // Manual KM total wins; EUR is derived from it.
        if (patch.priceKmManual === null) {
          if (typeof next.pricePerM2Km === 'number' && next.pricePerM2Km > 0) {
            const { km, eur } = priceFromPerM2Km(next.pricePerM2Km, next.area);
            next.priceKm = km;
            next.price = eur;
          }
        } else if (patch.priceKmManual !== undefined) {
          next.priceKm = patch.priceKmManual;
          next.price = Math.round(patch.priceKmManual / KM_PER_EUR);
        }
        return next;
      })
    );
    setSavingId(id);
    try {
      await fetch('/api/admin/apartments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...patch }),
      });
      setSavedId(id);
      setTimeout(() => setSavedId(null), 1500);
    } finally {
      setSavingId(null);
    }
  };

  const stats = [
    { label: 'Ukupno upita', value: inquiries.length },
    { label: 'Dostupno', value: apartments.filter((a) => a.status === 'available').length },
    { label: 'Rezervisano', value: apartments.filter((a) => a.status === 'reserved').length },
    { label: 'Prodato', value: apartments.filter((a) => a.status === 'sold').length },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Top bar */}
      <header className="sticky top-0 z-10 border-b border-hair bg-[var(--bg)]/90 backdrop-blur-xl">
        <div className="container-x flex items-center justify-between py-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-semibold tracking-[0.2em] text-gold">ELLE</span>
            <span className="text-xs uppercase tracking-[0.3em] text-muted">Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" className="btn-ghost border-mute px-4 py-2 text-xs">
              <Icon name="globe" size={15} /> Stranica
            </a>
            <button onClick={logout} className="btn-ghost border-mute px-4 py-2 text-xs">
              <Icon name="logout" size={15} /> Odjava
            </button>
          </div>
        </div>
      </header>

      <main className="container-x py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="surface rounded-2xl border p-5">
              <p className="font-display text-3xl font-semibold text-gold">{s.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTab('inquiries')}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${tab === 'inquiries' ? 'bg-gold text-ink' : 'surface border border-hair'}`}
          >
            Upiti ({inquiries.length})
          </button>
          <button
            onClick={() => setTab('apartments')}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${tab === 'apartments' ? 'bg-gold text-ink' : 'surface border border-hair'}`}
          >
            Stanovi ({apartments.length})
          </button>
          <button
            onClick={() => setTab('gallery')}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${tab === 'gallery' ? 'bg-gold text-ink' : 'surface border border-hair'}`}
          >
            Galerija
          </button>
        </div>

        {tab === 'inquiries' ? (
          <section className="mt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">Pristigli upiti</h2>
              <div className="flex gap-2">
                <a href="/api/admin/export?format=csv" className="btn-ghost border-mute px-4 py-2 text-xs">
                  <Icon name="download" size={15} /> CSV
                </a>
                <a href="/api/admin/export?format=xls" className="btn-primary px-4 py-2 text-xs">
                  <Icon name="table" size={15} /> Excel
                </a>
              </div>
            </div>

            {inquiries.length === 0 ? (
              <div className="surface rounded-2xl border p-12 text-center text-muted">
                <Icon name="mail" size={32} className="mx-auto text-gold" />
                <p className="mt-3">Još nema pristiglih upita.</p>
              </div>
            ) : (
              <div className="surface overflow-x-auto rounded-2xl border">
                <table className="w-full min-w-[800px] text-sm">
                  <thead>
                    <tr className="border-b border-hair text-left text-xs uppercase tracking-wider text-muted">
                      <th className="p-4 font-medium">Datum</th>
                      <th className="p-4 font-medium">Ime</th>
                      <th className="p-4 font-medium">Kontakt</th>
                      <th className="p-4 font-medium">Stan</th>
                      <th className="p-4 font-medium">Poruka</th>
                      <th className="p-4 font-medium">IP</th>
                      <th className="p-4 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((q) => (
                      <tr key={q.id} className="border-b border-hair align-top">
                        <td className="whitespace-nowrap p-4 text-muted">
                          {new Date(q.createdAt).toLocaleString('bs-BA', { dateStyle: 'short', timeStyle: 'short' })}
                        </td>
                        <td className="p-4 font-medium">{q.firstName} {q.lastName}</td>
                        <td className="p-4">
                          <a href={`tel:${q.phone}`} className="block text-gold hover:underline">{q.phone}</a>
                          <a href={`mailto:${q.email}`} className="block text-muted hover:underline">{q.email}</a>
                        </td>
                        <td className="p-4 text-muted">{q.apartmentLabel || '—'}</td>
                        <td className="max-w-xs p-4 text-muted">{q.message || '—'}</td>
                        <td className="whitespace-nowrap p-4 text-xs text-muted">{q.ip}</td>
                        <td className="p-4">
                          <button
                            onClick={() => deleteInquiry(q.id)}
                            aria-label="Obriši upit"
                            className="grid h-8 w-8 place-items-center rounded-full bg-red-500/12 text-red-600 transition hover:bg-red-500 hover:text-white"
                          >
                            <Icon name="trash" size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ) : tab === 'apartments' ? (
          <section className="mt-6">
            <h2 className="mb-4 font-display text-xl font-semibold">Upravljanje stanovima</h2>
            <div className="grid gap-3">
              {apartments.map((a) => (
                <div key={a.id} className="surface flex flex-wrap items-center gap-4 rounded-2xl border p-4">
                  <div className="min-w-[120px]">
                    <p className="font-display text-lg font-semibold">Stan {a.number}</p>
                    <p className="text-xs text-muted">Tip {a.type} · {a.area} m² · {a.floor === 0 ? 'Prizemlje' : `${a.floor}. sprat`}</p>
                  </div>

                  <label className="flex items-center gap-2 text-sm">
                    <span className="text-muted">Status:</span>
                    <select
                      value={a.status}
                      onChange={(e) => updateApartment(a.id, { status: e.target.value as ApartmentStatus })}
                      className="rounded-lg border border-mute bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      {statusOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </label>

                  <label className="flex items-center gap-2 text-sm">
                    <span className="text-muted">Tip:</span>
                    <select
                      value={a.type}
                      onChange={(e) => updateApartment(a.id, { type: e.target.value as 'A' | 'B' })}
                      className="rounded-lg border border-mute bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option value="A">A</option>
                      <option value="B">B</option>
                    </select>
                  </label>

                  <label className="flex items-center gap-2 text-sm">
                    <span className="text-muted">Kvadratura (m²):</span>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      key={`area-${a.id}-${a.area}`}
                      defaultValue={a.area}
                      onBlur={(e) => {
                        const v = e.target.value;
                        if (v !== '' && Number(v) !== a.area) updateApartment(a.id, { area: Number(v) });
                      }}
                      className="w-24 rounded-lg border border-mute bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
                    />
                  </label>

                  <label className="flex items-center gap-2 text-sm">
                    <span className="text-muted">Sprat:</span>
                    <select
                      value={a.floor}
                      onChange={(e) => updateApartment(a.id, { floor: Number(e.target.value) })}
                      className="rounded-lg border border-mute bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
                    >
                      <option value={0}>Prizemlje</option>
                      <option value={1}>1. sprat</option>
                      <option value={2}>2. sprat</option>
                      <option value={3}>3. sprat (potkrovlje)</option>
                    </select>
                  </label>

                  <label className="flex items-center gap-2 text-sm">
                    <span className="text-muted">Cijena/m² (KM, sa PDV):</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      key={`ppm2-${a.id}-${a.pricePerM2Km ?? ''}`}
                      defaultValue={a.pricePerM2Km ?? ''}
                      onBlur={(e) => {
                        const v = e.target.value;
                        updateApartment(a.id, { pricePerM2Km: v === '' ? null : Number(v) });
                      }}
                      className="w-28 rounded-lg border border-mute bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
                      placeholder="—"
                    />
                  </label>

                  <label className="flex items-center gap-2 text-sm">
                    <span className="text-muted">Ukupno (KM):</span>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      key={`tot-${a.id}-${a.priceKm ?? ''}`}
                      defaultValue={a.priceKm ?? ''}
                      onBlur={(e) => {
                        const v = e.target.value;
                        if (v === '' || Number(v) !== a.priceKm) {
                          updateApartment(a.id, { priceKmManual: v === '' ? null : Number(v) });
                        }
                      }}
                      className="w-32 rounded-lg border border-mute bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
                      placeholder="auto"
                    />
                    {typeof a.price === 'number' && <span className="text-muted">≈ {fmt(a.price)} €</span>}
                  </label>

                  <span className="ml-auto text-xs">
                    {savingId === a.id && <span className="text-muted">Spremam…</span>}
                    {savedId === a.id && <span className="inline-flex items-center gap-1 text-emerald-600"><Icon name="check" size={14} /> Spremljeno</span>}
                  </span>

                  <button
                    onClick={() => setImagesFor((cur) => (cur === a.id ? null : a.id))}
                    className={`inline-flex items-center gap-1.5 rounded-lg border border-mute px-3 py-2 text-sm transition hover:border-gold ${imagesFor === a.id ? 'bg-gold text-ink' : ''}`}
                  >
                    <Icon name="image" size={15} /> Slike
                    <Icon name="chevron-down" size={14} className={imagesFor === a.id ? 'rotate-180 transition' : 'transition'} />
                  </button>

                  {imagesFor === a.id && <ApartmentImageManager apartmentId={a.id} />}
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              Cijena se računa iz <strong>cijene po m² (KM, sa PDV-om)</strong>: ukupno = cijena/m² × kvadratura.
              Polje „Ukupno (KM)" možeš ručno prepraviti/zaokružiti — tada upisana vrijednost ima prednost (€ se
              preračunava automatski). Obriši ga da se vrati na automatski izračun. Prazna cijena/m² = cijena se ne prikazuje. Promjene se odmah primjenjuju na javnu stranicu. Slike
              galerije se dodaju/brišu u kartici „Galerija". Za dodavanje potpuno novih stanova pogledajte
              <code> lib/data/apartments.ts</code>.
            </p>
          </section>
        ) : (
          <GalleryManager />
        )}
      </main>
    </div>
  );
}
