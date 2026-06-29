import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { apartments as baseApartments } from '@/lib/data/apartments';
import { Apartment, ApartmentStatus } from '@/lib/types';
import { getSql, ensureSchema } from './db';
import { getApartmentImagesMap } from './apartmentImages';

export interface ApartmentOverride {
  status?: ApartmentStatus;
  price?: number | null;
  priceKm?: number | null;
  area?: number;
  floor?: number;
  type?: 'A' | 'B';
}

interface StoredOverride {
  status?: ApartmentStatus;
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
  return {
    ...a,
    status: o.status ?? a.status,
    price: o.price === null ? undefined : o.price ?? a.price,
    priceKm: o.priceKm === null ? undefined : o.priceKm ?? a.priceKm,
    area: o.area ?? a.area,
    floor: o.floor ?? a.floor,
    type: o.type ?? a.type,
  };
}

// ── Public API ───────────────────────────────────────────────────────────────

/** Public apartment list with admin overrides applied. */
export async function getMergedApartments(): Promise<Apartment[]> {
  const sql = getSql();
  if (sql) {
    await ensureSchema();
    const rows = await sql`SELECT id, status, price, price_km, area, floor, type FROM apartment_overrides`;
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    const map = new Map<string, StoredOverride>((rows as any[]).map((r) => [r.id, {
      status: r.status ?? undefined,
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
    const existing = (await sql`SELECT status, price, price_km, area, floor, type FROM apartment_overrides WHERE id = ${id}`) as any[];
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
    const area = override.area ?? prev?.area ?? base.area;
    const floor = override.floor ?? prev?.floor ?? base.floor;
    const type = override.type ?? prev?.type ?? base.type;
    await sql`
      INSERT INTO apartment_overrides (id, status, price, price_km, area, floor, type, updated_at)
      VALUES (${id}, ${status}, ${price}, ${priceKm}, ${area}, ${floor}, ${type}, now())
      ON CONFLICT (id) DO UPDATE SET
        status = ${status}, price = ${price}, price_km = ${priceKm}, area = ${area}, floor = ${floor}, type = ${type}, updated_at = now()
    `;
    return;
  }

  const all = await readFileOverrides();
  all[id] = { ...all[id], ...override };
  await writeFileOverrides(all);
}
