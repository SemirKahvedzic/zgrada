import 'server-only';
import crypto from 'crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE = 'ella_admin';
/** Pre-rebrand cookie name — cleared on login/logout so it does not linger. */
export const LEGACY_SESSION_COOKIE = 'elle_admin';

function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || 'dev-insecure-secret-change-me';
}

function sign(value: string): string {
  const h = crypto.createHmac('sha256', secret()).update(value).digest('hex');
  return `${value}.${h}`;
}

function verify(token: string): boolean {
  const idx = token.lastIndexOf('.');
  if (idx === -1) return false;
  const value = token.slice(0, idx);
  const expected = sign(value);
  try {
    return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  try {
    return crypto.timingSafeEqual(ab, bb);
  } catch {
    return false;
  }
}

// Parses ADMIN_USERS in the form "user1:pass1,user2:pass2" into pairs.
// Falls back to the single ADMIN_USERNAME/ADMIN_PASSWORD pair (default admin/admin).
function adminUsers(): Array<{ username: string; password: string }> {
  const list = (process.env.ADMIN_USERS || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const idx = entry.indexOf(':');
      if (idx === -1) return null;
      return { username: entry.slice(0, idx), password: entry.slice(idx + 1) };
    })
    .filter((u): u is { username: string; password: string } => !!u && !!u.username);

  if (list.length > 0) return list;

  return [
    {
      username: process.env.ADMIN_USERNAME || 'admin',
      password: process.env.ADMIN_PASSWORD || 'admin',
    },
  ];
}

export function checkCredentials(username: string, password: string): boolean {
  return adminUsers().some(
    (u) => safeEqual(username, u.username) && safeEqual(password, u.password),
  );
}

export function createSessionToken(): string {
  // value = issued-at timestamp in ms (string)
  return sign(`elle:${Date.now()}`);
}

export function isAuthenticated(): boolean {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return !!token && verify(token);
}
