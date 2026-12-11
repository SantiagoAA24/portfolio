import { profile, type ProfileLocale } from "@/docs/content/profile";

export { profile } from "@/docs/content/profile";
export {
  formatPeriod,
  formatYearMonth,
  formatYearRange,
  getCv,
} from "@/docs/content/cv";

/** Canonical site origin (no trailing slash). */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    return raw.replace(/\/$/, "");
  }
  return "http://localhost:3000";
}

export const PERSON = {
  ...profile.person,
  linkedInUrl: profile.links.linkedIn.url,
  githubUrl: profile.links.github.url,
} as const;

export function personImageUrl(): string {
  return `${getSiteUrl()}${PERSON.portraitPath}`;
}

export function personEmailMailto(): string {
  return `mailto:${PERSON.email}`;
}

export function cvPath(locale: string): string {
  return profile.cv[locale as ProfileLocale] ?? profile.cv.en;
}
