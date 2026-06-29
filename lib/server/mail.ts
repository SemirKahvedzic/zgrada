import 'server-only';
import nodemailer from 'nodemailer';
import type { Inquiry } from './store';

const GOLD = '#C2A065';
const INK = '#16140F';

export function inquiryEmailHtml(inq: Inquiry, dateStr: string, timeStr: string): string {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #eee;color:#888;font-size:13px;width:160px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #eee;color:${INK};font-size:14px;font-weight:600;">${value || '—'}</td>
    </tr>`;

  return `
  <!doctype html>
  <html><body style="margin:0;background:#f6f3ec;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:600px;margin:0 auto;padding:24px;">
      <div style="background:${INK};border-radius:16px 16px 0 0;padding:32px;text-align:center;">
        <div style="font-size:28px;letter-spacing:6px;color:${GOLD};font-weight:bold;">ELLE</div>
        <div style="font-size:11px;letter-spacing:8px;color:#cfcabb;margin-top:4px;">RESIDENCE</div>
      </div>
      <div style="background:#ffffff;padding:32px;border-radius:0 0 16px 16px;">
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
        ${inq.message ? `<div style="margin-top:20px;padding:16px;background:#f6f3ec;border-radius:12px;"><div style="font-size:12px;color:#888;margin-bottom:6px;">Poruka</div><div style="font-size:14px;color:${INK};line-height:1.6;">${inq.message.replace(/</g, '&lt;')}</div></div>` : ''}
        <div style="margin-top:24px;text-align:center;">
          <a href="tel:${inq.phone}" style="display:inline-block;background:${GOLD};color:${INK};text-decoration:none;font-weight:bold;padding:12px 28px;border-radius:999px;font-size:14px;">Pozovi ${inq.firstName}</a>
        </div>
      </div>
      <p style="text-align:center;color:#aaa;font-size:11px;margin-top:16px;">ELLE Residence · ON TIME agencija za nekretnine · Doglodi, Sarajevo</p>
    </div>
  </body></html>`;
}

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 587),
    secure: SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export async function sendInquiryEmail(inq: Inquiry): Promise<{ sent: boolean; reason?: string }> {
  const d = new Date(inq.createdAt);
  const dateStr = d.toLocaleDateString('bs-BA');
  const timeStr = d.toLocaleTimeString('bs-BA', { hour: '2-digit', minute: '2-digit' });
  const html = inquiryEmailHtml(inq, dateStr, timeStr);

  const tx = getTransporter();
  if (!tx) {
    // No SMTP configured — log so it is not lost during development.
    console.warn('[ELLE] SMTP not configured — inquiry saved but email not sent.');
    console.info('[ELLE] Inquiry:', JSON.stringify(inq, null, 2));
    return { sent: false, reason: 'smtp-not-configured' };
  }

  await tx.sendMail({
    from: process.env.INQUIRY_FROM || 'ELLE Residence <noreply@ontime.ba>',
    to: process.env.INQUIRY_TO || 'sabotic_111@hotmail.com',
    replyTo: inq.email,
    subject: 'Nova zainteresovana osoba za kupovinu stana',
    html,
  });
  return { sent: true };
}
