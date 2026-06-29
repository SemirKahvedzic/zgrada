import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/server/auth';
import {
  addGalleryImage,
  deleteGalleryImage,
  listGalleryAdmin,
} from '@/lib/server/gallery';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const images = await listGalleryAdmin();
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
  const file = form.get('file');
  const category = String(form.get('category') ?? 'exterior');
  const alt = String(form.get('alt') ?? '');

  if (!(file instanceof Blob)) {
    return NextResponse.json({ ok: false, error: 'no-file' }, { status: 400 });
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  const mime = file.type || 'application/octet-stream';

  const result = await addGalleryImage({ buffer, mime, category, alt });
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
  await deleteGalleryImage(id);
  return NextResponse.json({ ok: true });
}
