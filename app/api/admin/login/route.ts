import { NextRequest, NextResponse } from 'next/server';
import { checkCredentials, createSessionToken, LEGACY_SESSION_COOKIE, SESSION_COOKIE } from '@/lib/server/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const { username, password } = await req.json().catch(() => ({}));
  if (!checkCredentials(String(username ?? ''), String(password ?? ''))) {
    return NextResponse.json({ ok: false, error: 'invalid-credentials' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 8, // 8h
  });
  res.cookies.set(LEGACY_SESSION_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
