/**
 * Initialize / verify the Neon Postgres schema.
 * Usage:  DATABASE_URL="postgres://..."  node scripts/db-init.mjs
 * (or put DATABASE_URL in .env.local and run: node --env-file=.env.local scripts/db-init.mjs)
 */
import { neon } from '@neondatabase/serverless';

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
    id          text PRIMARY KEY,
    status      text,
    price       integer,
    price_km    integer,
    area        double precision,
    floor       integer,
    type        text,
    updated_at  timestamptz NOT NULL DEFAULT now()
  )
`;
// Bring pre-existing tables up to date (idempotent).
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS price_km integer`;
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS area double precision`;
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS floor integer`;
await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS type text`;

const tables = await sql`
  SELECT table_name FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name IN ('inquiries', 'apartment_overrides')
  ORDER BY table_name
`;
const inqCount = await sql`SELECT count(*)::int AS n FROM inquiries`;
const ovrCount = await sql`SELECT count(*)::int AS n FROM apartment_overrides`;

console.log('✓ Schema spremna. Tabele:', tables.map((t) => t.table_name).join(', '));
console.log(`  inquiries: ${inqCount[0].n} redova · apartment_overrides: ${ovrCount[0].n} redova`);
