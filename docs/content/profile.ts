/**
 * Locale-independent identity data. Professional content (experience,
 * research, skills...) lives in ./cv; case studies and notes in the MDX files.
 */

export type ProfileLocale = "en" | "es";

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
      url: "https://www.linkedin.com/in/andres-santiago-acevedo-mancera/",
      handle: "andres-santiago-acevedo-mancera",
    },
    github: {
      url: "https://github.com/SantiagoAA24",
      handle: "SantiagoAA24",
    },
  },
  /** Downloadable CV paths under public/. RAG indexes docs/content/cv, not these PDFs. */
  cv: {
    en: "/cv/Santiago-Acevedo-CV-EN.pdf",
    es: "/cv/Santiago-Acevedo-CV-ES.pdf",
  },
} as const;
