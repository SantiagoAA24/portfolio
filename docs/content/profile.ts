/**
 * Locale-independent profile data. Translatable copy lives in messages/*.json;
 * case studies and notes live in the MDX files next to this one.
 */

export type ProfileLocale = "en" | "es";

/** A value that is the same in every locale, or differs per locale. */
export type Localized = string | Record<ProfileLocale, string>;

export function localize(value: Localized, locale: string): string {
  if (typeof value === "string") return value;
  return value[locale as ProfileLocale] ?? value.en;
}

const ARXIV_ID = "2502.04271";

export const profile = {
  person: {
    shortName: "Santiago Acevedo",
    fullName: "Andres Santiago Acevedo Mancera",
    brand: "santiago.acevedo",
    email: "santiago.acevedo.m24@gmail.com",
    portraitPath: "/portrait.png",
    location: "Bogotá, Colombia",
    locality: "Bogotá",
    country: "CO",
    timezone: "UTC−5",
  },
  links: {
    linkedIn: {
      url: "https://www.linkedin.com/in/andres-santiago-acevedo-mancera",
      handle: "andres-santiago-acevedo-mancera",
    },
    github: {
      url: "https://github.com/SantiagoAA24",
      handle: "SantiagoAA24",
    },
  },
  /** Paths under public/. The RAG ingest reads the same files. */
  cv: {
    en: "/cv/en.pdf",
    es: "/cv/es.pdf",
  },
  whoami: {
    stack: "React · TS · FastAPI",
    ai: "OpenAI · RAG · Pinecone",
  },
  stats: {
    shippingSince: "2022",
    clientCountries: "3",
    preprints: "1",
    posters: "1",
    researchYears: "2022—25",
  },
  research: {
    arxiv: {
      id: ARXIV_ID,
      absUrl: `https://arxiv.org/abs/${ARXIV_ID}`,
      pdfUrl: `https://arxiv.org/pdf/${ARXIV_ID}`,
    },
    paper: {
      title:
        "Variational decision diagrams for quantum-inspired machine learning applications",
      authors:
        "Santiago Acevedo-Mancera, Vladimir Vargas-Calderón, Herbert Vinck-Posada",
    },
    poster: {
      title: "Variational Decision Diagrams Quantum States",
    },
    university: "Universidad Nacional de Colombia",
  },
  stack: {
    frontend: ["React", "TypeScript", "Figma", "HTML · CSS"],
    backend: [
      "FastAPI",
      "PostgreSQL",
      "Node.js",
      { en: ".NET APIs (consuming)", es: ".NET APIs (consumo)" },
    ],
    ai: [
      "OpenAI API",
      "RAG · Pinecone",
      "Azure OpenAI",
      { en: "Computer vision", es: "Visión por computadora" },
    ],
    infra: ["Docker · CI/CD", "AWS · Azure", "Railway", "GitHub"],
  },
  /** Titles and places are translated in messages (Research.background.items). */
  education: [
    { key: "physics", dates: "2020 — 2025" },
    { key: "researcher", dates: "2022 — 2025" },
    { key: "ai", dates: "2023 — 2024" },
    { key: "diploma", dates: "2022" },
  ],
} as const;

export type StackColumn = keyof typeof profile.stack;
export type EducationKey = (typeof profile.education)[number]["key"];
