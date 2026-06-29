import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/server/auth';
import { getMergedApartments, setOverride } from '@/lib/server/overrides';
import { ApartmentStatus } from '@/lib/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const STATUSES: ApartmentStatus[] = ['available', 'reserved', 'sold'];

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const apartments = await getMergedApartments();
  return NextResponse.json({ ok: true, apartments });
}

export async function POST(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const { id, status, price } = await req.json().catch(() => ({}));
  if (!id) return NextResponse.json({ ok: false, error: 'missing-id' }, { status: 400 });

  const override: { status?: ApartmentStatus; price?: number | null } = {};
  if (status !== undefined) {
    if (!STATUSES.includes(status)) {
      return NextResponse.json({ ok: false, error: 'invalid-status' }, { status: 400 });
    }
    override.status = status;
  }
  if (price !== undefined) {
    override.price = price === null || price === '' ? null : Number(price);
  }

  try {
    await setOverride(id, override);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'unknown-apartment' }, { status: 400 });
  }
}
