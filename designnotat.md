# Designnotat – MedSimNorge (revidert)

Prototype: `nettsted/index.html`. Utgangspunkt: logoforslag 1, «Puls-M», men med **riktig posisjonering**: MedSimNorge er styringsgruppen for det nasjonale, ideelle nettverket for simulering i helsetjenesten – ikke et firma som selger simulering.

## Kildegrunnlag
Innholdet er hentet fra dagens medsimnorge.no: forsiden, `/om-oss`, `/historie`, `/mandat`, `/vedtekter`, `/nettverkskonferanser` og konferansesidene for 2026 og 2027. Konferansedatoer, vertskap, navn og mandat er gjengitt derfra.

## Hva som ble endret fra første utkast
- Fjernet kommersielle formuleringer: «Book en demo», «Se tjenestene våre», «post@medsimnorge.no», «simuleringsrom 02 · LIVE» og oppdiktede nøkkeltall.
- Hero-visningen er ikke lenger en «pasientmonitor», men et **konferansekort** for Nettverkskonferansen 2027 i Trondheim.
- Hovedbudskapet er nettverk, erfaringsutveksling og de fire søylene – ikke salg av kurs eller simuleringsdager.
- Kontaktdelen sier eksplisitt at generelle fagspørsmål henvises til regionale nettverk/simuleringsenheter, slik dagens kontaktside gjør.
- Logoen i nettstedet har fått taglinen **«NASJONALT SIMULERINGSNETTVERK»**. Selve puls‑M‑symbolet er uendret.

## Informasjonsarkitektur
1. **Hero** – posisjonering + neste konferanse.
2. **Om oss** – de fire søylene: spesialist/prehospital, primærhelsetjenesten, utdanning, øvrige miljøer.
3. **Oppdrag** – fire punkter fra mandatet.
4. **Nettverkskonferanser** – 2027 med lenke, samt oversikt over tidligere konferanser.
5. **Historie** – tidslinje 2012 → 2016 → i dag.
6. **Kontakt oss** – korrekt henvisning til e-postadresser på Om oss + leder.
7. **CTA + footer** – lenke til konferansesiden, vedtekter/mandat/personvern og kreditering til MediWeb Solutions.

## Farger og typografi
| Rolle | Hex | Bruk |
|---|---|---|
| Primær mørk | `#0B2545` | Tekst, konferansekort, footer |
| Primær accent | `#14B8A6` | Knapper, ikoner, pulskurve |
| Lys accent | `#5EEAD4` | Aksenter i mørke flater, hover |
| Lys flate | `#E6F7F6` | Ikonbakgrunner, timeline-markører |
| Bakgrunn | `#F7FAFC` | Siden generelt |
| Flate | `#FFFFFF` | Kort og paneler |
| Muted tekst | `#5B7186` | Brødtekst og sekundærinfo |
| Linje | `#DCE6EE` | Kortkanter, skillelinjer |

Systemfont-stack: `Segoe UI, Arial, Helvetica, sans-serif`. Overskrifter har stram letter-spacing (`-0.03em`) og tett linjehøyde. Brødtekst `1.6`.

## Komponenter
- **Konferansekort:** mørk flate med puls‑motiv nederst, dato, vertskap og konferanseleder. Erstatter den kommersielle hero-visualen.
- **Søylekort:** fire kort mednummerert «SØYLE 01–04» og enkelt ikon.
- **Mandatliste:** to kolonner med sjekkmerke, hentet fra mandatets punktliste.
- **Tidslinje:** tre milestoner med pulspunkter, fra arbeidsgruppen i 2012 til etableringen i 2016 og dagens rullerende konferanse.
- **Bølgedivider:** pulsmotivet fra logoen, lav opacity.

## Responsivt oppsett
- Desktop: tokolonnet hero, fire søylekort, to kolonner for mandat/konferanse/kontakt.
- Under 980px: søylekort i to kolonner, konferanse- og kontaktgrid stabler seg.
- Under 900px: hero stabler seg, tidslinje og mandat i én kolonne.
- Under 760px: meny bak «Meny»-knapp med enkel JS-toggle.
- Under 560px: alle kort i én kolonne, knapper i full bredde.

## Neste steg
1. Verifisere styringsgruppens sammensetning for 2026–27 før navnene publiseres (dagens side viser 2024–25).
2. Oppdatere 2027-siden med program og påmelding når det foreligger.
3. Velge profilfont og konvertere tekst i logoen til kurver.
4. Tilgjengelighetssjekk: kontrast, fokusmarkering, tastaturnavigasjon og `aria`-attributter før publisering.
