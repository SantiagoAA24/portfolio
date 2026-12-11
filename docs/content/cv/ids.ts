export const CV_LOCALES = ["en", "es"] as const;
export type CvLocale = (typeof CV_LOCALES)[number];

export const EMPLOYER_IDS = ["intelisoft", "candelasoft"] as const;
export type EmployerId = (typeof EMPLOYER_IDS)[number];

export const ROLE_IDS = ["prisma", "clientProjects", "candelasoft"] as const;
export type RoleId = (typeof ROLE_IDS)[number];

export const PROJECT_IDS = [
  "smallBusinessApps",
  "quantumPapers",
  "interactiveVqdds",
] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];

export const WORK_SLUGS = [
  "ai-chatbot",
  "robotics-interfaces",
  "small-business-apps",
  "quantum-papers",
  "interactive-vqdds",
] as const;
export type WorkSlug = (typeof WORK_SLUGS)[number];

export const RESEARCH_AREA_IDS = ["vdd", "qaoaVqe", "nqfs"] as const;
export type ResearchAreaId = (typeof RESEARCH_AREA_IDS)[number];

export const TALK_IDS = ["ice9", "qiskitFallFest"] as const;
export type TalkId = (typeof TALK_IDS)[number];

export const EDUCATION_IDS = ["physics", "aiMicrodegree", "webDiploma"] as const;
export type EducationId = (typeof EDUCATION_IDS)[number];

export const SKILL_GROUP_IDS = [
  "languages",
  "frontend",
  "backend",
  "ai",
  "aiDev",
  "data",
  "cloud",
  "spoken",
] as const;
export type SkillGroupId = (typeof SKILL_GROUP_IDS)[number];

export const HERO_FACT_IDS = [
  "location",
  "remote",
  "since",
  "clients",
  "paper",
  "ai",
] as const;
export type HeroFactId = (typeof HERO_FACT_IDS)[number];
