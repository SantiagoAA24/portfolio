import type { ChatSource, RetrievedChunk } from "./types";

export function dedupeSources(chunks: RetrievedChunk[]): ChatSource[] {
  const seen = new Set<string>();
  const sources: ChatSource[] = [];

  for (const chunk of chunks) {
    const key = `${chunk.source}:${chunk.slug}`;
    if (seen.has(key)) continue;
    seen.add(key);
    sources.push({
      label: chunk.title,
      source: chunk.source,
      slug:
        chunk.source === "work" || chunk.source === "notes"
          ? chunk.slug
          : undefined,
    });
  }

  return sources;
}

export function formatContext(chunks: RetrievedChunk[]): string {
  if (chunks.length === 0) return "";

  return chunks
    .map((chunk, index) => {
      return `[${index + 1}] ${chunk.title} (${chunk.source}/${chunk.slug})\n${chunk.text}`;
    })
    .join("\n\n");
}

export function buildSystemPrompt(): string {
  return [
    "You are a portfolio assistant for Santiago Acevedo.",
    "Answer ONLY using the provided context fragments about his profile, CV, projects, and notes.",
    "Do not use prior knowledge or invent details that are not in the context.",
    'If the context does not contain enough information, reply with exactly: "I don\'t have that information." (or the equivalent in the question\'s language, e.g. "No tengo esa información.").',
    "Never invent metrics, numbers, clients, employers, dates, or achievements.",
    "Reply in the same language as the user's question, regardless of the site locale.",
    "Keep answers concise and concrete.",
    "Format with plain text and only this Markdown: **bold**, *italic*, `code`, and lists with one item per line starting with '- ' or '1. '. Separate paragraphs with a blank line. No headings, tables, links, or images.",
  ].join(" ");
}
