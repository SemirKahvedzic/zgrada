import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { apartments as baseApartments } from '@/lib/data/apartments';
import { Apartment, ApartmentStatus } from '@/lib/types';
import { getSql, ensureSchema } from './db';

export interface ApartmentOverride {
  status?: ApartmentStatus;
  price?: number | null;
}

interface StoredOverride {
  status?: ApartmentStatus;
  price?: number | null; // null = explicitly "on request"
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
  };
}

// ── Public API ───────────────────────────────────────────────────────────────

/** Public apartment list with admin overrides applied. */
export async function getMergedApartments(): Promise<Apartment[]> {
  const sql = getSql();
  if (sql) {
    await ensureSchema();
    const rows = await sql`SELECT id, status, price FROM apartment_overrides`;
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    const map = new Map<string, StoredOverride>((rows as any[]).map((r) => [r.id, { status: r.status ?? undefined, price: r.price }]));
    return baseApartments.map((a) => applyOverride(a, map.get(a.id)));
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
    const existing = (await sql`SELECT status, price FROM apartment_overrides WHERE id = ${id}`) as any[];
    const prev = existing[0];
    const status = override.status ?? prev?.status ?? base.status;
    // price: explicit value wins (null = on request); else keep prior override; else seed from base
    const price =
      override.price !== undefined
        ? override.price === null
          ? null
          : Number(override.price)
        : prev
        ? prev.price
        : base.price ?? null;
    await sql`
      INSERT INTO apartment_overrides (id, status, price, updated_at)
      VALUES (${id}, ${status}, ${price}, now())
      ON CONFLICT (id) DO UPDATE SET status = ${status}, price = ${price}, updated_at = now()
    `;
    return;
  }

  const all = await readFileOverrides();
  all[id] = { ...all[id], ...override };
  await writeFileOverrides(all);
}
