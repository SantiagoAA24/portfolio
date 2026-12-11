import type {
  EducationId,
  EmployerId,
  ProjectId,
  RoleId,
  TalkId,
  WorkSlug,
} from "./ids";
import type { Period } from "./types";

export const periods: Record<
  EmployerId | RoleId | EducationId | "research",
  Period
> = {
  intelisoft: { start: "2022-10" },
  candelasoft: { start: "2025-08", end: "2026-06" },
  prisma: { start: "2025-02" },
  clientProjects: { start: "2022-10", end: "2025-01" },
  research: { start: "2022-11", end: "2025-01" },
  physics: { start: "2020-02", end: "2025-03" },
  aiMicrodegree: { start: "2023-07", end: "2024-04" },
  webDiploma: { start: "2022-03", end: "2022-11" },
};

export const talkDates: Record<TalkId, Period> = {
  ice9: { start: "2024-11" },
  qiskitFallFest: { start: "2026-11" },
};

/** Case study linked from a talk. */
export const talkWork: Partial<
  Record<TalkId, { slug: WorkSlug; project: ProjectId }>
> = {
  qiskitFallFest: { slug: "interactive-vqdds", project: "interactiveVqdds" },
};

export const roleEmployer: Record<RoleId, EmployerId> = {
  prisma: "intelisoft",
  clientProjects: "intelisoft",
  candelasoft: "candelasoft",
};

const DOI = "10.1103/wfkx-5k1p";
const ARXIV_ID = "2502.04271";

export const publication = {
  authors: "V. Vargas-Calderón, S. Acevedo-Mancera, H. Vinck-Posada",
  title:
    "Variational decision diagrams for quantum-inspired machine-learning applications",
  journal: "Physical Review A",
  volume: "113",
  article: "052431",
  year: "2026",
  doi: DOI,
  url: `https://doi.org/${DOI}`,
  arxiv: {
    id: ARXIV_ID,
    absUrl: `https://arxiv.org/abs/${ARXIV_ID}`,
    pdfUrl: `https://arxiv.org/pdf/${ARXIV_ID}`,
  },
} as const;

export type WorkLinks = { demo?: string; github?: string; paper?: string };

/** Public links per case study. Client work (ai-chatbot, robotics-interfaces) has no public code. */
export const workLinks: Record<WorkSlug, WorkLinks> = {
  "ai-chatbot": {},
  "robotics-interfaces": {},
  "small-business-apps": {},
  "quantum-papers": {},
  "interactive-vqdds": { paper: publication.url },
};

export const publicationCitation = `${publication.authors}. "${publication.title}." ${publication.journal} ${publication.volume}, ${publication.article} (${publication.year}). ${publication.url}`;
