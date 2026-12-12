import type { ImageValue } from "emdash";

export interface NavLink {
  label: string;
  url: string;
  target?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  position: string;
  portrait: ImageValue | string;
}

export interface ConferenceItem {
  slug: string;
  title: string;
  year: number;
  city: string;
  dates?: string;
  host?: string;
  chair?: string;
  registrationStatus?: string;
  featured?: boolean;
  summary?: string;
  bodyParagraphs?: string[];
}

export interface PageContentFallback {
  slug: string;
  title: string;
  kicker: string;
  lead: string;
  paragraphs: string[];
}

export const SITE_DEFAULTS = {
  title: "MedSimNorge",
  fullTitle: "MedSimNorge – nasjonalt nettverk for simulering i helsetjenesten",
  description:
    "MedSimNorge er styringsgruppen for det nasjonale nettverket for simulering i helsetjenesten. Nettverkskonferanse, erfaringsutveksling og samarbeid mellom fire søyler.",
  brandAlt: "MedSimNorge – nasjonalt simuleringsnettverk",
  footerDescription:
    "Hjemmeside for Styringsgruppen for det nasjonale nettverket for simulering i helsetjenesten.",
};

export const PRIMARY_NAV_FALLBACK: NavLink[] = [
  { label: "Om oss", url: "/#om-oss" },
  { label: "Oppdrag", url: "/#mandat" },
  { label: "Nettverkskonferanser", url: "/#konferanse" },
  { label: "Kontakt oss", url: "/#kontakt" },
];

export const FOOTER_LINKS_FALLBACK: NavLink[] = [
  { label: "Historie", url: "/historie" },
  { label: "Vedtekter", url: "/vedtekter" },
  { label: "Mandat", url: "/mandat" },
  { label: "Personvernerklæring", url: "/personvern" },
];

export const PILLARS = [
  {
    index: "SØYLE 01",
    title: "Spesialist og prehospital",
    description: "De regionale helseforetakene, sykehus og ambulansetjenester.",
    icon: "hospital",
  },
  {
    index: "SØYLE 02",
    title: "Primærhelsetjenesten",
    description: "Kommuner, legevakt, fastlegekontor og øvrig kommunal helsetjeneste.",
    icon: "clinic",
  },
  {
    index: "SØYLE 03",
    title: "Utdanning",
    description: "Universitet og høgskoler som integrerer simulering i utdanningsløp.",
    icon: "education",
  },
  {
    index: "SØYLE 04",
    title: "Øvrige miljøer",
    description: "Stiftelser, frivillige, uavhengige organisasjoner, forsvaret og liknende.",
    icon: "community",
  },
] as const;

export const MANDATE_ITEMS = [
  {
    title: "Årlig nettverkskonferanse og årsmøte",
    description: "Støtte og legge til rette for en samling som treffer alle fire søyler.",
  },
  {
    title: "Oversikt over aktivitet",
    description: "Holde seg orientert om hva som skjer innenfor hver søyle.",
  },
  {
    title: "Deling av informasjon",
    description: "Drifte nettsiden med informasjon om konferansen og nettverket.",
  },
  {
    title: "Kvalitet og standardisering",
    description: "Bidra til evaluering, standardisering og sertifisering der det er hensiktsmessig.",
  },
] as const;

export const HISTORY_MILESTONES = [
  {
    year: "2012",
    description:
      "Arbeidsgruppe med representanter fra de fire regionale helseforetakene og universiteter/høgskoler.",
  },
  {
    year: "2016",
    description: "Første nasjonale nettverkskonferanse på Ahus. MedSimNorge etableres som nettverk.",
  },
  {
    year: "I dag",
    description: "Årlig konferanse og årsmøte, med vertskap som rullerer mellom landets regioner.",
  },
] as const;

