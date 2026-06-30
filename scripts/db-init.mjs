/**
 * Initialize / verify the Neon Postgres schema.
 * Usage:  DATABASE_URL="postgres://..."  node scripts/db-init.mjs
 * (or put DATABASE_URL in .env.local and run: node --env-file=.env.local scripts/db-init.mjs)
 */
import { neon } from '@neondatabase/serverless';
import { readFileSync } from 'fs';
import { imageSize } from 'image-size';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('✗ DATABASE_URL nije postavljen. Postavi ga (Neon connection string) pa pokreni ponovo.');
  process.exit(1);
}

const sql = neon(url);

await sql`
  CREATE TABLE IF NOT EXISTS inquiries (
    id              text PRIMARY KEY,
    first_name      text NOT NULL,
    last_name       text NOT NULL,
    phone           text NOT NULL,
    email           text NOT NULL,
    apartment       text,
    apartment_label text,
    message         text,
    ip              text,
    user_agent      text,
    created_at      timestamptz NOT NULL DEFAULT now()
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS apartment_overrides (
    id              text PRIMARY KEY,
    status          text,
    price           integer,
    price_km        integer,
    price_per_m2_km double precision,
    price_km_manual integer,
    area            double precision,
    floor           integer,
    type            text,
    updated_at      timestamptz NOT NULL DEFAULT now()
  )
`;
// Bring pre-existing tables up to date (idempotent).
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS price_km integer`;
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS price_per_m2_km double precision`;
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS price_km_manual integer`;
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS area double precision`;
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS floor integer`;
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS type text`;

await sql`
  CREATE TABLE IF NOT EXISTS gallery_images (
    id          text PRIMARY KEY,
    data        text NOT NULL,
    mime        text NOT NULL,
    width       integer NOT NULL,
    height      integer NOT NULL,
    category    text NOT NULL DEFAULT 'exterior',
    alt         text NOT NULL DEFAULT '',
    sort_order  integer NOT NULL DEFAULT 0,
    created_at  timestamptz NOT NULL DEFAULT now()
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS apartment_images (
    id            text PRIMARY KEY,
    apartment_id  text NOT NULL,
    data          text NOT NULL,
    mime          text NOT NULL,
    width         integer NOT NULL,
    height        integer NOT NULL,
    sort_order    integer NOT NULL DEFAULT 0,
    created_at    timestamptz NOT NULL DEFAULT now()
  )
`;
await sql`CREATE INDEX IF NOT EXISTS apartment_images_apartment_idx ON apartment_images (apartment_id)`;

// Seed the gallery with the existing images (once), so they are manageable in admin.
const galleryCount = await sql`SELECT count(*)::int AS n FROM gallery_images`;
if (galleryCount[0].n === 0) {
  const seed = [
    { file: 'public/images/exterior-corner.webp', category: 'exterior', alt: 'ELLE Residence — pogled na ugao zgrade' },
    { file: 'public/images/exterior-front.webp', category: 'render', alt: 'ELLE Residence — prednja fasada' },
    { file: 'public/images/exterior-parking.webp', category: 'garage', alt: 'ELLE Residence — privatni parking' },
    { file: 'public/images/poster-main.webp', category: 'interior', alt: 'ELLE Residence — enterijer i atmosfera' },
    { file: 'public/images/floorplans.webp', category: 'render', alt: 'ELLE Residence — dostupne kvadrature i tlocrti' },
    { file: 'public/images/collage.webp', category: 'view', alt: 'ELLE Residence — kolekcija prostora' },
  ];
  let order = 1;
  for (const s of seed) {
    try {
      const buf = readFileSync(s.file);
      const dim = imageSize(buf);
      const id = `img_seed_${order}`;
      await sql`
        INSERT INTO gallery_images (id, data, mime, width, height, category, alt, sort_order)
        VALUES (${id}, ${buf.toString('base64')}, 'image/webp', ${dim.width}, ${dim.height}, ${s.category}, ${s.alt}, ${order})
        ON CONFLICT (id) DO NOTHING
      `;
      order += 1;
    } catch (e) {
      console.warn('  (preskočena seed slika:', s.file, '—', e.message, ')');
    }
  }
  console.log(`✓ Galerija zasijana sa ${order - 1} postojećih slika.`);
}

const tables = await sql`
  SELECT table_name FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name IN ('inquiries', 'apartment_overrides')
  ORDER BY table_name
`;
const inqCount = await sql`SELECT count(*)::int AS n FROM inquiries`;
const ovrCount = await sql`SELECT count(*)::int AS n FROM apartment_overrides`;

console.log('✓ Schema spremna. Tabele:', tables.map((t) => t.table_name).join(', '));
console.log(`  inquiries: ${inqCount[0].n} redova · apartment_overrides: ${ovrCount[0].n} redova`);
