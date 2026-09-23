# Cookie banner (Silktide Consent Manager) via GTM

The banner itself is **not** bundled into the site. It is loaded by one Custom
HTML tag in the GTM container `GTM-PZ7RS7CN`, which pulls three files that the
site serves from its own domain:

| File | Role |
| --- | --- |
| `public/cookie-consent/silktide-consent-manager.js` | vendor library, v2.0.1 — do not edit |
| `public/cookie-consent/silktide-consent-manager.css` | vendor stylesheet — do not edit |
| `public/cookie-consent/elle-theme.css` | Ella look (gold/cream/ink, light + dark, pill buttons) |
| `public/cookie-consent/elle-consent.js` | consent categories + copy in BS/EN/DE, `gtag` wiring |

Copy and styling therefore change with a deploy — no container edit needed.
Only the loader below ever lives in GTM.

The GTM tag loads these by fixed path, so they cannot be content-hashed, and
Vercel's default `max-age=14400` on `public/` would keep a stale banner alive
for four hours after a fix. `vercel.json` therefore serves `/cookie-consent/*`
with `max-age=0, must-revalidate` — the browser revalidates on every load and
gets a cheap 304 when nothing changed. **If you see an old banner after a
deploy, check that header before assuming the fix did not land.**

Consent Mode v2 **defaults** are set in `app/layout.tsx` (`consentDefaultScript`),
in `<head>`, above the GTM snippet. That is deliberate: defaults have to be in
place before any Google tag runs, which a GTM tag cannot reliably guarantee.
That script also defines the global `gtag()` function the consent manager calls.
**Do not add a second "default consent state" tag in the container** — it would
race with this one.

---

## 1. The tag

**Tags → New → Tag Configuration → Custom HTML**

- Name: `Cookie banner — Silktide`
- *Support document.write*: **off**
- *Advanced Settings → Tag firing options*: **Once per page**
- *Advanced Settings → Consent Settings*: **No additional consent required**
  (the banner has to load before consent exists)

```html
<script>
(function () {
  if (window.__elleConsentBooted) return;
  window.__elleConsentBooted = true;

  var d = document;
  var head = d.head || d.documentElement;
  var base = '/cookie-consent/';

  function stylesheet(file) {
    var link = d.createElement('link');
    link.rel = 'stylesheet';
    link.href = base + file;
    head.appendChild(link);
  }

  // Order matters — the Ella theme overrides the vendor stylesheet.
  stylesheet('silktide-consent-manager.css');
  stylesheet('elle-theme.css');

  var vendor = d.createElement('script');
  vendor.src = base + 'silktide-consent-manager.js';
  vendor.async = true;
  vendor.onload = function () {
    var config = d.createElement('script');
    config.src = base + 'elle-consent.js';
    head.appendChild(config);
  };
  head.appendChild(vendor);
})();
</script>
```

## 2. The trigger

**Triggers → New → Consent Initialization – All Pages.**

This trigger exists for consent tools: it runs before every other tag on the
page. Do not use `All Pages` here.

## 3. Consent Mode v2 in the container

1. **Admin → Container Settings → Enable consent overview** (the shield icon
   appears next to Tags).
2. For every tag that is not a Google tag (Meta Pixel, TikTok, LinkedIn, custom
   HTML …) set **Consent Settings → Require additional consent for tag to
   fire**:
   - analytics tags → `analytics_storage`
   - ads / remarketing tags → `ad_storage`, `ad_user_data`, `ad_personalization`
3. Google tags (GA4, Google Ads) read Consent Mode themselves — leave them on
   *No additional consent required*; they will buffer until the update arrives.
4. If a tag needs to fire *at the moment* consent is granted, use a **Custom
   Event** trigger on the event name `stcm_consent_update` (pushed to
   `dataLayer` by the banner on every consent change).

## 4. Signals the banner sends

On accept / reject / save, and on every later page load for a returning
visitor:

```js
gtag('consent', 'update', {
  analytics_storage: 'granted' | 'denied',
  ad_storage: 'granted' | 'denied',
  ad_user_data: 'granted' | 'denied',
  ad_personalization: 'granted' | 'denied'
});
dataLayer.push({ event: 'stcm_consent_update' });
```

Categories, and what each maps to:

