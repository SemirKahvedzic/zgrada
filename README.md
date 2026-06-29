# ELLE Residence — web stranica za prodaju stanova

Moderna, luksuzna i brza web stranica za prodaju stanova u stambenoj zgradi
**ELLE Residence** (Doglodi, Sarajevo), izrađena za agenciju **ON TIME**.

Dizajn inspirisan Apple / Tesla estetikom: puno bijelog prostora, velike
fotografije, elegantna tipografija (Cormorant Garamond + Inter), zlatno-grafitna
paleta i suptilne Framer Motion animacije. Cijela stranica je optimizovana za
konverziju posjetilaca u zainteresovane kupce.

## Tehnologije

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **TailwindCSS 3** (dark/light, semantički tokeni)
- **Framer Motion** (parallax, reveal, stagger, lightbox)
- **next/image** (AVIF/WebP, lazy loading, preload hero slike)
- **nodemailer** (email notifikacije)
- SEO: metadata, Open Graph, Twitter Cards, JSON-LD (schema.org), sitemap, robots, manifest
- i18n: **Bosanski / Engleski / Njemački** (bez vanjske biblioteke)

## Pokretanje

```bash
npm install
cp .env.local.example .env.local   # popuniti vrijednosti (vidi ispod)
npm run dev                         # razvoj na http://localhost:3000
```

Za produkciju:

```bash
npm run build
npm run start
```

## Varijable okruženja (`.env.local`)

| Varijabla | Opis |
|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | SMTP server za slanje emaila |
| `INQUIRY_TO` | Email na koji stižu upiti (npr. `info@ontime.ba`) |
| `INQUIRY_FROM` | Pošiljalac u emailu |
| `NEXT_PUBLIC_SITE_URL` | Javni URL (za SEO/canonical/sitemap) |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Pristup admin panelu |
| `ADMIN_SESSION_SECRET` | Tajni ključ za potpis sesije (dug, nasumičan string) |

> Bez SMTP konfiguracije upiti se **i dalje spremaju** (vidljivi u admin panelu),
> ali email se ne šalje — u konzoli se ispiše upozorenje.

## Sekcije stranice

Hero (parallax) · O projektu · Stanovi (status: zelena/narandžasta/crvena, detalji u modalu) ·
Galerija (masonry + fullscreen lightbox) · Zašto ELLE · Lokacija (Google Maps + udaljenosti) ·
Iskustva kupaca · FAQ · Uskoro / Newsletter · Kontakt forma (+ success modal).

Dodatno: sticky navbar, hamburger meni, dark/light mode, 3 jezika, WhatsApp dugme,
sticky mobilni CTA, poziv jednim klikom, preuzimanje PDF brošure, dijeljenje.

## Admin panel

- URL: **`/admin`** (prijava na `/admin/login`)
- Pregled svih pristiglih upita (ime, kontakt, stan, poruka, datum, IP)
- **Export u CSV i Excel (.xls)**
- Promjena **statusa** i **cijene** stanova — odmah se odražava na javnoj stranici
- Odjava

Default kredencijali (promijeniti u `.env.local`): `admin` / `admin`.

## Email notifikacija

Na svaki upit šalje se profesionalno oblikovan HTML email vlasniku sa subjectom
**„Nova zainteresovana osoba za kupovinu stana“**, koji sadrži ime, prezime,
telefon, email, datum, vrijeme, IP adresu, stan od interesa i poruku.

## Slike i podaci

- Fotografije: `public/images/` (eksterijeri, render, posteri, tlocrti).
- Stanovi: `lib/data/apartments.ts` (8 jedinica, tip A 57,49 m² / tip B 63,14 m²).
- Sadržaj/lokacija/FAQ/testimoniali: `lib/data/content.ts`, `lib/data/site.ts`.
- Prijevodi: `lib/i18n/dictionaries.ts`.
- Brošura (PDF): `public/brochure/elle-residence-brosura.pdf` (placeholder — zamijeniti pravom).

### Dodavanje novih stanova / slika
Uredi `lib/data/apartments.ts` (stanovi) i `lib/data/gallery.ts` (galerija), dodaj
slike u `public/images/`. Statusi i cijene se mogu mijenjati i kroz admin panel
(spremaju se u `data/overrides.json`).

