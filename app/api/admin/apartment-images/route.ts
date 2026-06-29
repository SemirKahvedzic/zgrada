import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/server/auth';
import {
  addApartmentImage,
  deleteApartmentImage,
  listApartmentImages,
} from '@/lib/server/apartmentImages';
import { apartments as baseApartments } from '@/lib/data/apartments';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const apartment = req.nextUrl.searchParams.get('apartment');
  if (!apartment) return NextResponse.json({ ok: false, error: 'missing-apartment' }, { status: 400 });
  const images = await listApartmentImages(apartment);
  return NextResponse.json({ ok: true, images });
}

export async function POST(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid-form' }, { status: 400 });
  }
  const apartmentId = String(form.get('apartment') ?? '');
  const file = form.get('file');
  if (!baseApartments.some((a) => a.id === apartmentId)) {
    return NextResponse.json({ ok: false, error: 'unknown-apartment' }, { status: 400 });
  }
  if (!(file instanceof Blob)) {
    return NextResponse.json({ ok: false, error: 'no-file' }, { status: 400 });
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  const result = await addApartmentImage({ apartmentId, buffer, mime: file.type || '' });
  if (!result.ok) {
    return NextResponse.json(result, { status: result.error === 'no-db' ? 503 : 400 });
  }
  return NextResponse.json(result);
}

export async function DELETE(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ ok: false, error: 'missing-id' }, { status: 400 });
  await deleteApartmentImage(id);
  return NextResponse.json({ ok: true });
}
