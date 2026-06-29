import 'server-only';
import { imageSize } from 'image-size';
import { getSql, ensureSchema } from './db';
import { galleryImages as staticGallery } from '@/lib/data/gallery';
import { GalleryImage } from '@/lib/types';

export interface GalleryItem extends GalleryImage {
  id: string; // '' for static fallback items
}

export const GALLERY_CATEGORIES = [
  'exterior', 'interior', 'render', 'view', 'garage', 'common',
] as const;
export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB (stays under Vercel's 4.5 MB body limit)
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp'];

function genId(): string {
  return `img_${Date.now().toString(36)}_${Math.round(performance.now()).toString(36)}`;
}

/** Public list (metadata only). Falls back to static gallery when no DB. */
export async function listGallery(): Promise<GalleryItem[]> {
  const sql = getSql();
  if (!sql) return staticGallery.map((g) => ({ ...g, id: '' }));
  await ensureSchema();
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const rows = (await sql`
    SELECT id, width, height, category, alt FROM gallery_images
    ORDER BY sort_order ASC, created_at ASC
  `) as any[];
  if (rows.length === 0) return staticGallery.map((g) => ({ ...g, id: '' }));
  return rows.map((r) => ({
    id: r.id,
    src: `/api/gallery/${r.id}`,
    width: r.width,
    height: r.height,
    category: r.category,
    alt: r.alt,
  }));
}

/** Raw image bytes for serving. */
export async function getGalleryImage(id: string): Promise<{ buffer: Buffer; mime: string } | null> {
  const sql = getSql();
  if (!sql) return null;
  await ensureSchema();
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const rows = (await sql`SELECT data, mime FROM gallery_images WHERE id = ${id}`) as any[];
  if (rows.length === 0) return null;
  return { buffer: Buffer.from(rows[0].data, 'base64'), mime: rows[0].mime };
}

export async function addGalleryImage(input: {
  buffer: Buffer;
  mime: string;
  category: string;
  alt: string;
}): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const sql = getSql();
  if (!sql) return { ok: false, error: 'no-db' };
  if (!ALLOWED_MIME.includes(input.mime)) return { ok: false, error: 'invalid-type' };
  if (input.buffer.length > MAX_BYTES) return { ok: false, error: 'too-large' };

  let width = 1600;
  let height = 1200;
  try {
    const dim = imageSize(input.buffer);
    if (dim.width && dim.height) {
      width = dim.width;
      height = dim.height;
    }
  } catch {
    /* keep defaults */
  }

  await ensureSchema();
  const id = genId();
  const category = GALLERY_CATEGORIES.includes(input.category as GalleryCategory)
    ? input.category
    : 'exterior';
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const maxRows = (await sql`SELECT COALESCE(MAX(sort_order), 0) AS m FROM gallery_images`) as any[];
  const sortOrder = (maxRows[0]?.m ?? 0) + 1;

  await sql`
    INSERT INTO gallery_images (id, data, mime, width, height, category, alt, sort_order)
    VALUES (${id}, ${input.buffer.toString('base64')}, ${input.mime}, ${width}, ${height},
            ${category}, ${input.alt.slice(0, 200)}, ${sortOrder})
  `;
  return { ok: true, id };
}

export async function deleteGalleryImage(id: string): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  await ensureSchema();
  await sql`DELETE FROM gallery_images WHERE id = ${id}`;
  return true;
}

/** Admin list (includes ids; never falls back to static). */
export async function listGalleryAdmin(): Promise<GalleryItem[]> {
  const sql = getSql();
  if (!sql) return [];
  await ensureSchema();
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const rows = (await sql`
    SELECT id, width, height, category, alt FROM gallery_images
    ORDER BY sort_order ASC, created_at ASC
  `) as any[];
  return rows.map((r) => ({
    id: r.id,
    src: `/api/gallery/${r.id}`,
    width: r.width,
    height: r.height,
    category: r.category,
    alt: r.alt,
  }));
}
