import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/server/auth';
import { readInquiries, deleteInquiry } from '@/lib/server/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const inquiries = await readInquiries();
  return NextResponse.json({ ok: true, inquiries });
}

export async function DELETE(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ ok: false, error: 'missing-id' }, { status: 400 });
  await deleteInquiry(id);
  return NextResponse.json({ ok: true });
}
