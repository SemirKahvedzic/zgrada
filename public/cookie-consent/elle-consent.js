/*
  ELLE Residence — cookie consent configuration.

  Loaded by the "Cookie banner (Silktide)" Custom HTML tag in GTM, right after
  silktide-consent-manager.js. Keeping the config here (instead of inside the
  GTM tag) means copy and behaviour are versioned with the site and can be
  changed by a deploy, without touching the container.

  Consent Mode v2: the default state (everything denied except security and
  functionality) is set in app/layout.tsx before GTM loads. This file only
  sends `gtag('consent', 'update', …)` once the visitor chooses.

  Exposes window.elleCookiePreferences() — used by the footer link to reopen
  the preferences dialog.
*/
(function () {
  'use strict';

  var DEFAULT_LOCALE = 'bs';
  var LOCALE_KEY = 'elle-locale'; // written by lib/i18n/context.tsx

  /* Matches the site's own detection: stored choice wins, then browser
     language, with the regional languages folded into Bosnian. */
  function detectLocale() {
    try {
      var stored = window.localStorage.getItem(LOCALE_KEY);
      if (stored && TEXT[stored]) return stored;
    } catch (e) {
      /* localStorage blocked — fall through to the browser language. */
    }

    var nav = (navigator.language || '').slice(0, 2).toLowerCase();
    if (nav === 'bs' || nav === 'hr' || nav === 'sr') return 'bs';
    return TEXT[nav] ? nav : DEFAULT_LOCALE;
  }

  /* --------------------------------------------------------------
     Copy
     -------------------------------------------------------------- */
  var TEXT = {
    bs: {
      types: {
        essential: {
          label: 'Neophodni',
          description:
            '<p>Potrebni su za osnovno funkcionisanje stranice — pamćenje jezika, izabrane teme i sigurnosnu zaštitu. Ne mogu se isključiti.</p>',
        },
        analytics: {
          label: 'Analitika',
          description:
            '<p>Pomažu nam da vidimo koje stranice i stanovi se najviše pregledaju, kako bismo poboljšali ponudu i sadržaj. Podaci su zbirni i anonimizirani.</p>',
        },
        marketing: {
          label: 'Marketing',
          description:
            '<p>Koriste se za prikaz oglasa ELLE Residence na drugim stranicama i mjerenje uspješnosti kampanja.</p>',
        },
      },
      prompt: {
        description:
          '<p class="elle-title">Kolačići na ovoj stranici</p>' +
          '<p>Koristimo kolačiće kako bi stranica radila ispravno, te — uz vašu saglasnost — za analitiku i marketing. Sami birate šta dopuštate.</p>',
        acceptAllButtonText: 'Prihvati sve',
        acceptAllButtonAccessibleLabel: 'Prihvati sve kolačiće',
        rejectNonEssentialButtonText: 'Samo neophodni',
        rejectNonEssentialButtonAccessibleLabel: 'Odbij sve kolačiće koji nisu neophodni',
        preferencesButtonText: 'Postavke',
        preferencesButtonAccessibleLabel: 'Otvori postavke kolačića',
      },
      preferences: {
        title: 'Postavke kolačića',
        description:
          '<p>Vaša privatnost nam je važna. Odaberite koje kategorije kolačića dopuštate — izbor vrijedi za cijelu stranicu i možete ga promijeniti u svakom trenutku.</p>',
        saveButtonText: 'Sačuvaj i zatvori',
        saveButtonAccessibleLabel: 'Sačuvaj postavke kolačića',
        creditLinkText: 'Silktide Consent Manager',
        creditLinkAccessibleLabel: 'Silktide Consent Manager',
      },
    },

    en: {
      types: {
        essential: {
          label: 'Essential',
          description:
            '<p>Required for the site to work — remembering your language, theme and basic security. These cannot be switched off.</p>',
        },
        analytics: {
          label: 'Analytics',
          description:
            '<p>Help us see which pages and apartments get the most interest, so we can improve the site. The data is aggregated and anonymised.</p>',
        },
        marketing: {
          label: 'Marketing',
          description:
            '<p>Used to show ELLE Residence ads on other sites and to measure how those campaigns perform.</p>',
        },
      },
      prompt: {
        description:
          '<p class="elle-title">Cookies on this site</p>' +
          '<p>We use cookies to keep the site working and — with your consent — for analytics and marketing. You decide what you allow.</p>',
        acceptAllButtonText: 'Accept all',
        acceptAllButtonAccessibleLabel: 'Accept all cookies',
        rejectNonEssentialButtonText: 'Essential only',
        rejectNonEssentialButtonAccessibleLabel: 'Reject all non-essential cookies',
        preferencesButtonText: 'Preferences',
        preferencesButtonAccessibleLabel: 'Open cookie preferences',
      },
      preferences: {
        title: 'Cookie preferences',
        description:
          '<p>Your privacy matters to us. Choose which categories of cookies you allow — your choice applies across the site and can be changed at any time.</p>',
        saveButtonText: 'Save and close',
        saveButtonAccessibleLabel: 'Save your cookie preferences',
        creditLinkText: 'Silktide Consent Manager',
        creditLinkAccessibleLabel: 'Silktide Consent Manager',
      },
    },

    de: {
      types: {
        essential: {
          label: 'Notwendig',
          description:
            '<p>Erforderlich für den Betrieb der Website — Sprache, Design-Modus und grundlegende Sicherheit. Diese können nicht deaktiviert werden.</p>',
        },
        analytics: {
          label: 'Analyse',
          description:
            '<p>Zeigen uns, welche Seiten und Wohnungen am meisten interessieren, damit wir die Website verbessern können. Die Daten sind aggregiert und anonymisiert.</p>',
        },
        marketing: {
          label: 'Marketing',
          description:
            '<p>Werden verwendet, um ELLE Residence Anzeigen auf anderen Websites zu zeigen und den Erfolg der Kampagnen zu messen.</p>',
        },
      },
      prompt: {
        description:
          '<p class="elle-title">Cookies auf dieser Website</p>' +
          '<p>Wir verwenden Cookies, damit die Website funktioniert und — mit Ihrer Zustimmung — für Analyse und Marketing. Sie entscheiden, was Sie erlauben.</p>',
        acceptAllButtonText: 'Alle akzeptieren',
        acceptAllButtonAccessibleLabel: 'Alle Cookies akzeptieren',
        rejectNonEssentialButtonText: 'Nur notwendige',
        rejectNonEssentialButtonAccessibleLabel: 'Alle nicht notwendigen Cookies ablehnen',
        preferencesButtonText: 'Einstellungen',
        preferencesButtonAccessibleLabel: 'Cookie-Einstellungen öffnen',
      },
      preferences: {
        title: 'Cookie-Einstellungen',
        description:
          '<p>Ihre Privatsphäre ist uns wichtig. Wählen Sie, welche Cookie-Kategorien Sie zulassen — die Auswahl gilt für die ganze Website und kann jederzeit geändert werden.</p>',
        saveButtonText: 'Speichern und schließen',
        saveButtonAccessibleLabel: 'Cookie-Einstellungen speichern',
        creditLinkText: 'Silktide Consent Manager',
        creditLinkAccessibleLabel: 'Silktide Consent Manager',
      },
    },
  };

  /* --------------------------------------------------------------
     Config
     -------------------------------------------------------------- */
  function buildConfig(locale) {
    var t = TEXT[locale] || TEXT[DEFAULT_LOCALE];

    return {
      /* Dim the page while the first choice is pending. */
      backdrop: { show: true },
      /* Bottom-left on both: the bottom-right corner is taken by the
         Viber/WhatsApp floating buttons. */
      prompt: { position: 'bottomLeft' },
      icon: { position: 'bottomLeft' },
      /* GTM trigger name — "Custom Event" trigger on stcm_consent_update. */
      eventName: 'stcm_consent_update',
      consentTypes: [
        {
          id: 'essential',
          label: t.types.essential.label,
          description: t.types.essential.description,
          required: true,
        },
        {
          id: 'analytics',
          label: t.types.analytics.label,
          description: t.types.analytics.description,
          /* Pre-ticked in the dialog only. Nothing is granted until the
             visitor saves or accepts. */
          defaultValue: true,
          gtag: 'analytics_storage',
        },
        {
          id: 'marketing',
          label: t.types.marketing.label,
          description: t.types.marketing.description,
          defaultValue: false,
          gtag: ['ad_storage', 'ad_user_data', 'ad_personalization'],
        },
      ],
      text: {
        prompt: t.prompt,
        preferences: t.preferences,
      },
    };
  }

  var cmp = window.silktideConsentManager;

  if (!cmp || typeof cmp.init !== 'function') {
    console.error('ELLE consent: silktide-consent-manager.js did not load.');
    return;
  }

  cmp.init(buildConfig(detectLocale()));

  /* Follow the site's language switcher (event dispatched from
     lib/i18n/context.tsx) so the banner is never in the wrong language. */
  window.addEventListener('elle:localechange', function (event) {
    var locale = event && event.detail;
    if (!TEXT[locale]) return;
    cmp.update(buildConfig(locale));
  });

  /* Entry point for the "Cookie postavke" link in the footer. */
  window.elleCookiePreferences = function () {
    var instance = cmp.getInstance && cmp.getInstance();
    if (instance) instance.toggleModal(true);
  };

  /* The footer link only renders once this fires, so it never appears as a
     dead control when GTM (and with it the banner) fails to load. */
  window.dispatchEvent(new CustomEvent('elle:consentready'));
})();
