import { NextRequest, NextResponse } from 'next/server';
import { addInquiry, Inquiry } from '@/lib/server/store';
import { sendInquiryEmail } from '@/lib/server/mail';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function clientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function genId(): string {
  return `inq_${Date.now().toString(36)}_${Math.round(performance.now()).toString(36)}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, phone, email, apartment, apartmentLabel, message, consent } = body ?? {};

    // Server-side validation
    if (!firstName || !lastName || !phone || !email || !consent) {
      return NextResponse.json({ ok: false, error: 'missing-fields' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return NextResponse.json({ ok: false, error: 'invalid-email' }, { status: 400 });
    }

    const inquiry: Inquiry = {
      id: genId(),
      firstName: String(firstName).slice(0, 80),
      lastName: String(lastName).slice(0, 80),
      phone: String(phone).slice(0, 40),
      email: String(email).slice(0, 120),
      apartment: String(apartment ?? '').slice(0, 60),
      apartmentLabel: String(apartmentLabel ?? '').slice(0, 120),
      message: String(message ?? '').slice(0, 2000),
      ip: clientIp(req),
      userAgent: (req.headers.get('user-agent') || 'unknown').slice(0, 200),
      createdAt: new Date().toISOString(),
    };

    // Persistence is best-effort: on read-only/serverless filesystems this may
    // fail, but the inquiry must still be emailed and the form must succeed.
    let stored = false;
    try {
      await addInquiry(inquiry);
      stored = true;
    } catch (err) {
      console.error('[ELLE] Inquiry persistence failed (non-fatal):', err);
    }

    let emailResult = { sent: false } as { sent: boolean; reason?: string };
    try {
      emailResult = await sendInquiryEmail(inquiry);
    } catch (err) {
      console.error('[ELLE] Email send failed:', err);
    }

    return NextResponse.json({ ok: true, emailSent: emailResult.sent, stored });
  } catch (err) {
    console.error('[ELLE] Contact route error:', err);
    return NextResponse.json({ ok: false, error: 'server-error' }, { status: 500 });
  }
}
