import { SKILL_GROUP_IDS } from "@/docs/content/cv";
import { getPathname } from "@/i18n/navigation";
import { getCv, getSiteUrl, PERSON, personImageUrl } from "@/lib/site";

type Props = {
  locale: string;
};

export async function PersonJsonLd({ locale }: Props) {
  const cv = getCv(locale);
  const url = `${getSiteUrl()}${getPathname({ locale, href: "/" })}`;

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON.fullName,
    alternateName: PERSON.shortName,
    url,
    image: personImageUrl(),
    email: PERSON.email,
    jobTitle: cv.headline,
    description: cv.summary,
    knowsAbout: SKILL_GROUP_IDS.filter((id) => id !== "spoken").flatMap(
      (id) => cv.skills[id].items,
    ),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: cv.education.physics.institution,
    },
    sameAs: [PERSON.linkedInUrl, PERSON.githubUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: PERSON.locality,
      addressCountry: PERSON.country,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
