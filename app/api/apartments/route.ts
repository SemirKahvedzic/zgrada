import { NextResponse } from 'next/server';
import { getMergedApartments } from '@/lib/server/overrides';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const apartments = await getMergedApartments();
  return NextResponse.json({ ok: true, apartments });
}
