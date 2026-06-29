import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/server/auth';
import { readInquiries, Inquiry } from '@/lib/server/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const COLUMNS: { key: keyof Inquiry; label: string }[] = [
  { key: 'createdAt', label: 'Datum/Vrijeme' },
  { key: 'firstName', label: 'Ime' },
  { key: 'lastName', label: 'Prezime' },
  { key: 'phone', label: 'Telefon' },
  { key: 'email', label: 'Email' },
  { key: 'apartmentLabel', label: 'Stan' },
  { key: 'message', label: 'Poruka' },
  { key: 'ip', label: 'IP adresa' },
];

function csvEscape(v: string): string {
  const s = String(v ?? '');
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const format = req.nextUrl.searchParams.get('format') === 'xls' ? 'xls' : 'csv';
  const data = await readInquiries();
  const date = new Date().toISOString().slice(0, 10);

  if (format === 'xls') {
    const head = COLUMNS.map((c) => `<th>${c.label}</th>`).join('');
    const rows = data
      .map(
        (r) =>
          `<tr>${COLUMNS.map((c) => `<td>${String(r[c.key] ?? '').replace(/</g, '&lt;')}</td>`).join('')}</tr>`
      )
      .join('');
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table border="1"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></body></html>`;
    return new NextResponse(html, {
      headers: {
        'Content-Type': 'application/vnd.ms-excel; charset=utf-8',
        'Content-Disposition': `attachment; filename="elle-upiti-${date}.xls"`,
      },
    });
  }

  const header = COLUMNS.map((c) => c.label).join(',');
  const body = data
    .map((r) => COLUMNS.map((c) => csvEscape(String(r[c.key] ?? ''))).join(','))
    .join('\n');
  const csv = '﻿' + header + '\n' + body; // BOM for Excel UTF-8

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="elle-upiti-${date}.csv"`,
    },
  });
}
