import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/server/auth';
import { getMergedApartments, setOverride, ApartmentOverride } from '@/lib/server/overrides';
import { ApartmentStatus } from '@/lib/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const STATUSES: ApartmentStatus[] = ['available', 'reserved', 'sold'];
const TYPES = ['A', 'B'] as const;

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
  const { id, status, pricePerM2Km, priceKmManual, price, priceKm, area, floor, type } = await req.json().catch(() => ({}));
  if (!id) return NextResponse.json({ ok: false, error: 'missing-id' }, { status: 400 });

  const override: ApartmentOverride = {};
  if (pricePerM2Km !== undefined) {
    if (pricePerM2Km === null || pricePerM2Km === '') {
      override.pricePerM2Km = null;
    } else {
      const n = Number(pricePerM2Km);
      if (!Number.isFinite(n) || n <= 0 || n > 100000) {
        return NextResponse.json({ ok: false, error: 'invalid-price-per-m2' }, { status: 400 });
      }
      override.pricePerM2Km = Math.round(n * 100) / 100;
    }
  }
  if (priceKmManual !== undefined) {
    if (priceKmManual === null || priceKmManual === '') {
      override.priceKmManual = null;
    } else {
      const n = Number(priceKmManual);
      if (!Number.isFinite(n) || n <= 0 || n > 100000000) {
        return NextResponse.json({ ok: false, error: 'invalid-price' }, { status: 400 });
      }
      override.priceKmManual = Math.round(n);
    }
  }
  if (status !== undefined) {
    if (!STATUSES.includes(status)) {
      return NextResponse.json({ ok: false, error: 'invalid-status' }, { status: 400 });
    }
    override.status = status;
  }
  if (price !== undefined) {
    override.price = price === null || price === '' ? null : Number(price);
  }
  if (priceKm !== undefined) {
    override.priceKm = priceKm === null || priceKm === '' ? null : Number(priceKm);
  }
  if (area !== undefined && area !== '' && area !== null) {
    const n = Number(area);
    if (!Number.isFinite(n) || n <= 0 || n > 1000) {
      return NextResponse.json({ ok: false, error: 'invalid-area' }, { status: 400 });
    }
    override.area = Math.round(n * 100) / 100;
  }
  if (floor !== undefined && floor !== '' && floor !== null) {
    const n = Number(floor);
    if (!Number.isInteger(n) || n < 0 || n > 30) {
      return NextResponse.json({ ok: false, error: 'invalid-floor' }, { status: 400 });
    }
    override.floor = n;
  }
  if (type !== undefined) {
    if (!TYPES.includes(type)) {
      return NextResponse.json({ ok: false, error: 'invalid-type' }, { status: 400 });
    }
    override.type = type;
  }

  try {
    await setOverride(id, override);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'unknown-apartment' }, { status: 400 });
  }
}
