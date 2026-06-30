import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { getSql, ensureSchema } from './db';

export interface Inquiry {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  apartment: string;
  apartmentLabel: string;
  message: string;
  ip: string;
  userAgent: string;
  createdAt: string; // ISO
}

// ── Postgres (Neon) ──────────────────────────────────────────────────────────

/* eslint-disable @typescript-eslint/no-explicit-any */
function rowToInquiry(r: any): Inquiry {
  return {
    id: r.id,
    firstName: r.first_name,
    lastName: r.last_name,
    phone: r.phone,
    email: r.email,
    apartment: r.apartment ?? '',
    apartmentLabel: r.apartment_label ?? '',
    message: r.message ?? '',
    ip: r.ip ?? '',
    userAgent: r.user_agent ?? '',
    createdAt: new Date(r.created_at).toISOString(),
  };
}

// ── JSON file fallback (local dev without DATABASE_URL) ──────────────────────

const DATA_DIR = process.env.ELLE_DATA_DIR || path.join(process.cwd(), 'data');
const FILE = path.join(DATA_DIR, 'inquiries.json');

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(FILE);
  } catch {
    await fs.writeFile(FILE, '[]', 'utf8');
  }
}

async function readFileInquiries(): Promise<Inquiry[]> {
  // On read-only filesystems (e.g. Vercel without DATABASE_URL) creating the
  // file throws — degrade to an empty list instead of crashing the page.
  try {
    await ensureFile();
    return JSON.parse(await fs.readFile(FILE, 'utf8')) as Inquiry[];
  } catch {
    return [];
  }
}

// ── Public API ───────────────────────────────────────────────────────────────

export async function readInquiries(): Promise<Inquiry[]> {
  const sql = getSql();
  if (sql) {
    await ensureSchema();
    const rows = await sql`SELECT * FROM inquiries ORDER BY created_at DESC`;
    return (rows as any[]).map(rowToInquiry);
  }
  return readFileInquiries();
}

export async function addInquiry(inq: Inquiry): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema();
    await sql`
      INSERT INTO inquiries
        (id, first_name, last_name, phone, email, apartment, apartment_label, message, ip, user_agent, created_at)
      VALUES
        (${inq.id}, ${inq.firstName}, ${inq.lastName}, ${inq.phone}, ${inq.email},
         ${inq.apartment}, ${inq.apartmentLabel}, ${inq.message}, ${inq.ip}, ${inq.userAgent}, ${inq.createdAt})
      ON CONFLICT (id) DO NOTHING
    `;
    return;
  }
  const all = await readFileInquiries();
  all.unshift(inq);
  await fs.writeFile(FILE, JSON.stringify(all, null, 2), 'utf8');
}

export async function deleteInquiry(id: string): Promise<void> {
  const sql = getSql();
  if (sql) {
    await ensureSchema();
    await sql`DELETE FROM inquiries WHERE id = ${id}`;
    return;
  }
  const all = await readFileInquiries();
  await fs.writeFile(FILE, JSON.stringify(all.filter((i) => i.id !== id), null, 2), 'utf8');
}
