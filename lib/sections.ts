export const SECTIONS = [
  "work",
  "aiDemo",
  "research",
  "stack",
  "notes",
  "contact",
] as const;

export type SectionKey = (typeof SECTIONS)[number];

export function visibleSections({
  notes,
}: {
  notes: boolean;
}): SectionKey[] {
  return SECTIONS.filter((key) => key !== "notes" || notes);
}

export function sectionNumber(
  sections: readonly SectionKey[],
  key: SectionKey,
): string {
  return String(sections.indexOf(key) + 1).padStart(2, "0");
}
