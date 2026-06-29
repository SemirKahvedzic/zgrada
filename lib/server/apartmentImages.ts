import 'server-only';
import { imageSize } from 'image-size';
import { getSql, ensureSchema } from './db';

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB (stays under Vercel's 4.5 MB body limit)
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp'];

function genId(): string {
  return `apt_${Date.now().toString(36)}_${Math.round(performance.now()).toString(36)}`;
}

/** Map of apartmentId -> array of image URLs, applied over the static base images. */
export async function getApartmentImagesMap(): Promise<Map<string, string[]>> {
  const sql = getSql();
  const map = new Map<string, string[]>();
  if (!sql) return map;
  await ensureSchema();
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const rows = (await sql`
    SELECT id, apartment_id FROM apartment_images ORDER BY sort_order ASC, created_at ASC
  `) as any[];
  for (const r of rows) {
    const arr = map.get(r.apartment_id) ?? [];
    arr.push(`/api/apartment-images/${r.id}`);
    map.set(r.apartment_id, arr);
  }
  return map;
}

export async function listApartmentImages(
  apartmentId: string
): Promise<{ id: string; src: string }[]> {
  const sql = getSql();
  if (!sql) return [];
  await ensureSchema();
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const rows = (await sql`
    SELECT id FROM apartment_images WHERE apartment_id = ${apartmentId}
    ORDER BY sort_order ASC, created_at ASC
  `) as any[];
  return rows.map((r) => ({ id: r.id, src: `/api/apartment-images/${r.id}` }));
}

export async function getApartmentImage(
  id: string
): Promise<{ buffer: Buffer; mime: string } | null> {
  const sql = getSql();
  if (!sql) return null;
  await ensureSchema();
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const rows = (await sql`SELECT data, mime FROM apartment_images WHERE id = ${id}`) as any[];
  if (rows.length === 0) return null;
  return { buffer: Buffer.from(rows[0].data, 'base64'), mime: rows[0].mime };
}

export async function addApartmentImage(input: {
  apartmentId: string;
  buffer: Buffer;
  mime: string;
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
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const maxRows = (await sql`
    SELECT COALESCE(MAX(sort_order), 0) AS m FROM apartment_images WHERE apartment_id = ${input.apartmentId}
  `) as any[];
  const sortOrder = (maxRows[0]?.m ?? 0) + 1;

  await sql`
    INSERT INTO apartment_images (id, apartment_id, data, mime, width, height, sort_order)
    VALUES (${id}, ${input.apartmentId}, ${input.buffer.toString('base64')}, ${input.mime}, ${width}, ${height}, ${sortOrder})
  `;
  return { ok: true, id };
}

export async function deleteApartmentImage(id: string): Promise<void> {
  const sql = getSql();
  if (!sql) return;
  await ensureSchema();
  await sql`DELETE FROM apartment_images WHERE id = ${id}`;
}
