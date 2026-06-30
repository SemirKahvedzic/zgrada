import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { apartments as baseApartments } from '@/lib/data/apartments';
import { Apartment, ApartmentStatus } from '@/lib/types';
import { getSql, ensureSchema } from './db';
import { getApartmentImagesMap } from './apartmentImages';
import { priceFromPerM2Km, KM_PER_EUR } from '@/lib/pricing';

export interface ApartmentOverride {
  status?: ApartmentStatus;
  pricePerM2Km?: number | null;
  priceKmManual?: number | null;
  price?: number | null;
  priceKm?: number | null;
  area?: number;
  floor?: number;
  type?: 'A' | 'B';
}

interface StoredOverride {
  status?: ApartmentStatus;
  pricePerM2Km?: number | null; // KM/m² incl. PDV; when set, drives total (null = cleared)
  priceKmManual?: number | null; // manual KM total — overrides the computed one (rounding)
  price?: number | null; // null = explicitly empty (hidden)
  priceKm?: number | null; // null = explicitly empty (hidden)
  area?: number;
  floor?: number;
  type?: 'A' | 'B';
}

// ── JSON file fallback ───────────────────────────────────────────────────────

const DATA_DIR = process.env.ELLE_DATA_DIR || path.join(process.cwd(), 'data');
const FILE = path.join(DATA_DIR, 'overrides.json');

async function readFileOverrides(): Promise<Record<string, StoredOverride>> {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch {
    return {};
  }
}

async function writeFileOverrides(data: Record<string, StoredOverride>) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(data, null, 2), 'utf8');
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function applyOverride(a: Apartment, o?: StoredOverride): Apartment {
  if (!o) return a;
  const area = o.area ?? a.area;
  const merged: Apartment = {
    ...a,
    status: o.status ?? a.status,
    area,
    floor: o.floor ?? a.floor,
    type: o.type ?? a.type,
  };

  // Price/m² (PDV-inclusive KM) drives the total when set; otherwise fall back
  // to the manually-entered EUR/KM totals (override → base).
  const perM2 = o.pricePerM2Km === null ? undefined : o.pricePerM2Km ?? a.pricePerM2Km;
  let km: number | undefined;
  let eur: number | undefined;
  if (typeof perM2 === 'number' && perM2 > 0) {
    ({ km, eur } = priceFromPerM2Km(perM2, area));
    merged.pricePerM2Km = perM2;
  } else {
    merged.pricePerM2Km = undefined;
    km = o.priceKm === null ? undefined : o.priceKm ?? a.priceKm;
    eur = o.price === null ? undefined : o.price ?? a.price;
  }

  // A manual KM total (rounding/correction) overrides the computed one; EUR is
  // re-derived from it so KM stays the source of truth.
  if (typeof o.priceKmManual === 'number') {
    km = o.priceKmManual;
    eur = Math.round(o.priceKmManual / KM_PER_EUR);
  }

  merged.priceKm = km;
  merged.price = eur;
  return merged;
}

// ── Public API ───────────────────────────────────────────────────────────────

/** Public apartment list with admin overrides applied. */
export async function getMergedApartments(): Promise<Apartment[]> {
  const sql = getSql();
  if (sql) {
    await ensureSchema();
    const rows = await sql`SELECT id, status, price, price_km, price_per_m2_km, price_km_manual, area, floor, type FROM apartment_overrides`;
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    const map = new Map<string, StoredOverride>((rows as any[]).map((r) => [r.id, {
      status: r.status ?? undefined,
      pricePerM2Km: r.price_per_m2_km,
      priceKmManual: r.price_km_manual,
      price: r.price,
      priceKm: r.price_km,
      area: r.area ?? undefined,
      floor: r.floor ?? undefined,
      type: r.type ?? undefined,
    }]));
    const imagesMap = await getApartmentImagesMap();
    return baseApartments.map((a) => {
      const merged = applyOverride(a, map.get(a.id));
      const imgs = imagesMap.get(a.id);
      return imgs && imgs.length ? { ...merged, images: imgs } : merged;
    });
  }
  const overrides = await readFileOverrides();
  return baseApartments.map((a) => applyOverride(a, overrides[a.id]));
}

export async function setOverride(id: string, override: ApartmentOverride): Promise<void> {
  const base = baseApartments.find((a) => a.id === id);
  if (!base) throw new Error('unknown-apartment');

  const sql = getSql();
  if (sql) {
    await ensureSchema();
    const existing = (await sql`SELECT status, price, price_km, price_per_m2_km, price_km_manual, area, floor, type FROM apartment_overrides WHERE id = ${id}`) as any[];
    const prev = existing[0];
    const status = override.status ?? prev?.status ?? base.status;
    // price: explicit value wins (null = empty/hidden); else keep prior override; else seed from base
    const price =
      override.price !== undefined
        ? override.price === null
          ? null
          : Number(override.price)
        : prev
        ? prev.price
        : base.price ?? null;
    const priceKm =
      override.priceKm !== undefined
        ? override.priceKm === null
          ? null
          : Number(override.priceKm)
        : prev
        ? prev.price_km
        : base.priceKm ?? null;
    // price/m² (PDV-inclusive KM): explicit value wins (null = cleared); else keep prior.
    const pricePerM2Km =
      override.pricePerM2Km !== undefined
        ? override.pricePerM2Km === null
          ? null
          : Number(override.pricePerM2Km)
        : prev
        ? prev.price_per_m2_km
        : null;
    // Manual KM total: explicit value wins; editing price/m² resets it to auto.
    const priceKmManual =
      override.priceKmManual !== undefined
        ? override.priceKmManual === null
          ? null
          : Number(override.priceKmManual)
        : override.pricePerM2Km !== undefined
        ? null
        : prev
        ? prev.price_km_manual
        : null;
    const area = override.area ?? prev?.area ?? base.area;
    const floor = override.floor ?? prev?.floor ?? base.floor;
    const type = override.type ?? prev?.type ?? base.type;
    await sql`
      INSERT INTO apartment_overrides (id, status, price, price_km, price_per_m2_km, price_km_manual, area, floor, type, updated_at)
      VALUES (${id}, ${status}, ${price}, ${priceKm}, ${pricePerM2Km}, ${priceKmManual}, ${area}, ${floor}, ${type}, now())
      ON CONFLICT (id) DO UPDATE SET
        status = ${status}, price = ${price}, price_km = ${priceKm}, price_per_m2_km = ${pricePerM2Km}, price_km_manual = ${priceKmManual}, area = ${area}, floor = ${floor}, type = ${type}, updated_at = now()
    `;
    return;
  }

  const all = await readFileOverrides();
  const merged: StoredOverride = { ...all[id], ...override };
  // Editing price/m² resets a prior manual total back to auto.
  if (override.pricePerM2Km !== undefined && override.priceKmManual === undefined) {
    merged.priceKmManual = null;
  }
  all[id] = merged;
  await writeFileOverrides(all);
}
