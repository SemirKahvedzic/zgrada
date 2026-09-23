import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Great_Vibes, Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Providers } from '@/components/providers/Providers';
import { site } from '@/lib/data/site';
import { buildJsonLd } from '@/lib/seo';

const display = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

// Logo-only face. The brand wordmark must not be set in the display font, so
// it gets its own family that nothing else on the site uses.
const logo = Great_Vibes({
  subsets: ['latin', 'latin-ext'],
  weight: ['400'],
  variable: '--font-logo',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
});

const title = 'Ella — Luksuzni stanovi u Doglodima, Sarajevo';
const description =
  'Luksuzni stanovi za novi početak. Moderan život, sigurna investicija i dom koji ćete voljeti. Stanovi od 57,49 do 63,14 m² u mirnom naselju Doglodi, Sarajevo.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: '%s — Ella',
  },
  description,
  keywords: [
    'stanovi Sarajevo', 'novogradnja Sarajevo', 'Ella', 'Doglodi stanovi',
    'prodaja stanova', 'luksuzni stanovi', 'nekretnine Sarajevo',
  ],
  authors: [{ name: site.agency }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'bs_BA',
    alternateLocale: ['en_US', 'de_DE'],
    url: site.url,
    siteName: 'Ella',
    title,
    description,
    images: [
      { url: '/og.jpg', width: 1200, height: 630, alt: 'Ella' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'real estate',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3ec' },
    { media: '(prefers-color-scheme: dark)', color: '#100f0c' },
  ],
  width: 'device-width',
  initialScale: 1,
};

// Reads the new key and falls back to the pre-rebrand one; ThemeProvider
// migrates the stored value on hydration.
const themeScript = `(function(){try{var t=localStorage.getItem('ella-theme')||localStorage.getItem('elle-theme');if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`;

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-PZ7RS7CN';

/* Google Consent Mode v2 default state. Must run before GTM loads, so it lives
   in <head> rather than in a GTM tag — every Google tag then holds off until
   the cookie banner (public/cookie-consent/elle-consent.js) sends an update.
   Also defines the global `gtag` the consent manager calls. */
const consentDefaultScript = `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{
  ad_storage:'denied',
  ad_user_data:'denied',
  ad_personalization:'denied',
  analytics_storage:'denied',
  personalization_storage:'denied',
  functionality_storage:'granted',
  security_storage:'granted',
  wait_for_update:500
});
gtag('set','ads_data_redaction',true);
gtag('set','url_passthrough',true);`;

const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bs" className={`${display.variable} ${logo.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/images/exterior-corner.webp" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Consent Mode v2 defaults — keep this above every Google script. */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
      </head>
      <body className="font-sans antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Providers>{children}</Providers>
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: gtmScript }} />
        {/* End Google Tag Manager */}
      </body>
    </html>
  );
}
