import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { PDFParse } from "pdf-parse";
import {
  EDUCATION_IDS,
  EMPLOYER_IDS,
  formatPeriod,
  getCv,
  periods,
  PROJECT_IDS,
  publicationCitation,
  ROLE_IDS,
  roleEmployer,
  SKILL_GROUP_IDS,
  TALK_IDS,
  talkDates,
  formatYearMonth,
} from "../../docs/content/cv";
import { profile } from "../../docs/content/profile";
import type { CorpusDocument, CorpusLocale } from "./types";

const LOCALES: CorpusLocale[] = ["en", "es"];
const CONTENT_ROOT = path.join(process.cwd(), "docs/content");
const PUBLIC_ROOT = path.join(process.cwd(), "public");

async function listMdxFiles(dir: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && e.name.endsWith(".mdx"))
      .map((e) => path.join(dir, e.name));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function loadWorkDocs(): Promise<CorpusDocument[]> {
  const docs: CorpusDocument[] = [];

  for (const locale of LOCALES) {
    const files = await listMdxFiles(path.join(CONTENT_ROOT, "work", locale));
    for (const file of files) {
      const raw = await fs.readFile(file, "utf8");
      const { data, content } = matter(raw);
      const slug = path.basename(file, ".mdx");
      const title =
        typeof data.title === "string" && data.title.trim()
          ? data.title.trim()
          : slug;
      const lead = typeof data.lead === "string" ? data.lead : "";
      const text = [title, lead, content].filter(Boolean).join("\n\n");
      docs.push({
        source: "work",
        locale,
        slug,
        title,
        text,
      });
    }
  }

  return docs;
}

async function loadNoteDocs(): Promise<CorpusDocument[]> {
  const docs: CorpusDocument[] = [];

  for (const locale of LOCALES) {
    const files = await listMdxFiles(path.join(CONTENT_ROOT, "notes", locale));
    for (const file of files) {
      const raw = await fs.readFile(file, "utf8");
      const { data, content } = matter(raw);
      if (data.published !== true) continue;

      const slug = path.basename(file, ".mdx");
      const title =
        typeof data.title === "string" && data.title.trim()
          ? data.title.trim()
          : slug;
      const summary = typeof data.summary === "string" ? data.summary : "";
      const text = [title, summary, content].filter(Boolean).join("\n\n");
      docs.push({
        source: "notes",
        locale,
        slug,
        title,
        text,
      });
    }
  }

  return docs;
}

async function extractPdfText(filePath: string): Promise<string> {
  const buffer = await fs.readFile(filePath);
  const parser = new PDFParse({ data: new Uint8Array(buffer) });
  try {
    const result = await parser.getText();
    return result.text.trim();
  } finally {
    await parser.destroy();
  }
}

async function loadCvDocs(): Promise<CorpusDocument[]> {
  const docs: CorpusDocument[] = [];

  for (const locale of LOCALES) {
    const filePath = path.join(PUBLIC_ROOT, profile.cv[locale]);
    try {
      const text = await extractPdfText(filePath);
      if (!text) continue;
      docs.push({
        source: "cv",
        locale,
        slug: `cv-${locale}`,
        title: `CV (${locale.toUpperCase()})`,
        text,
      });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") continue;
      throw error;
    }
  }

  return docs;
}

type ProfileSection =
  | "experience"
  | "projects"
  | "research"
  | "publication"
  | "talks"
  | "education"
  | "skills";

type Messages = {
  Contact: {
    rows: Record<
      "email" | "location" | "languages" | "linkedin" | "github" | "availability",
      string
    >;
  };
  Home: {
    aiDemo: {
      profileSource: string;
      profileSections: Record<ProfileSection, string>;
    };
  };
};

async function loadMessages(locale: CorpusLocale): Promise<Messages> {
  const raw = await fs.readFile(
    path.join(process.cwd(), "messages", `${locale}.json`),
    "utf8",
  );
  return JSON.parse(raw) as Messages;
}

function profileText(locale: CorpusLocale, m: Messages): string {
  const { person, links } = profile;
  const cv = getCv(locale);
  const rows = m.Contact.rows;
  const sections = m.Home.aiDemo.profileSections;

  const experience = EMPLOYER_IDS.flatMap((employerId) => {
    const employer = cv.employers[employerId];
    const roles = ROLE_IDS.filter((id) => roleEmployer[id] === employerId);
    return [
      `${employer.company} · ${employer.location} · ${formatPeriod(periods[employerId], locale)} (${employer.engagement})`,
      ...(employer.description ? [employer.description] : []),
      ...roles.flatMap((roleId) => {
        const role = cv.roles[roleId];
        const heading = [role.title, role.context, formatPeriod(periods[roleId], locale)]
          .filter(Boolean)
          .join(" · ");
        return [`- ${heading}`, ...role.highlights.map((h) => `  - ${h}`)];
      }),
    ];
  });

  return [
    `${person.fullName} (${person.shortName})`,
    cv.headline,
    `${rows.location}: ${cv.location} · ${cv.remote}`,
    `${rows.email}: ${person.email}`,
    `${rows.languages}: ${cv.contact.languages}`,
    `${rows.availability}: ${cv.contact.availability}`,
    `${rows.linkedin}: ${links.linkedIn.url}`,
    `${rows.github}: ${links.github.url}`,
    "",
    cv.summary,
    "",
    sections.experience,
    ...experience,
    "",
    sections.projects,
    ...PROJECT_IDS.map(
      (id) => `- ${cv.projects[id].name}: ${cv.projects[id].summary}`,
    ),
    "",
    sections.research,
    `${cv.research.position.title} · ${cv.research.position.group}, ${cv.research.position.institution} · ${formatPeriod(periods.research, locale)}`,
    ...cv.research.highlights.map((h) => `- ${h}`),
    "",
    sections.publication,
    publicationCitation,
    "",
    sections.talks,
    ...TALK_IDS.map((id) => {
      const talk = cv.research.talks[id];
      return `- ${talk.kind}, ${talk.event}, ${talk.place} (${formatYearMonth(talkDates[id].start, locale)}): ${talk.detail}`;
    }),
    "",
    sections.education,
    ...EDUCATION_IDS.map((id) => {
      const item = cv.education[id];
      const note = item.note ? ` · ${item.note}` : "";
      return `- ${item.title}, ${item.institution} · ${formatPeriod(periods[id], locale)}${note}`;
    }),
    "",
    sections.skills,
    ...SKILL_GROUP_IDS.map(
      (id) => `- ${cv.skills[id].label}: ${cv.skills[id].items.join(", ")}`,
    ),
  ].join("\n");
}

async function loadProfileDocs(): Promise<CorpusDocument[]> {
  return Promise.all(
    LOCALES.map(async (locale) => {
      const m = await loadMessages(locale);
      return {
        source: "profile" as const,
        locale,
        slug: "profile",
        title: m.Home.aiDemo.profileSource,
        text: profileText(locale, m),
      };
    }),
  );
}

export async function loadCorpus(): Promise<CorpusDocument[]> {
  const [work, notes, cvs, profileDocs] = await Promise.all([
    loadWorkDocs(),
    loadNoteDocs(),
    loadCvDocs(),
    loadProfileDocs(),
  ]);
  return [...work, ...notes, ...cvs, ...profileDocs];
}