## Deploy na Netlify

Projekat sadrži `netlify.toml` koji uključuje zvanični **`@netlify/plugin-nextjs`**
(bez njega Netlify vraća 404 jer aplikacija koristi SSR + API rute, nije statički export).

**Obavezno postaviti Environment varijable u Netlify** (Site settings → Environment variables):
`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `INQUIRY_TO`,
`INQUIRY_FROM`, `NEXT_PUBLIC_SITE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`,
`ADMIN_SESSION_SECRET`. Nakon dodavanja → **Trigger deploy**.

> ✅ **Trajnost na Netlify rješava Neon (Postgres).** Postavi `DATABASE_URL` (vidi
> dolje) i upiti + izmjene stanova se trajno čuvaju u bazi — admin panel ih čita
> normalno. Bez `DATABASE_URL`, aplikacija pada na lokalne JSON fajlove (samo za
> lokalni razvoj; na Netlify-u nije trajno).

## Deploy na Vercel

Aplikacija radi na Vercelu bez izmjena koda — Vercel automatski prepoznaje Next.js
(`netlify.toml` se na Vercelu ignoriše, ne smeta). Koraci:

1. **Import** repozitorija na [vercel.com](https://vercel.com) (New Project → odaberi GitHub repo).
2. Framework Preset: **Next.js** (auto). Build command i output ostaju zadani — ništa ne mijenjati.
3. **Environment Variables** (Project Settings → Environment Variables) — iste kao za Netlify:
   `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`,
   `ADMIN_SESSION_SECRET`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`,
   `SMTP_PASS`, `INQUIRY_TO`, `INQUIRY_FROM`.
4. **Deploy.** Baza (Neon) je ista — tabele već postoje.

> ℹ️ **Limit uploada:** Vercel serverless funkcije imaju limit od ~4.5 MB na tijelo
> zahtjeva, pa je maksimalna veličina slike za upload **4 MB** (vrijedi i za Netlify).
> Za veće slike koristi web-optimizovane verzije (preporuka ≤1920px).

> 💡 Vercel ima i zvaničnu **Neon** integraciju (Storage → Neon) koja može sama
> postaviti `DATABASE_URL`; ili jednostavno zalijepi postojeći connection string.

## Baza podataka — Neon (Postgres)

Za trajno čuvanje upita i izmjena stanova koristi se **Neon** (serverless Postgres),
preko `@neondatabase/serverless` (HTTP driver, idealan za Netlify funkcije).

**Postavljanje:**
1. Na [neon.tech](https://neon.tech) kreiraj projekt i kopiraj **pooled** connection string.
2. Dodaj ga kao `DATABASE_URL` u `.env.local` (lokalno) i u Netlify Environment variables.
3. Inicijaliziraj šemu (kreira tabele `inquiries` i `apartment_overrides`):
   ```bash
   npm run db:init
   ```
   Šema se i automatski kreira pri prvom upitu (idempotentno, `CREATE TABLE IF NOT EXISTS`).

Tabele:
- `inquiries` — svaki poslani kontakt upit (ime, telefon, email, stan, poruka, IP, vrijeme).
- `apartment_overrides` — status i cijena stanova izmijenjeni iz admin panela.

## Perzistencija podataka

Upiti se spremaju u `data/inquiries.json`, a izmjene stanova u `data/overrides.json`
(fajlovi su u `.gitignore`). Za produkciju sa više instanci preporučuje se baza
podataka (npr. Postgres/Prisma) ili CRM integracija — kod je modularan za zamjenu
sloja u `lib/server/`.

## Performanse

Optimizovane slike (AVIF/WebP), lazy loading, preload hero slike, self-hosted fontovi,
code splitting (Next.js), minimalan JS, agresivan cache za statičke resurse
(`next.config.mjs`). Cilj: Lighthouse 95+.
```
# Lighthouse provjera (nakon `npm run build && npm run start`)
npx lighthouse http://localhost:3000 --view
```

---

© 2026 ELLE Residence · ON TIME agencija za nekretnine · Doglodi, Sarajevo
