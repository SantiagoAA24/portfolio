import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { PDFParse } from "pdf-parse";
import {
  localize,
  profile,
  type EducationKey,
  type StackColumn,
} from "../../docs/content/profile";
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
      if (data.draft === true) continue;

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

type Messages = {
  Contact: {
    role: string;
    languages: string;
    rows: Record<"email" | "location" | "languages" | "linkedin" | "github", string>;
  };
  Home: {
    stack: { title: string } & Record<StackColumn, { title: string }>;
    aiDemo: { profileSource: string };
  };
  Research: {
    publications: { title: string; posterBody: string };
    background: {
      title: string;
      items: Record<EducationKey, { title: string; place: string }>;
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
  const { person, links, research, stack, education } = profile;
  const contact = m.Contact;
  const res = m.Research;
  const stackColumns = Object.keys(stack) as StackColumn[];

  return [
    `${person.fullName} (${person.shortName})`,
    contact.role,
    `${contact.rows.email}: ${person.email}`,
    `${contact.rows.location}: ${person.location} · ${person.timezone}`,
    `${contact.rows.languages}: ${contact.languages}`,
    `${contact.rows.linkedin}: ${links.linkedIn.url}`,
    `${contact.rows.github}: ${links.github.url}`,
    "",
    m.Home.stack.title,
    ...stackColumns.map(
      (col) =>
        `- ${m.Home.stack[col].title}: ${stack[col]
          .map((item) => localize(item, locale))
          .join(", ")}`,
    ),
    "",
    res.publications.title,
    `- ${research.paper.title}. ${research.paper.authors}. arXiv:${research.arxiv.id} (${research.arxiv.absUrl})`,
    `- ${research.poster.title}. ${res.publications.posterBody}`,
    "",
    res.background.title,
    ...education.map(
      ({ key, dates }) =>
        `- ${dates}: ${res.background.items[key].title}, ${res.background.items[key].place}`,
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
