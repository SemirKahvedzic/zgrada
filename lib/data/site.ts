/** Ensure the site URL always has a protocol (so `new URL()` never throws,
 *  even if NEXT_PUBLIC_SITE_URL is set as a bare domain like "x.vercel.app"). */
function normalizeUrl(raw?: string): string {
  const fallback = 'https://www.ontime.ba';
  if (!raw) return fallback;
  let s = raw.trim().replace(/\/+$/, '');
  if (!s) return fallback;
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  return s;
}

export const site = {
  brand: 'ELLE',
  brandSuffix: 'RESIDENCE',
  agency: 'ON TIME',
  agencyTagline: 'Agencija za nekretnine',
  investor: 'Adis Šabotić',
  phone: '+387 61 290 182',
  phoneHref: 'tel:+38761290182',
  whatsapp: '38761290182',
  viber: '+38761290182',
  email: 'sabotic_111@hotmail.com',
  website: 'www.ontime.ba',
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
  social: {
    facebook: 'https://facebook.com/ontime.ba',
    instagram: 'https://instagram.com/ontime.ba',
  },
  units: { total: 8, fromArea: 57.49, toArea: 63.14 },
  // Architectural project (studio konArh d.o.o., Juli 2025)
  projectPdf: '/plans/elle-residence-projekat.pdf',
  buildingOverviewPdf: '/plans/zgrada-pregled.pdf',
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL),
} as const;
