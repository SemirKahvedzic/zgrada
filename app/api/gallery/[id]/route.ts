import { NextRequest, NextResponse } from 'next/server';
import { getGalleryImage } from '@/lib/server/gallery';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const img = await getGalleryImage(params.id);
  if (!img) return new NextResponse('Not found', { status: 404 });
  return new NextResponse(new Uint8Array(img.buffer), {
    headers: {
      'Content-Type': img.mime,
      // Image bytes never change for a given id → cache aggressively.
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
