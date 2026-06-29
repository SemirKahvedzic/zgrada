import { NextResponse } from 'next/server';
import { listGallery } from '@/lib/server/gallery';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const images = await listGallery();
  return NextResponse.json({ ok: true, images });
}
