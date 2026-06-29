import 'server-only';
import crypto from 'crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE = 'elle_admin';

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

export function checkCredentials(username: string, password: string): boolean {
  const u = process.env.ADMIN_USERNAME || 'admin';
  const p = process.env.ADMIN_PASSWORD || 'admin';
  return username === u && password === p;
}

export function createSessionToken(): string {
  // value = issued-at timestamp in ms (string)
  return sign(`elle:${Date.now()}`);
}

export function isAuthenticated(): boolean {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return !!token && verify(token);
}
