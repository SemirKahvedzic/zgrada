import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/server/auth';
import { readInquiries } from '@/lib/server/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const inquiries = await readInquiries();
  return NextResponse.json({ ok: true, inquiries });
}
