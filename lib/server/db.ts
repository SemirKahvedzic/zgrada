import 'server-only';
import { neon, NeonQueryFunction } from '@neondatabase/serverless';

/**
 * Neon serverless Postgres client.
 * When DATABASE_URL is set, the app persists inquiries and apartment overrides
 * to Postgres. When it is absent (e.g. local dev without a DB), callers fall
 * back to the JSON file store.
 */

let _sql: NeonQueryFunction<false, false> | null = null;

export function getSql(): NeonQueryFunction<false, false> | null {
  if (!process.env.DATABASE_URL) return null;
  if (!_sql) {
    // fetchOptions cache:'no-store' prevents Next.js from caching DB reads,
    // so admin changes are reflected immediately on the public site.
    _sql = neon(process.env.DATABASE_URL, { fetchOptions: { cache: 'no-store' } });
  }
  return _sql;
}

export const hasDb = () => !!process.env.DATABASE_URL;

let schemaPromise: Promise<void> | null = null;

/** Idempotent schema bootstrap, run once per cold start. */
export function ensureSchema(): Promise<void> {
  const sql = getSql();
  if (!sql) return Promise.resolve();
  if (!schemaPromise) {
    schemaPromise = (async () => {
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
      // Add columns to pre-existing tables (idempotent).
      await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS price_km integer`;
      await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS price_per_m2_km double precision`;
      await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS price_km_manual integer`;
      await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS area double precision`;
      await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS floor integer`;
      await sql`ALTER TABLE apartment_overrides ADD COLUMN IF NOT EXISTS type text`;
      await sql`
        CREATE TABLE IF NOT EXISTS gallery_images (
          id          text PRIMARY KEY,
          data        text NOT NULL,        -- base64-encoded image bytes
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
    })().catch((err) => {
      // reset so a later request can retry the bootstrap
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}
