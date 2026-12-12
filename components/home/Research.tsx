import { getLocale, getTranslations } from "next-intl/server";
import { Card, Label } from "@/components";
import { publication, TALK_IDS, talkDates, talkWork } from "@/docs/content/cv";
import { Link } from "@/i18n/navigation";
import { formatYearMonth, getCv } from "@/lib/site";
import styles from "./home.module.css";

export async function Research({ number }: { number: string }) {
  const t = await getTranslations("Home.research");
  const tResearch = await getTranslations("Research.publications");
  const tA11y = await getTranslations("A11y");
  const locale = await getLocale();
  const { research, projects } = getCv(locale);

  return (
    <section id="research" aria-labelledby="research-heading">
      <div
        className={`${styles.inner} ${styles.sectionPad} ${styles.researchInner}`}
      >
        <div className={styles.researchCopy}>
          <p className={styles.sectionLabel}>{t("label", { n: number })}</p>
          <h2 id="research-heading" className={`h2 ${styles.sectionTitle}`}>
            <Link href="/research" className={styles.sectionTitleLink}>
              {t("title")}
            </Link>
          </h2>
          <p className={`body-lg ${styles.researchBody}`}>{research.homeBody}</p>
        </div>

        <div className={styles.researchCards}>
          <Card className={styles.paperCard}>
            <Label accent>{research.publicationLabel}</Label>
            <h3 className={`h4 ${styles.paperTitle}`}>{publication.title}</h3>
            <p className={styles.paperAuthors}>{publication.authors}</p>
            <a
              className={styles.paperLink}
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("publicationLink", {
                url: publication.url.replace(/^https?:\/\//, ""),
              })}
              <span className="sr-only"> {tA11y("opensInNewTab")}</span>
            </a>
          </Card>
          {TALK_IDS.map((id) => {
            const talk = research.talks[id];
            const work = talkWork[id];
            return (
              <div key={id} className={styles.posterCard}>
                <p className={`label ${styles.muted}`}>
                  {talk.kind} · {talk.place} ·{" "}
                  {formatYearMonth(talkDates[id].start, locale)}
                </p>
                <h3 className={styles.posterTitle}>{talk.event}</h3>
                {work && (
                  <Link href={`/work/${work.slug}`} className={styles.paperLink}>
                    {tResearch("talkWorkCta", {
                      name: projects[work.project].name,
                    })}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
