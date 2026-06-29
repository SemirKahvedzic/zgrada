import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';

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

// On serverless hosts (e.g. Netlify) the project dir is read-only; ELLE_DATA_DIR
// points to a writable location (e.g. /tmp/elle-data). Falls back to ./data.
const DATA_DIR = process.env.ELLE_DATA_DIR || path.join(process.cwd(), 'data');
const FILE = path.join(DATA_DIR, 'inquiries.json');

async function ensure() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(FILE);
  } catch {
    await fs.writeFile(FILE, '[]', 'utf8');
  }
}

export async function readInquiries(): Promise<Inquiry[]> {
  await ensure();
  try {
    const raw = await fs.readFile(FILE, 'utf8');
    return JSON.parse(raw) as Inquiry[];
  } catch {
    return [];
  }
}

export async function addInquiry(inq: Inquiry): Promise<void> {
  const all = await readInquiries();
  all.unshift(inq);
  await fs.writeFile(FILE, JSON.stringify(all, null, 2), 'utf8');
}