export const CONFERENCES_FALLBACK: ConferenceItem[] = [
  {
    slug: "nettverkskonferansen-2027",
    title: "Nettverkskonferansen 2027",
    year: 2027,
    city: "Trondheim",
    dates: "26.–27. mai 2027",
    host: "St. Olavs hospital",
    chair: "Stine Gundrosen",
    registrationStatus: "Kommer utover høsten",
    featured: true,
    summary:
      "26. og 27. mai 2027 på St. Olavs hospital. Stine Gundrosen (NTNU/St Olavs) leder konferansen. Program og påmelding kommer fortløpende utover høsten.",
    bodyParagraphs: [
      "Nettverkskonferansen 2027 arrangeres i Trondheim 26.–27. mai 2027 med St. Olavs hospital som vertskap.",
      "Konferansen samler deltakere fra alle fire søyler – spesialisthelsetjeneste og prehospital tjeneste, primærhelsetjenesten, utdanningssektoren og øvrige miljøer – til erfaringsutveksling og nettverksbygging.",
      "Konferanseleder er Stine Gundrosen (NTNU / St. Olavs hospital). Program og påmelding publiseres fortløpende utover høsten.",
    ],
  },
  {
    slug: "nettverkskonferansen-2026",
    title: "Nettverkskonferansen 2026",
    year: 2026,
    city: "Bodø",
    host: "Nord universitet / Nordlandssykehuset",
    summary: "Arrangert i Bodø i samarbeid mellom Nord universitet og Nordlandssykehuset.",
    bodyParagraphs: [
      "Nettverkskonferansen 2026 ble arrangert i Bodø med Nord universitet og Nordlandssykehuset som vertskap.",
    ],
  },
  {
    slug: "nettverkskonferansen-2025",
    title: "Nettverkskonferansen 2025",
    year: 2025,
    city: "Hamar",
    host: "INN",
    summary: "Arrangert på Hamar med Universitetet i Innlandet (INN) som vertskap.",
    bodyParagraphs: [
      "Nettverkskonferansen 2025 ble arrangert på Hamar med Høgskolen/Universitetet i Innlandet (INN) som vertskap.",
    ],
  },
  {
    slug: "nettverkskonferansen-2024",
    title: "Nettverkskonferansen 2024",
    year: 2024,
    city: "Bergen",
    host: "UiB",
    summary: "Arrangert i Bergen med Universitetet i Bergen (UiB) som vertskap.",
    bodyParagraphs: [
      "Nettverkskonferansen 2024 ble arrangert i Bergen med Universitetet i Bergen (UiB) som vertskap.",
    ],
  },
  {
    slug: "nettverkskonferansen-2023",
    title: "Nettverkskonferansen 2023",
    year: 2023,
    city: "Trondheim",
    host: "NTNU",
    summary: "Arrangert i Trondheim med NTNU som vertskap.",
    bodyParagraphs: [
      "Nettverkskonferansen 2023 ble arrangert i Trondheim med NTNU som vertskap.",
    ],
  },
  {
    slug: "nettverkskonferansen-2022",
    title: "Nettverkskonferansen 2022",
    year: 2022,
    city: "Alta",
    host: "UNN",
    summary: "Arrangert i Alta med Universitetssykehuset Nord-Norge (UNN) som vertskap.",
    bodyParagraphs: [
      "Nettverkskonferansen 2022 ble arrangert i Alta med Universitetssykehuset Nord-Norge (UNN) som vertskap.",
    ],
  },
];

export const TEAM_FALLBACK: TeamMember[] = [
  {
    id: "member-hilde-stuedahl-mohn",
    name: "Hilde Stuedahl Mohn",
    role: "Leder av MedSimNorge",
    position:
      "Intensivsykepleier · Seksjonsleder ved Medisinsk Simulatorsenter og universitetslektor ved NTNU · St. Olavs hospital",
    portrait: "/assets/team/hilde-stuedahl-mohn.webp",
  },
  {
    id: "member-ingunn-almli-overeng",
    name: "Ingunn Almli Øvereng",
    role: "Varamedlem",
    position: "HF-koordinator · Helse Nord-Trøndelag HF",
    portrait: "/assets/team/ingunn-almli-overeng.webp",
  },
  {
    id: "member-guttorm-brattebo",
    name: "Guttorm Brattebø",
    role: "Styringsgruppemedlem",
    position:
      "Seksjonsoverlege og leder for KoKom, Kirurgisk serviceklinikk, Haukeland universitetssjukehus · Professor II, Universitetet i Bergen",
    portrait: "/assets/team/guttorm-brattebo.webp",
  },
  {
    id: "member-kristoffer-oksenvag-sand",
    name: "Kristoffer Øksenvåg Sand",
    role: "Varamedlem",
    position:
      "Førsteamanuensis · Institutt for helsevitenskap i Ålesund, NTNU",
    portrait: "/assets/team/kristoffer-oksenvag-sand.webp",
  },
  {
    id: "member-mette-sophie-klev",
    name: "Mette Sophie Klev",
    role: "Styringsgruppemedlem",
    position: "Primær fagrådgiver · USHT Oslo",
    portrait: "/assets/team/mette-sophie-klev.webp",
  },
  {
    id: "member-richard-hardeland-skara",
    name: "Richard Hardeland Skåra",
    role: "Varamedlem",
    position: "Primær simkoordinator · USHT Agder",
    portrait: "/assets/team/richard-hardeland-skara.webp",
  },
  {
    id: "member-geir-joran-sara",
    name: "Geir Jøran Sara",
    role: "Styringsgruppemedlem",
    position:
      "Ambulansefagarbeider ved Finnmarkssykehuset, Alta bilambulanse · Første-BEST-veileder",
    portrait: "/assets/team/geir-joran-sara.webp",
  },
  {
    id: "member-stine-gundrosen",
    name: "Stine Gundrosen",
    role: "Leder for Nettverkskonferansen 2027",
    position:
      "Intensivsykepleier, PhD · Avdelingssjef ved Medisinsk Simulatorsenter · St. Olavs hospital",
    portrait: "/assets/team/stine-gundrosen.webp",
  },
  {
    id: "member-hakon-tronnes",
    name: "Håkon Trønnes",
    role: "Styringsgruppemedlem",
    position:
      "Anestesilege og webredaktør for MedSimNorge · Helse Nord-Trøndelag og MediWeb Solutions",
    portrait: "/assets/team/hakon-tronnes.webp",
  },
];

