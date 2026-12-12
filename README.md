# MedSimNorge

Astro-nettsted for **MedSimNorge** – Styringsgruppen for det nasjonale nettverket for simulering i helsetjenesten, klargjort for **EmDash CMS** og publisering på **Cloudflare Workers** (D1 + R2).

## Prosjektstruktur

- `src/pages/` – Astro-sider (`index.astro`, `[slug].astro`, `nettverkskonferanser/[slug].astro`, `404.astro`)
- `src/layouts/BaseLayout.astro` – Hovedlayout med EmDash-integrasjon og ekstern CSS
- `src/components/` – Seksjonskomponenter (`SiteHeader`, `HeroSection`, `WaveDivider`, `PillarsSection`, `MandateSection`, `ConferencesSection`, `HistorySection`, `ContactSection`, `CtaBand`, `SiteFooter`)
- `src/styles/global.css` – CSS samlet i ekstern stilfil
- `src/data/site.ts` – Standardinnhold og fallback-data før CMS-databasen er seedet
- `src/utils/emdash.ts` – Hjelpefunksjoner mot EmDash med sikker fallback
- `src/live.config.ts` – EmDash Live Content Collections-oppsett
- `src/worker.ts` – Cloudflare Workers entrypoint for EmDash
- `seed/seed.json` – Skjema og startinnhold for EmDash (`pages`, `conferences`, `team_members`, `menus`, `settings`)
- `public/assets/` – Logoer og ikoner
- `wrangler.jsonc` – Cloudflare Workers-, D1- og R2-konfigurasjon

## Lokal utvikling

1. Installer avhengigheter:

   ```bash
   npm install
   ```

2. Kopier `.env.example` til `.env` og sett `EMDASH_ENCRYPTION_KEY` (generer f.eks. med `npx emdash` eller en tilfeldig hemmelig nøkkel).

3. Generer Cloudflare-typer (valgfri første gang):

   ```bash
   npm run cf:typegen
   ```

4. Start lokal utviklingsserver:

   ```bash
   npm run dev
   ```

   - Nettsiden er tilgjengelig på `http://localhost:4321`
   - EmDash CMS-admin er tilgjengelig på `http://localhost:4321/_emdash/admin`

   Utviklingsserveren bruker fast port `4321`, som må samsvare med `EMDASH_SITE_URL` i `.env`. Hvis porten er opptatt, stopp prosessen som bruker den før du starter serveren på nytt.

   Ved første forespørsel kjører EmDash migreringer og seeder databasen fra `seed/seed.json` når databasen er tom. Teamlisten på `/om-oss` ligger i `team_members`-samlingen; et lokalt roster vises fram til samlingen har publiserte medlemmer. Seed-filen kjøres ikke automatisk på nytt for databaser som allerede er initialisert, så slike databaser må få den nye samlingen og medlemmene lagt inn separat i EmDash.

## Bygg og typesjekk

```bash
npm run typecheck
npm run build
```

## Publisering på Cloudflare

1. Logg inn med Wrangler:

   ```bash
   npx wrangler login
   ```

2. Opprett D1-database og R2-bucket (eller la første deploy opprette dem iht. `wrangler.jsonc`):

   ```bash
   npx wrangler d1 create medsimnorge-db
   npx wrangler r2 bucket create medsimnorge-media
   ```

   Oppdater `database_id` under `d1_databases` i `wrangler.jsonc` ved behov, og sett krypteringsnøkkel som secret:

   ```bash
   npx wrangler secret put EMDASH_ENCRYPTION_KEY
   ```

3. Bygg og publiser:

   ```bash
   npm run deploy
   ```
