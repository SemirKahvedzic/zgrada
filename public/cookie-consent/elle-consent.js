/*
  Ella — cookie consent configuration.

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
  var LOCALE_KEY = 'ella-locale'; // written by lib/i18n/context.tsx
  var LEGACY_LOCALE_KEY = 'elle-locale'; // pre-rebrand key, migrated by context.tsx

  /* Matches the site's own detection: stored choice wins, then browser
     language, with the regional languages folded into Bosnian. */
  function detectLocale() {
    try {
      var stored =
        window.localStorage.getItem(LOCALE_KEY) || window.localStorage.getItem(LEGACY_LOCALE_KEY);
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
            '<p>Koriste se za prikaz oglasa Ella na drugim stranicama i mjerenje uspješnosti kampanja.</p>',
        },
      },
      prompt: {
        description:
          '<p class="elle-title">Kolačići na ovoj stranici</p>' +
          '<p>Koristimo kolačiće kako bi stranica radila ispravno, te — uz vašu saglasnost — za analitiku i marketing. Sami birate šta dopuštate. ' +
          '<a href="/privatnost">Više u politici privatnosti.</a></p>',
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
          '<p>Vaša privatnost nam je važna. Odaberite koje kategorije kolačića dopuštate — izbor vrijedi za cijelu stranicu i možete ga promijeniti u svakom trenutku. ' +
          '<a href="/privatnost">Politika privatnosti i kolačića.</a></p>',
        saveButtonText: 'Sačuvaj i zatvori',
        saveButtonAccessibleLabel: 'Sačuvaj postavke kolačića',
        closeLabel: 'Zatvori postavke kolačića',
        iconTitle: 'Postavke kolačića',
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
            '<p>Used to show Ella ads on other sites and to measure how those campaigns perform.</p>',
        },
      },
      prompt: {
        description:
          '<p class="elle-title">Cookies on this site</p>' +
          '<p>We use cookies to keep the site working and — with your consent — for analytics and marketing. You decide what you allow. ' +
          '<a href="/privatnost">More in our privacy policy.</a></p>',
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
          '<p>Your privacy matters to us. Choose which categories of cookies you allow — your choice applies across the site and can be changed at any time. ' +
          '<a href="/privatnost">Privacy and cookie policy.</a></p>',
        saveButtonText: 'Save and close',
        saveButtonAccessibleLabel: 'Save your cookie preferences',
        closeLabel: 'Close cookie preferences',
        iconTitle: 'Cookie preferences',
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
            '<p>Werden verwendet, um Ella Anzeigen auf anderen Websites zu zeigen und den Erfolg der Kampagnen zu messen.</p>',
        },
      },
      prompt: {
        description:
          '<p class="elle-title">Cookies auf dieser Website</p>' +
          '<p>Wir verwenden Cookies, damit die Website funktioniert und — mit Ihrer Zustimmung — für Analyse und Marketing. Sie entscheiden, was Sie erlauben. ' +
          '<a href="/privatnost">Mehr in der Datenschutzerklärung.</a></p>',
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
          '<p>Ihre Privatsphäre ist uns wichtig. Wählen Sie, welche Cookie-Kategorien Sie zulassen — die Auswahl gilt für die ganze Website und kann jederzeit geändert werden. ' +
          '<a href="/privatnost">Datenschutz- und Cookie-Richtlinie.</a></p>',
        saveButtonText: 'Speichern und schließen',
        saveButtonAccessibleLabel: 'Cookie-Einstellungen speichern',
        closeLabel: 'Cookie-Einstellungen schließen',
        iconTitle: 'Cookie-Einstellungen',
      },
    },
  };

  /* Copy for the locale currently rendered — read by brandModal(). */
  var activeText = TEXT[DEFAULT_LOCALE];

  /* --------------------------------------------------------------
     Config
     -------------------------------------------------------------- */
  function buildConfig(locale) {
    var t = TEXT[locale] || TEXT[DEFAULT_LOCALE];
    activeText = t;

    return {
      /* Created for the preferences dialog. patchBackdrop() keeps it off the
         first banner, so the site stays readable and usable before a choice. */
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
      onPromptOpen: brandBanner,
      onPreferencesOpen: brandModal,
    };
  }

  /* --------------------------------------------------------------
     Branding — the vendor injects its own logo into the banner and a
     credit link into the dialog footer. Both are hidden in elle-theme.css
     and replaced here with the Ella wordmark, built the same way as
     components/layout/Logo.tsx.
     -------------------------------------------------------------- */
  var BRAND_HTML =
    '<div class="elle-brand" aria-hidden="true">' +
    '<span class="elle-brand-name">Ella</span>' +
    '</div>';

  function brandBanner() {
    var banner = document.getElementById('stcm-banner');
    if (!banner || banner.querySelector('.elle-brand')) return;

    var logo = banner.querySelector('a.stcm-logo');
    if (logo && logo.parentNode) logo.parentNode.removeChild(logo);

    banner.insertAdjacentHTML('afterbegin', BRAND_HTML);

    /* The library focuses the accept button as soon as its listeners are
       bound. The banner is not modal here (no blocking backdrop), so that
       steals focus from the page and paints a keyboard ring on every first
       visit. Hand focus back; Tab still reaches the buttons. */
    requestAnimationFrame(function () {
      var active = document.activeElement;
      if (active && active !== document.body && banner.contains(active)) active.blur();
    });
  }

  /* The vendor titles the preferences dialog with an <h1>, and builds the
     dialog (hidden) at init() — so every page carried two h1s. A dialog
     title is not the page heading; swap it for an <h2> and keep the id
     that aria-labelledby points at. */
  function demoteHeading() {
    var modal = document.getElementById('stcm-modal');
    var h1 = modal && modal.querySelector('h1');
    if (!h1) return;
    var h2 = document.createElement('h2');
    for (var i = 0; i < h1.attributes.length; i++) {
      h2.setAttribute(h1.attributes[i].name, h1.attributes[i].value);
    }
    if (!h2.id) h2.id = 'stcm-modal-title';
    while (h1.firstChild) h2.appendChild(h1.firstChild);
    h1.parentNode.replaceChild(h2, h1);
  }

  function brandModal() {
    demoteHeading();
    var modal = document.getElementById('stcm-modal');
    if (!modal) return;

    var credit = modal.querySelector('a.stcm-credit-link');
    if (credit && credit.parentNode) credit.parentNode.removeChild(credit);

    var footer = modal.querySelector('footer');
    if (footer && !footer.querySelector('.elle-brand')) {
      footer.insertAdjacentHTML('beforeend', BRAND_HTML);
    }

    var close = modal.querySelector('.stcm-modal-close');
    if (close) close.setAttribute('aria-label', activeText.preferences.closeLabel);

    /* Real dialog semantics, and focus on the dialog itself rather than on
       the close button — which is what put a gold ring around the X. */
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('tabindex', '-1');

    var heading = modal.querySelector('h2, h1');
    if (heading) {
      if (!heading.id) heading.id = 'stcm-modal-title';
      modal.setAttribute('aria-labelledby', heading.id);
    }

    requestAnimationFrame(function () {
      modal.focus();
    });
  }

  /* --------------------------------------------------------------
     The vendor locks scrolling with body{position:fixed} and no offset,
     which snaps the page to the top for as long as the dialog is open.
     Patch it on the prototype so it survives a config update().
     -------------------------------------------------------------- */
  function patchInstance() {
    var instance = cmp.getInstance && cmp.getInstance();
    if (!instance) return false;

    var proto = Object.getPrototypeOf(instance);
    if (proto.ellePatched) return true;
    proto.ellePatched = true;

    var savedY = 0;

    proto.preventBodyScroll = function () {
      savedY = window.pageYOffset || document.documentElement.scrollTop || 0;
      var b = document.body;
      b.style.top = -savedY + 'px';
      b.style.left = '0';
      b.style.right = '0';
      b.style.width = '100%';
      b.style.position = 'fixed';
      b.style.overflow = 'hidden';
    };

    proto.allowBodyScroll = function () {
      var b = document.body;
      b.style.position = '';
      b.style.top = '';
      b.style.left = '';
      b.style.right = '';
      b.style.width = '';
      b.style.overflow = '';
      window.scrollTo(0, savedY);
    };

    /* The vendor dims and blurs the whole page behind the first banner, and
       the backdrop swallows every click — a cookie wall. Keep the backdrop
       for the preferences dialog only; the banner is non-blocking.
       toggleModal() sets the dialog visible before calling this, so the
       display check tells the two cases apart. */
    var showBackdrop = proto.showBackdrop;
    proto.showBackdrop = function () {
      if (!dialogIsOpen(this)) return;
      showBackdrop.call(this);
    };

    return true;
  }

  function dialogIsOpen(instance) {
    return !!(instance.preferences && instance.preferences.style.display === 'flex');
  }

  /* init() shows the backdrop for the banner before the patch above is in
     place, so take it back down — synchronously, before the first paint. */
  function hideBannerBackdrop() {
    var instance = cmp.getInstance && cmp.getInstance();
    if (instance && !dialogIsOpen(instance)) instance.hideBackdrop();
  }

  /* The floating icon is built at init(), with an English title hardcoded. */
  function decorateIcon() {
    var icon = document.getElementById('stcm-icon');
    if (icon) icon.title = activeText.preferences.iconTitle;
  }

  /* The GTM tag appends the stylesheets and the library together, so the
     library can be ready first and flash an unstyled banner. Wait for the
     theme to parse — but never longer than a moment. */
  function whenThemeReady(callback) {
    var link = document.querySelector('link[href*="cookie-consent/elle-theme.css"]');
    if (!link) {
      callback();
      return;
    }

    var fired = false;
    function go() {
      if (fired) return;
      fired = true;
      callback();
    }

    try {
      if (link.sheet && link.sheet.cssRules) {
        go();
        return;
      }
    } catch (e) {
      /* Not parsed yet — fall through to the load event. */
    }

    link.addEventListener('load', go);
    link.addEventListener('error', go);
    setTimeout(go, 1500);
  }

  var cmp = window.silktideConsentManager;

  if (!cmp || typeof cmp.init !== 'function') {
    console.error('Ella consent: silktide-consent-manager.js did not load.');
    return;
  }

  /* Entry point for the "Cookie postavke" link in the footer. */
  window.elleCookiePreferences = function () {
    var instance = cmp.getInstance && cmp.getInstance();
    if (instance) instance.toggleModal(true);
  };

  /* Follow the site's language switcher (event dispatched from
     lib/i18n/context.tsx) so the banner is never in the wrong language. */
  window.addEventListener('elle:localechange', function (event) {
    var locale = event && event.detail;
    if (!TEXT[locale]) return;
    cmp.update(buildConfig(locale));
    demoteHeading();
    decorateIcon();
  });

  whenThemeReady(function () {
    cmp.init(buildConfig(detectLocale()));
    demoteHeading();

    if (patchInstance()) {
      hideBannerBackdrop();
      decorateIcon();
    } else {
      document.addEventListener(
        'DOMContentLoaded',
        function () {
          patchInstance();
          hideBannerBackdrop();
          decorateIcon();
        },
        { once: true }
      );
    }

    /* The footer link only renders once this fires, so it never appears as a
       dead control when GTM (and with it the banner) fails to load. */
    window.dispatchEvent(new CustomEvent('elle:consentready'));
  });
})();
