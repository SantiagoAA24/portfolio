import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import { mdxComponents } from "@/components/mdx";
import { caseBlocks } from "@/components/work/CaseBlocks";
import { WORK_SLUGS, workLinks, type WorkLinks, type WorkSlug } from "@/docs/content/cv";

export { WORK_SLUGS, type WorkLinks, type WorkSlug };

export type ArchitectureStep = {
  label: string;
  accent?: boolean;
};

export type ArchitectureNode =
  | ArchitectureStep
  | { parallel: ArchitectureStep[] };

export type CaseFrontmatter = {
  title: string;
  titleAccent: string;
  lead: string;
  category: string;
  order: number;
  featured: boolean;
  /** Client work has no public code or screenshots. */
  clientWork: boolean;
  role: string;
  context: string;
  metaThird: {
    label: string;
    value: string;
    accent?: boolean;
  };
  builtWith: string[];
  architecture: {
    caption: string;
    rows: ArchitectureNode[][];
  };
  next: {
    kind: "case" | "path";
    slug?: WorkSlug;
    path?: string;
    label: string;
    title: string;
  };
  contactHeadline: string;
  card: {
    context: string;
    result: string;
    tags: string[];
    pipeline: ArchitectureNode[];
  };
};

export type CaseSummary = {
  slug: WorkSlug;
  frontmatter: CaseFrontmatter;
  links: WorkLinks;
};

export function isWorkSlug(value: string): value is WorkSlug {
  return (WORK_SLUGS as readonly string[]).includes(value);
}

export function getWorkSlugs(): readonly WorkSlug[] {
  return WORK_SLUGS;
}

export function getWorkLinks(slug: WorkSlug): WorkLinks {
  return workLinks[slug];
}

function contentPath(locale: string, slug: WorkSlug): string {
  return path.join(
    process.cwd(),
    "docs/content/work",
    locale,
    `${slug}.mdx`,
  );
}

async function readCase(
  locale: string,
  slug: WorkSlug,
): Promise<{ frontmatter: CaseFrontmatter; body: string }> {
  const source = await fs.readFile(contentPath(locale, slug), "utf8");
  const { data, content } = matter(source);
  return { frontmatter: data as CaseFrontmatter, body: content };
}

export async function getCase(
  locale: string,
  slug: WorkSlug,
): Promise<{ frontmatter: CaseFrontmatter; content: ReactNode }> {
  const { frontmatter, body } = await readCase(locale, slug);

  const { content } = await compileMDX({
    source: body,
    components: {
      ...mdxComponents,
      ...caseBlocks({ frontmatter, links: getWorkLinks(slug) }),
    },
  });

  return { content, frontmatter };
}

export async function getCaseFrontmatter(
  locale: string,
  slug: WorkSlug,
): Promise<CaseFrontmatter> {
  const { frontmatter } = await readCase(locale, slug);
  return frontmatter;
}

export async function getAllCases(locale: string): Promise<CaseSummary[]> {
  const cases = await Promise.all(
    WORK_SLUGS.map(async (slug) => ({
      slug,
      frontmatter: await getCaseFrontmatter(locale, slug),
      links: getWorkLinks(slug),
    })),
  );
  return cases.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

export async function getFeaturedCases(locale: string): Promise<CaseSummary[]> {
  const cases = await getAllCases(locale);
  return cases.filter((item) => item.frontmatter.featured);
}
