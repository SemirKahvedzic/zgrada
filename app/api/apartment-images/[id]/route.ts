import { NextRequest, NextResponse } from 'next/server';
import { getApartmentImage } from '@/lib/server/apartmentImages';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const img = await getApartmentImage(params.id);
  if (!img) return new NextResponse('Not found', { status: 404 });
  return new NextResponse(new Uint8Array(img.buffer), {
    headers: {
      'Content-Type': img.mime,
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