export const PAGES_FALLBACK: Record<string, PageContentFallback> = {
  "om-oss": {
    slug: "om-oss",
    title: "Om oss",
    kicker: "Styringsgruppen",
    lead: "MedSimNorge er navnet på styringsgruppen for det nasjonale nettverket for simulering i helsetjenesten.",
    paragraphs: [
      "Nettverket kobler sammen miljøer som bruker simuleringsbasert læring på tvers av spesialisthelsetjeneste og prehospital tjeneste, primærhelsetjenesten, universiteter og høgskoler samt øvrige aktører.",
      "MedSimNorge er et ideelt, uformelt nettverk. For generelle spørsmål om simulering som metode, artikkeltips eller lokale kurs henvises det til de regionale nettverkene eller den enkelte simuleringsenheten.",
    ],
  },
  historie: {
    slug: "historie",
    title: "Historie",
    kicker: "Bakgrunn",
    lead: "Fra en nasjonal arbeidsgruppe i 2012 til et etablert nettverk med årlig konferanse.",
    paragraphs: [
      "I 2012 ble det opprettet en arbeidsgruppe med representanter fra de fire regionale helseforetakene samt universiteter og høgskoler.",
      "I 2016 ble den første nasjonale nettverkskonferansen arrangert på Akershus universitetssykehus (Ahus), og MedSimNorge ble etablert som et nasjonalt nettverk.",
      "I dag arrangeres nettverkskonferansen og årsmøtet årlig, med vertskap som rullerer mellom landets regioner.",
    ],
  },
  mandat: {
    slug: "mandat",
    title: "Mandat",
    kicker: "Oppdrag",
    lead: "MedSimNorge skal styrke integreringen av simulering i helsetjenesten og utdanningene.",
    paragraphs: [
      "Styringsgruppen skal støtte og legge til rette for en årlig nettverkskonferanse og årsmøte som treffer alle fire søyler.",
      "Gruppen skal holde seg orientert om aktivitet innenfor hver søyle, drifte nettsiden med informasjon om konferansen og nettverket, og bidra til evaluering, standardisering og sertifisering der det er hensiktsmessig.",
    ],
  },
  vedtekter: {
    slug: "vedtekter",
    title: "Vedtekter",
    kicker: "Styring",
    lead: "Rammer og organisering for det nasjonale simuleringsnettverket MedSimNorge.",
    paragraphs: [
      "Vedtekter for MedSimNorge legges inn og vedlikeholdes direkte via EmDash CMS.",
    ],
  },
  personvern: {
    slug: "personvern",
    title: "Personvernerklæring",
    kicker: "Personvern",
    lead: "Informasjon om hvordan MedSimNorge behandler personopplysninger på nettstedet.",
    paragraphs: [
      "Nettstedet er en informasjonsside for det nasjonale nettverket MedSimNorge. Fullstendig personvernerklæring vedlikeholdes via EmDash CMS.",
    ],
  },
};

export const CONTACT_INFO = {
  leaderName: "Hilde Stuedahl Mohn",
  leaderRole:
    "Intensivsykepleier, seksjonsleder Medisinsk Simulatorsenter / universitetslektor NTNU, St Olavs hospital.",
  leaderEmail: "hilde.stuedahl.mohn@stolav.no",
};
