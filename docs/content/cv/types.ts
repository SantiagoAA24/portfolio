import type {
  EducationId,
  EmployerId,
  ProjectId,
  ResearchAreaId,
  RoleId,
  SkillGroupId,
  TalkId,
} from "./ids";

/** Year and month, e.g. "2022-10". An open `end` means "present". */
export type YearMonth = `${number}-${number}`;
export type Period = { start: YearMonth; end?: YearMonth };

/**
 * Translatable professional content. Both locale files must satisfy this
 * type; locale-independent facts (dates, URLs, authors) live in shared.ts.
 */
export interface CvContent {
  headline: string;
  location: string;
  remote: string;
  summary: string;
  hero: {
    title: string;
    subtitle: string;
    stack: readonly string[];
    /** `location` and `remote` reuse the top-level fields; `since` is completed with the start year from shared.ts. */
    facts: { sincePrefix: string; clients: string; paper: string; ai: string };
  };
  employers: Record<
    EmployerId,
    { company: string; location: string; engagement: string; description?: string }
  >;
  roles: Record<
    RoleId,
    { title: string; context?: string; highlights: readonly string[] }
  >;
  projects: Record<ProjectId, { name: string; summary: string }>;
  research: {
    position: { title: string; group: string; institution: string };
    homeBody: string;
    lead: string;
    highlights: readonly string[];
    publicationLabel: string;
    stats: {
      publicationValue: string;
      publicationCaption: string;
      talksCaption: string;
      yearsCaption: string;
      degreeValue: string;
    };
    areas: Record<ResearchAreaId, { meta: string; title: string; body: string }>;
    talks: Record<
      TalkId,
      { kind: string; event: string; place: string; detail: string }
    >;
  };
  education: Record<
    EducationId,
    { title: string; institution: string; note?: string }
  >;
  skills: Record<SkillGroupId, { label: string; items: readonly string[] }>;
  contact: {
    role: string;
    languages: string;
    availability: string;
    lookingFor: readonly string[];
  };
  labels: { present: string };
}