| Category | Toggle default | Consent Mode signals |
| --- | --- | --- |
| Neophodni / Essential | on, locked | — |
| Analitika / Analytics | pre-ticked in the dialog | `analytics_storage` |
| Marketing | off | `ad_storage`, `ad_user_data`, `ad_personalization` |

"Pre-ticked" only affects the checkbox in the preferences dialog. Nothing is
granted until the visitor presses a button — on a first visit everything stays
denied.

## 5. Testing

1. GTM **Preview** on the site → the banner should appear bottom-left,
   in the site's colours, in the language the site is showing.
2. In the console: `dataLayer` contains `consent default` with everything
   denied except `functionality_storage` / `security_storage`.
3. Press *Prihvati sve* → a `consent update` with `granted` values and a
   `stcm_consent_update` event follow.
4. Reload → the banner stays away, the update fires again from storage.
5. To test again from scratch: `silktideConsentManager.resetConsent()` in the
   console (or clear the `stcm_*` keys in localStorage).
6. After choosing, the cookie icon appears bottom-left and reopens the dialog;
   so does the footer **Cookie postavke** link. Both are absent when the banner
   failed to load.

## 6. Known trade-off

Loading the CMP through GTM means an ad blocker that blocks
`googletagmanager.com` also removes the banner. Nothing is tracked in that case
(the defaults stay denied, so it is safe), but the visitor sees no consent UI
and cannot opt in. Moving the loader into `app/layout.tsx` — a `<Script>` tag
pointing at the same four files — removes that dependency and is a small
change; the GTM route was chosen so marketing can control the banner without a
deploy.

## 7. Design notes

- Palette, radii, fonts and the light/dark switch all come from
  `elle-theme.css`; it reads the site's own `--font-sans` / `--font-display`
  variables and keys dark mode off `html.dark`, so no JS wiring is needed.
- The banner sits bottom-left because the bottom-right corner holds the
  Viber/WhatsApp floating buttons.
- Layout: Ella wordmark, headline, copy, then *Prihvati sve* and *Samo
  neophodni* side by side with *Postavke* on its own line underneath. The three
  controls do not fit on one line in a 420px banner.
- *Prihvati sve* and *Samo neophodni* are the same size — the reject option must
  not be harder to find than accept.
- A floating cookie icon sits **bottom-left**, sized and spaced to mirror the
  Viber/WhatsApp stack on the right (48px, 20/16px from the edges; 56px and
  32/32px from 1024px up). Surface background, gold glyph, fills gold on hover.
  The library shows it only after a first choice has been made, and hides it
  while the dialog is open — so it never collides with the banner, which uses
  the same corner.
- The footer **Cookie postavke** link is kept as a second entry point, as is a
  button at the bottom of `/privatnost`; all three call
  `window.elleCookiePreferences()`.
- Both the banner and the preferences dialog link to `/privatnost` — consent is
  only valid if it is informed, so the policy has to be reachable *before* the
  visitor chooses.
- Silktide's own logo and its "get this banner for free" credit link are
  removed and replaced with the Ella wordmark (`brandBanner` / `brandModal` in
  `elle-consent.js`, plus a `display:none` safety net in the stylesheet so
  neither can flash). Worth confirming this is allowed under the licence the
  banner was downloaded with.

## 8. Vendor behaviour patched at runtime

`elle-consent.js` overrides four things the library does that do not suit this
site. All four are on the prototype, so they survive a config `update()`.

| Vendor behaviour | Why it was changed |
| --- | --- |
| Dims and blurs the whole page behind the first banner, and the backdrop swallows clicks | That is a cookie wall — the site is unusable until a choice is made. The backdrop is now kept for the preferences dialog only; the banner is non-blocking. |
| Locks scrolling with `body{position:fixed}` and no offset | Snapped the page to the top for as long as the dialog was open. The offset is now preserved and the scroll position restored on close. |
| Focuses the accept button as soon as the banner appears | Stole focus from the page and painted a keyboard focus ring on every first visit. Focus is released; Tab still reaches the buttons. |
| Focuses the dialog's close button, and labels it with the banner's "open preferences" text | Put a gold ring around the X on open. Focus now goes to the dialog itself, which also carries `role="dialog"`, `aria-modal` and `aria-labelledby`; the close button gets a correct per-locale label. |

To restore the blocking backdrop on the banner, delete the `showBackdrop`
override in `patchInstance()`.
