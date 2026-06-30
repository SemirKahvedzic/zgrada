/** Ensure the site URL always has a protocol (so `new URL()` never throws,
 *  even if NEXT_PUBLIC_SITE_URL is set as a bare domain like "x.vercel.app"). */
function normalizeUrl(raw?: string): string {
  // No hardcoded production domain — the real URL must come from
  // NEXT_PUBLIC_SITE_URL (set on Vercel). Localhost is just a build-safe default.
  const fallback = 'http://localhost:3000';
  if (!raw) return fallback;
  let s = raw.trim().replace(/\/+$/, '');
  if (!s) return fallback;
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  return s;
}

export const site = {
  brand: 'ELLE',
  brandSuffix: 'RESIDENCE',
  agency: 'ELLE Residence',
  agencyTagline: 'Agencija za nekretnine',
  investor: 'Adis Šabotić',
  phone: '+387 61 290 182',
  phoneHref: 'tel:+38761290182',
  whatsapp: '38761290182',
  viber: '+38761290182',
  email: 'info@elle-residence.com',
  address: {
    street: 'Doglodi',
    city: 'Sarajevo',
    region: 'Istočno Sarajevo',
    country: 'Bosna i Hercegovina',
  },
  // Doglodi, Sarajevo approx coordinates
  geo: { lat: 43.8205, lng: 18.2837 },
  mapsEmbed:
    'https://www.google.com/maps?q=Doglodi,Sarajevo&hl=bs&z=14&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Doglodi%2CSarajevo',
  units: { total: 8, fromArea: 57.49, toArea: 63.14 },
  // Architectural project (studio konArh d.o.o., Juli 2025)
  projectPdf: '/plans/elle-residence-projekat.pdf',
  buildingOverviewPdf: '/plans/zgrada-pregled.pdf',
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL),
} as const;
