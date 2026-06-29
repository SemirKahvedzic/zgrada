import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { apartments as baseApartments } from '@/lib/data/apartments';
import { Apartment, ApartmentStatus } from '@/lib/types';

export interface ApartmentOverride {
  status?: ApartmentStatus;
  price?: number | null;
}

const DATA_DIR = process.env.ELLE_DATA_DIR || path.join(process.cwd(), 'data');
const FILE = path.join(DATA_DIR, 'overrides.json');

async function readOverrides(): Promise<Record<string, ApartmentOverride>> {
  try {
    const raw = await fs.readFile(FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function writeOverrides(data: Record<string, ApartmentOverride>) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(data, null, 2), 'utf8');
}

/** Public apartment list with admin overrides applied. */
export async function getMergedApartments(): Promise<Apartment[]> {
  const overrides = await readOverrides();
  return baseApartments.map((a) => {
    const o = overrides[a.id];
    if (!o) return a;
    return {
      ...a,
      status: o.status ?? a.status,
      price: o.price === null ? undefined : o.price ?? a.price,
    };
  });
}

export async function setOverride(id: string, override: ApartmentOverride) {
  if (!baseApartments.some((a) => a.id === id)) {
    throw new Error('unknown-apartment');
  }
  const all = await readOverrides();
  all[id] = { ...all[id], ...override };
  await writeOverrides(all);
}
