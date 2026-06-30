import 'server-only';
import { Resend } from 'resend';
import type { Inquiry } from './store';
import type { Locale } from '@/lib/types';

const GOLD = '#C2A065';
const INK = '#16140F';

/** Escape user-supplied text before interpolating into HTML. */
function esc(s: string): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Branded shell shared by every email (ink header + ELLE / RESIDENCE mark). */
function shell(inner: string, footerNote: string): string {
  return `
  <!doctype html>
  <html><body style="margin:0;background:#f6f3ec;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:600px;margin:0 auto;padding:24px;">
      <div style="background:${INK};border-radius:16px 16px 0 0;padding:32px;text-align:center;">
        <div style="font-size:28px;letter-spacing:6px;color:${GOLD};font-weight:bold;">ELLE</div>
        <div style="font-size:11px;letter-spacing:8px;color:#cfcabb;margin-top:4px;">RESIDENCE</div>
      </div>
      <div style="background:#ffffff;padding:32px;border-radius:0 0 16px 16px;">
        ${inner}
      </div>
      <p style="text-align:center;color:#aaa;font-size:11px;margin-top:16px;">${footerNote}</p>
    </div>
  </body></html>`;
}

// ── Agency notification (internal) ───────────────────────────────────────────

export function inquiryEmailHtml(inq: Inquiry, dateStr: string, timeStr: string): string {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #eee;color:#888;font-size:13px;width:160px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #eee;color:${INK};font-size:14px;font-weight:600;">${esc(value) || '—'}</td>
    </tr>`;

  const inner = `
    <h1 style="margin:0 0 4px;font-size:20px;color:${INK};">Nova zainteresovana osoba 🏠</h1>
    <p style="margin:0 0 20px;color:#888;font-size:14px;">Novi upit za kupovinu stana putem web stranice.</p>
    <table style="width:100%;border-collapse:collapse;">
      ${row('Ime', inq.firstName)}
      ${row('Prezime', inq.lastName)}
      ${row('Telefon', inq.phone)}
      ${row('Email', inq.email)}
      ${row('Stan od interesa', inq.apartmentLabel)}
      ${row('Datum', dateStr)}
      ${row('Vrijeme', timeStr)}
      ${row('IP adresa', inq.ip)}
      ${row('Uređaj', inq.userAgent)}
    </table>
    ${inq.message ? `<div style="margin-top:20px;padding:16px;background:#f6f3ec;border-radius:12px;"><div style="font-size:12px;color:#888;margin-bottom:6px;">Poruka</div><div style="font-size:14px;color:${INK};line-height:1.6;">${esc(inq.message)}</div></div>` : ''}
    <div style="margin-top:24px;text-align:center;">
      <a href="tel:${esc(inq.phone)}" style="display:inline-block;background:${GOLD};color:${INK};text-decoration:none;font-weight:bold;padding:12px 28px;border-radius:999px;font-size:14px;">Pozovi ${esc(inq.firstName)}</a>
    </div>`;

  return shell(inner, 'ELLE Residence · Doglodi, Sarajevo');
}

// ── Customer auto-reply (localized) ──────────────────────────────────────────

interface ReplyCopy {
  subject: string;
  heading: string;
  intro: (name: string) => string;
  body2: string;
  summaryTitle: string;
  labelApartment: string;
  labelMessage: string;
  contactLead: string;
  callBtn: string;
  regards: string;
  team: string;
}

const replyCopy: Record<Locale, ReplyCopy> = {
  bs: {
    subject: 'Vaš upit je zaprimljen — ELLE Residence',
    heading: 'Hvala Vam na interesovanju!',
    intro: (name) =>
      `Poštovani/a ${name}, hvala što ste poslali upit za ELLE Residence. Vaš zahtjev za ponudu uspješno smo zaprimili.`,
    body2:
      'Naš tim će Vas kontaktirati u najkraćem mogućem roku s detaljnom ponudom i svim potrebnim informacijama.',
    summaryTitle: 'Sažetak Vašeg upita',
    labelApartment: 'Stan od interesa',
    labelMessage: 'Vaša poruka',
    contactLead: 'Imate hitno pitanje? Slobodno nas pozovite:',
    callBtn: 'Pozovite nas',
    regards: 'Srdačan pozdrav,',
    team: 'ELLE Residence tim',
  },
  en: {
    subject: 'We received your request — ELLE Residence',
    heading: 'Thank you for your interest!',
    intro: (name) =>
      `Dear ${name}, thank you for reaching out to ELLE Residence. We have successfully received your request for an offer.`,
    body2:
      'Our team will get back to you as soon as possible with a detailed offer and all the information you need.',
    summaryTitle: 'Summary of your request',
    labelApartment: 'Apartment of interest',
    labelMessage: 'Your message',
    contactLead: 'Have an urgent question? Feel free to call us:',
    callBtn: 'Call us',
    regards: 'Best regards,',
    team: 'The ELLE Residence team',
  },
  de: {
    subject: 'Wir haben Ihre Anfrage erhalten — ELLE Residence',
    heading: 'Vielen Dank für Ihr Interesse!',
    intro: (name) =>
      `Sehr geehrte/r ${name}, vielen Dank für Ihre Anfrage an ELLE Residence. Wir haben Ihre Angebotsanfrage erfolgreich erhalten.`,
    body2:
      'Unser Team wird sich so schnell wie möglich mit einem detaillierten Angebot und allen Informationen bei Ihnen melden.',
    summaryTitle: 'Zusammenfassung Ihrer Anfrage',
    labelApartment: 'Wohnung von Interesse',
    labelMessage: 'Ihre Nachricht',
    contactLead: 'Haben Sie eine dringende Frage? Rufen Sie uns gerne an:',
    callBtn: 'Rufen Sie uns an',
    regards: 'Mit freundlichen Grüßen,',
    team: 'Ihr ELLE Residence Team',
  },
};

const SITE_PHONE = '+387 61 290 182';
const SITE_PHONE_HREF = 'tel:+38761290182';

export function customerEmailHtml(inq: Inquiry, locale: Locale): string {
  const c = replyCopy[locale] ?? replyCopy.bs;
  const name = esc(inq.firstName);

  const summaryRow = (label: string, value: string) =>
    value
      ? `<tr>
          <td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px;width:160px;vertical-align:top;">${label}</td>
          <td style="padding:8px 0;border-bottom:1px solid #eee;color:${INK};font-size:14px;font-weight:600;">${esc(value)}</td>
        </tr>`
      : '';

  const inner = `
    <h1 style="margin:0 0 12px;font-size:22px;color:${INK};">${c.heading}</h1>
    <p style="margin:0 0 16px;color:#555;font-size:15px;line-height:1.7;">${c.intro(name)}</p>
    <p style="margin:0 0 24px;color:#555;font-size:15px;line-height:1.7;">${c.body2}</p>

    <div style="background:#f6f3ec;border-radius:12px;padding:8px 18px;">
      <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:${GOLD};font-weight:bold;padding:10px 0 2px;">${c.summaryTitle}</div>
      <table style="width:100%;border-collapse:collapse;">
        ${summaryRow(c.labelApartment, inq.apartmentLabel)}
        ${summaryRow(c.labelMessage, inq.message)}
      </table>
    </div>

    <p style="margin:24px 0 12px;color:#555;font-size:14px;">${c.contactLead}</p>
    <div style="text-align:center;margin-bottom:8px;">
      <a href="${SITE_PHONE_HREF}" style="display:inline-block;background:${GOLD};color:${INK};text-decoration:none;font-weight:bold;padding:12px 28px;border-radius:999px;font-size:14px;">${c.callBtn} · ${SITE_PHONE}</a>
    </div>

    <p style="margin:28px 0 0;color:${INK};font-size:14px;line-height:1.6;">${c.regards}<br><strong>${c.team}</strong></p>`;

  return shell(inner, 'ELLE Residence · Doglodi, Sarajevo · elle-residence.com');
}

// ── Resend client + sending ──────────────────────────────────────────────────

const FROM = process.env.EMAIL_FROM || 'ELLE Residence <info@elle-residence.com>';
const TO_AGENCY = process.env.INQUIRY_TO || 'info@elle-residence.com';

let client: Resend | null = null;
function getResend(): Resend | null {
  if (client) return client;
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  client = new Resend(key);
  return client;
}

export interface SendResult {
  agencyNotified: boolean;
  customerNotified: boolean;
  reason?: string;
}

export async function sendInquiryEmails(inq: Inquiry, locale: Locale = 'bs'): Promise<SendResult> {
  const resend = getResend();
  if (!resend) {
    console.warn('[ELLE] RESEND_API_KEY not set — inquiry saved but no email sent.');
    console.info('[ELLE] Inquiry:', JSON.stringify(inq, null, 2));
    return { agencyNotified: false, customerNotified: false, reason: 'resend-not-configured' };
  }

  const d = new Date(inq.createdAt);
  const dateStr = d.toLocaleDateString('bs-BA');
  const timeStr = d.toLocaleTimeString('bs-BA', { hour: '2-digit', minute: '2-digit' });

  // 1) Notify the agency (reply-to set to the customer so a reply goes to them).
  let agencyNotified = false;
  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO_AGENCY,
      replyTo: inq.email,
      subject: 'Nova zainteresovana osoba za kupovinu stana',
      html: inquiryEmailHtml(inq, dateStr, timeStr),
    });
    agencyNotified = !error;
    if (error) console.error('[ELLE] Resend agency email error:', error);
  } catch (err) {
    console.error('[ELLE] Resend agency email threw:', err);
  }

  // 2) Auto-reply to the customer who submitted the form.
  let customerNotified = false;
  try {
    const c = replyCopy[locale] ?? replyCopy.bs;
    const { error } = await resend.emails.send({
      from: FROM,
      to: inq.email,
      replyTo: TO_AGENCY,
      subject: c.subject,
      html: customerEmailHtml(inq, locale),
    });
    customerNotified = !error;
    if (error) console.error('[ELLE] Resend customer email error:', error);
  } catch (err) {
    console.error('[ELLE] Resend customer email threw:', err);
  }

  return { agencyNotified, customerNotified };
}
