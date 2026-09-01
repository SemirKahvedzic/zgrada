import { Locale } from '@/lib/types';
import { site } from './site';
import { INQUIRY_RETENTION_MONTHS } from './retention';

/**
 * Privacy policy content, rendered by components/sections/PrivacyPolicy.tsx.
 *
 * Kept as data rather than JSX so all three languages stay side by side and
 * the facts below can be traced to the code that produces them:
 *   - form fields:        app/api/contact/route.ts
 *   - storage:            ThemeProvider (elle-theme), i18n context (elle-locale),
 *                         public/cookie-consent (silktideCookieBanner_*), GA4
 *   - retention:          purgeExpiredInquiries() in lib/server/store.ts
 *
 * Reviewed by a lawyer before launch: no. Facts are accurate to the code, but
 * the wording has not had a legal review.
 */

export interface PrivacyBlock {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface PrivacyContent {
  title: string;
  updated: string;
  intro: string[];
  blocks: PrivacyBlock[];
  cookieButton: string;
}

const UPDATED = '1. septembar 2026.';
const UPDATED_EN = '1 September 2026';
const UPDATED_DE = '1. September 2026';

const contact = `${site.investor}, ${site.address.street}, ${site.address.city}, ${site.address.country}`;

export const privacy: Record<Locale, PrivacyContent> = {
  bs: {
    title: 'Politika privatnosti i kolačića',
    updated: `Zadnja izmjena: ${UPDATED}`,
    intro: [
      `Ova stranica objašnjava koje podatke ELLE Residence prikuplja kada posjetite našu web stranicu ili pošaljete upit, zašto ih prikupljamo, koliko dugo ih čuvamo i koja su vaša prava.`,
      `Kontrolor podataka je investitor projekta: ${contact}. Za svako pitanje ili zahtjev u vezi s vašim podacima pišite nam na ${site.email}.`,
    ],
    blocks: [
      {
        heading: 'Podaci koje nam vi date',
        paragraphs: [
          'Kada pošaljete upit preko kontakt forme, prikupljamo samo ono što ste sami unijeli:',
        ],
        list: [
          'ime i prezime',
          'broj telefona',
          'email adresa',
          'stan za koji ste zainteresovani (ako ga odaberete)',
          'tekst vaše poruke',
        ],
      },
      {
        heading: 'Svrha i pravni osnov',
        paragraphs: [
          'Podatke iz upita koristimo isključivo da vam odgovorimo i da vas vodimo kroz proces kupovine stana. Pravni osnov je vaš pristanak, koji dajete potvrdom polja u kontakt formi.',
          'Analitiku i marketing koristimo samo ako nam za to date pristanak u banneru za kolačiće. Pristanak možete povući u svakom trenutku.',
        ],
      },
      {
        heading: 'Šta NE prikupljamo',
        paragraphs: [
          'Ne bilježimo vašu IP adresu ni podatke o uređaju (user agent) uz upite. Ne kupujemo podatke od trećih strana i ne radimo profilisanje ni automatizovano odlučivanje.',
        ],
      },
      {
        heading: 'Kolačići i lokalna memorija',
        paragraphs: [
          'Neophodne stavke ne postavljaju kolačiće u klasičnom smislu — čuvaju se u lokalnoj memoriji vašeg browsera i ne šalju se nikome. Analitički kolačići se postavljaju samo nakon vašeg pristanka.',
        ],
        table: {
          head: ['Naziv', 'Vrsta', 'Svrha', 'Trajanje'],
          rows: [
            ['elle-theme', 'lokalna memorija', 'pamti svijetlu ili tamnu temu', 'do brisanja'],
            ['elle-locale', 'lokalna memorija', 'pamti odabrani jezik', 'do brisanja'],
            ['silktideCookieBanner_*, silktideCookieChoice_*', 'lokalna memorija', 'pamti vaš izbor pristanka na kolačiće', 'do brisanja'],
            ['elle_admin', 'kolačić', 'prijava u administratorski panel — postavlja se samo osoblju', 'trajanje sesije'],
            ['_ga, _ga_FRJDB64BZ3', 'kolačić', 'Google Analytics 4 — zbirna statistika posjeta', 'do 2 godine, samo uz vaš pristanak'],
          ],
        },
      },
      {
        heading: 'Google Analytics',
        paragraphs: [
          'Koristimo Google Analytics 4 da vidimo koliko ljudi posjećuje stranicu i koji stanovi izazivaju najviše interesa. Podaci su zbirni i ne koristimo ih da identifikujemo pojedinca.',
          'Stranica koristi Google Consent Mode v2: dok ne date pristanak, Google ne postavlja kolačiće ni ne čita identifikatore, a mi ne dobijamo podatke o vašem ponašanju na stranici.',
        ],
      },
      {
        heading: 'Kome se podaci prenose',
        paragraphs: [
          'Vaše podatke ne prodajemo i ne dijelimo u marketinške svrhe. Koriste ih samo sljedeći pružatelji usluga, isključivo da bi stranica radila:',
        ],
        list: [
          'Vercel Inc. — hosting web stranice',
          'Neon Inc. — baza podataka u kojoj se čuvaju upiti (serveri u Evropskoj uniji, Frankfurt)',
          'Resend Inc. — dostava emaila kojim vas obavještavamo i kojim upit stiže do nas',
          'Google Ireland Ltd. — Google Analytics, samo uz vaš pristanak',
        ],
      },
      {
        heading: 'Kupovina nekretnine',
        paragraphs: [
          'Ako se odlučite za kupovinu, za sklapanje ugovora o kupoprodaji potrebni su podaci koje traži notar. Ti podaci se prenose notaru tek uz vašu izričitu saglasnost i tek kada vi sami odlučite da idete u tu fazu. Bez vaše saglasnosti vaši podaci ne izlaze iz naše agencije.',
        ],
      },
      {
        heading: 'Koliko dugo čuvamo podatke',
        paragraphs: [
          `Upite čuvamo ${INQUIRY_RETENTION_MONTHS} mjeseca od dana kada su poslani, nakon čega se automatski brišu iz naše baze. Ako želite da vaš upit obrišemo ranije, pišite nam na ${site.email} i obrisat ćemo ga bez odlaganja.`,
          'Podaci koji se čuvaju u lokalnoj memoriji vašeg browsera ostaju kod vas dok ih sami ne obrišete — možete to uraditi u postavkama browsera ili klikom na dugme ispod.',
        ],
      },
      {
        heading: 'Vaša prava',
        paragraphs: ['U svakom trenutku imate pravo:'],
        list: [
          'znati koje podatke o vama imamo i dobiti njihovu kopiju',
          'ispraviti netačne podatke',
          'zahtijevati brisanje svojih podataka',
          'ograničiti ili osporiti obradu',
          'povući pristanak — za kolačiće dugmetom ispod, za upit emailom na nas',
          'podnijeti pritužbu Agenciji za zaštitu ličnih podataka u Bosni i Hercegovini',
        ],
      },
      {
        heading: 'Izmjene ove politike',
        paragraphs: [
          'Ako promijenimo način na koji obrađujemo podatke, ažurirat ćemo ovu stranicu i datum izmjene na vrhu. Bitne izmjene koje se odnose na kolačiće ponovno će vam prikazati banner za pristanak.',
        ],
      },
    ],
    cookieButton: 'Promijeni postavke kolačića',
  },

  en: {
    title: 'Privacy and cookie policy',
    updated: `Last updated: ${UPDATED_EN}`,
    intro: [
      'This page explains what data ELLE Residence collects when you visit our website or send an enquiry, why we collect it, how long we keep it and what your rights are.',
      `The data controller is the project investor: ${contact}. For any question or request about your data, write to us at ${site.email}.`,
    ],
    blocks: [
      {
        heading: 'Data you give us',
        paragraphs: [
          'When you send an enquiry through the contact form, we collect only what you entered yourself:',
        ],
        list: [
          'first and last name',
          'phone number',
          'email address',
          'the apartment you are interested in (if you pick one)',
          'the text of your message',
        ],
      },
      {
        heading: 'Purpose and legal basis',
        paragraphs: [
          'We use enquiry data solely to reply to you and to guide you through buying an apartment. The legal basis is your consent, given by ticking the box in the contact form.',
          'We use analytics and marketing only if you consent to it in the cookie banner. You can withdraw that consent at any time.',
        ],
      },
      {
        heading: 'What we do NOT collect',
        paragraphs: [
          'We do not record your IP address or device information (user agent) with enquiries. We do not buy data from third parties, and we do no profiling or automated decision-making.',
        ],
      },
      {
        heading: 'Cookies and local storage',
        paragraphs: [
          'The essential items are not cookies in the classic sense — they live in your browser’s local storage and are never sent to anyone. Analytics cookies are set only after you consent.',
        ],
        table: {
          head: ['Name', 'Type', 'Purpose', 'Duration'],
          rows: [
            ['elle-theme', 'local storage', 'remembers light or dark theme', 'until you clear it'],
            ['elle-locale', 'local storage', 'remembers your chosen language', 'until you clear it'],
            ['silktideCookieBanner_*, silktideCookieChoice_*', 'local storage', 'remembers your cookie consent choice', 'until you clear it'],
            ['elle_admin', 'cookie', 'admin panel sign-in — set for staff only', 'session'],
            ['_ga, _ga_FRJDB64BZ3', 'cookie', 'Google Analytics 4 — aggregate visit statistics', 'up to 2 years, only with your consent'],
          ],
        },
      },
      {
        heading: 'Google Analytics',
        paragraphs: [
          'We use Google Analytics 4 to see how many people visit the site and which apartments draw the most interest. The data is aggregated and we do not use it to identify individuals.',
          'The site uses Google Consent Mode v2: until you consent, Google sets no cookies and reads no identifiers, and we receive no data about your behaviour on the site.',
        ],
      },
      {
        heading: 'Who we share data with',
        paragraphs: [
          'We do not sell your data and do not share it for marketing. Only the following service providers process it, purely to keep the site running:',
        ],
        list: [
          'Vercel Inc. — website hosting',
          'Neon Inc. — the database that stores enquiries (servers in the European Union, Frankfurt)',
          'Resend Inc. — email delivery, both your confirmation and our notification',
          'Google Ireland Ltd. — Google Analytics, only with your consent',
        ],
      },
      {
        heading: 'Buying a property',
        paragraphs: [
          'If you decide to buy, the notary requires certain details to draw up the purchase contract. Those details are passed to the notary only with your explicit agreement, and only once you have decided to move to that stage. Without your agreement, your data never leaves our agency.',
        ],
      },
      {
        heading: 'How long we keep data',
        paragraphs: [
          `We keep enquiries for ${INQUIRY_RETENTION_MONTHS} months from the day they were sent, after which they are deleted from our database automatically. If you want your enquiry deleted sooner, write to ${site.email} and we will remove it without delay.`,
          'Whatever is stored in your browser’s local storage stays with you until you clear it — through your browser settings, or with the button below.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: ['At any time you have the right to:'],
        list: [
          'know what data we hold about you and receive a copy of it',
          'have inaccurate data corrected',
          'request deletion of your data',
          'restrict or object to processing',
          'withdraw consent — for cookies with the button below, for an enquiry by emailing us',
          'lodge a complaint with the Personal Data Protection Agency of Bosnia and Herzegovina',
        ],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: [
          'If we change how we process data, we will update this page and the date at the top. Material changes affecting cookies will show you the consent banner again.',
        ],
      },
    ],
    cookieButton: 'Change cookie settings',
  },

  de: {
    title: 'Datenschutz- und Cookie-Richtlinie',
    updated: `Letzte Aktualisierung: ${UPDATED_DE}`,
    intro: [
      'Diese Seite erklärt, welche Daten ELLE Residence erhebt, wenn Sie unsere Website besuchen oder eine Anfrage senden, warum wir sie erheben, wie lange wir sie speichern und welche Rechte Sie haben.',
      `Verantwortlicher ist der Investor des Projekts: ${contact}. Bei Fragen oder Anliegen zu Ihren Daten schreiben Sie uns an ${site.email}.`,
    ],
    blocks: [
      {
        heading: 'Daten, die Sie uns geben',
        paragraphs: [
          'Wenn Sie eine Anfrage über das Kontaktformular senden, erheben wir nur, was Sie selbst eingegeben haben:',
        ],
        list: [
          'Vor- und Nachname',
          'Telefonnummer',
          'E-Mail-Adresse',
          'die Wohnung, für die Sie sich interessieren (falls ausgewählt)',
          'den Text Ihrer Nachricht',
        ],
      },
      {
        heading: 'Zweck und Rechtsgrundlage',
        paragraphs: [
          'Anfragedaten nutzen wir ausschließlich, um Ihnen zu antworten und Sie beim Wohnungskauf zu begleiten. Rechtsgrundlage ist Ihre Einwilligung, die Sie mit dem Häkchen im Kontaktformular erteilen.',
          'Analyse und Marketing nutzen wir nur, wenn Sie im Cookie-Banner zustimmen. Diese Einwilligung können Sie jederzeit widerrufen.',
        ],
      },
      {
        heading: 'Was wir NICHT erheben',
        paragraphs: [
          'Wir speichern zu Anfragen keine IP-Adresse und keine Geräteinformationen (User Agent). Wir kaufen keine Daten von Dritten und betreiben kein Profiling und keine automatisierte Entscheidungsfindung.',
        ],
      },
      {
        heading: 'Cookies und lokaler Speicher',
        paragraphs: [
          'Die notwendigen Einträge sind keine Cookies im klassischen Sinn — sie liegen im lokalen Speicher Ihres Browsers und werden an niemanden gesendet. Analyse-Cookies werden erst nach Ihrer Einwilligung gesetzt.',
        ],
        table: {
          head: ['Name', 'Art', 'Zweck', 'Dauer'],
          rows: [
            ['elle-theme', 'lokaler Speicher', 'merkt sich hellen oder dunklen Modus', 'bis Sie ihn löschen'],
            ['elle-locale', 'lokaler Speicher', 'merkt sich die gewählte Sprache', 'bis Sie ihn löschen'],
            ['silktideCookieBanner_*, silktideCookieChoice_*', 'lokaler Speicher', 'merkt sich Ihre Cookie-Entscheidung', 'bis Sie ihn löschen'],
            ['elle_admin', 'Cookie', 'Anmeldung im Admin-Bereich — nur für Mitarbeiter', 'Sitzung'],
            ['_ga, _ga_FRJDB64BZ3', 'Cookie', 'Google Analytics 4 — aggregierte Besuchsstatistik', 'bis zu 2 Jahre, nur mit Ihrer Einwilligung'],
          ],
        },
      },
      {
        heading: 'Google Analytics',
        paragraphs: [
          'Wir nutzen Google Analytics 4, um zu sehen, wie viele Menschen die Website besuchen und welche Wohnungen das größte Interesse wecken. Die Daten sind aggregiert und werden nicht zur Identifizierung einzelner Personen verwendet.',
          'Die Website nutzt Google Consent Mode v2: bis zu Ihrer Einwilligung setzt Google keine Cookies und liest keine Kennungen, und wir erhalten keine Daten über Ihr Verhalten auf der Seite.',
        ],
      },
      {
        heading: 'An wen Daten weitergegeben werden',
        paragraphs: [
          'Wir verkaufen Ihre Daten nicht und geben sie nicht für Marketingzwecke weiter. Nur die folgenden Dienstleister verarbeiten sie, ausschließlich damit die Website funktioniert:',
        ],
        list: [
          'Vercel Inc. — Hosting der Website',
          'Neon Inc. — Datenbank, in der Anfragen gespeichert werden (Server in der Europäischen Union, Frankfurt)',
          'Resend Inc. — E-Mail-Versand, sowohl Ihre Bestätigung als auch unsere Benachrichtigung',
          'Google Ireland Ltd. — Google Analytics, nur mit Ihrer Einwilligung',
        ],
      },
      {
        heading: 'Immobilienkauf',
        paragraphs: [
          'Wenn Sie sich für einen Kauf entscheiden, benötigt der Notar bestimmte Angaben für den Kaufvertrag. Diese Angaben werden nur mit Ihrer ausdrücklichen Zustimmung an den Notar übermittelt, und erst wenn Sie selbst diesen Schritt gehen möchten. Ohne Ihre Zustimmung verlassen Ihre Daten unsere Agentur nicht.',
        ],
      },
      {
        heading: 'Speicherdauer',
        paragraphs: [
          `Anfragen speichern wir ${INQUIRY_RETENTION_MONTHS} Monate ab dem Tag des Versands; danach werden sie automatisch aus unserer Datenbank gelöscht. Möchten Sie Ihre Anfrage früher gelöscht haben, schreiben Sie an ${site.email} — wir löschen sie unverzüglich.`,
          'Was im lokalen Speicher Ihres Browsers liegt, bleibt bei Ihnen, bis Sie es löschen — über die Browsereinstellungen oder mit der Schaltfläche unten.',
        ],
      },
      {
        heading: 'Ihre Rechte',
        paragraphs: ['Sie haben jederzeit das Recht:'],
        list: [
          'zu erfahren, welche Daten wir über Sie haben, und eine Kopie zu erhalten',
          'unrichtige Daten berichtigen zu lassen',
          'die Löschung Ihrer Daten zu verlangen',
          'die Verarbeitung einzuschränken oder ihr zu widersprechen',
          'die Einwilligung zu widerrufen — für Cookies mit der Schaltfläche unten, für eine Anfrage per E-Mail an uns',
          'Beschwerde bei der Agentur für den Schutz personenbezogener Daten in Bosnien und Herzegowina einzulegen',
        ],
      },
      {
        heading: 'Änderungen dieser Richtlinie',
        paragraphs: [
          'Ändern wir die Art, wie wir Daten verarbeiten, aktualisieren wir diese Seite und das Datum oben. Wesentliche Änderungen zu Cookies zeigen Ihnen den Zustimmungsbanner erneut.',
        ],
      },
    ],
    cookieButton: 'Cookie-Einstellungen ändern',
  },
};
