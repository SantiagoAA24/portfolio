import { getLocale, getTranslations } from "next-intl/server";
import { Button, Card, Label, Stat } from "@/components";
import {
  EDUCATION_IDS,
  periods,
  publication,
  RESEARCH_AREA_IDS,
  TALK_IDS,
  talkDates,
  talkWork,
} from "@/docs/content/cv";
import { Link } from "@/i18n/navigation";
import { formatYearMonth, formatYearRange, getCv } from "@/lib/site";
import styles from "./research.module.css";

const PRINCIPLE_KEYS = ["first", "measure", "explain"] as const;

export async function ResearchPage() {
  const t = await getTranslations("Research");
  const tA11y = await getTranslations("A11y");
  const locale = await getLocale();
  const cv = getCv(locale);
  const { research, education } = cv;
  const timeline = [
    {
      id: "research",
      dates: formatYearRange(periods.research, locale),
      title: research.position.title,
      place: `${research.position.group}, ${research.position.institution}`,
    },
    ...EDUCATION_IDS.map((id) => ({
      id,
      dates: formatYearRange(periods[id], locale),
      title: education[id].title,
      place: education[id].institution,
    })),
  ];

  return (
    <main id="main-content" className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.inner}>
          <p className={styles.breadcrumb}>
            <Link href="/" className={styles.breadcrumbLink}>
              {t("breadcrumbHome")}
            </Link>
            {t("breadcrumbCurrent")}
          </p>
          <p className={styles.pageLabel}>{t("label")}</p>
          <h1 className={`h1 ${styles.title}`}>
            {t("titleBefore")}
            <span className={styles.titleAccent}>{t("titleAccent")}</span>
          </h1>
          <p className={`lead ${styles.lead}`}>{research.lead}</p>
          <p className={`body-lg ${styles.bridge}`}>{research.homeBody}</p>
        </div>

        <div className={styles.inner}>
          <div className={styles.stats}>
            <Stat
              className={styles.statCell}
              value={research.stats.publicationValue}
              caption={research.stats.publicationCaption}
            />
            <Stat
              className={styles.statCell}
              value={String(TALK_IDS.length)}
              caption={research.stats.talksCaption}
            />
            <Stat
              className={styles.statCell}
              value={formatYearRange(periods.research, locale)}
              caption={research.stats.yearsCaption}
            />
            <Stat
              className={styles.statCell}
              value={research.stats.degreeValue}
              caption={education.physics.institution}
            />
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="publications-heading">
        <div className={styles.inner}>
          <p className={styles.sectionLabel}>{t("publications.label")}</p>
          <h2 id="publications-heading" className={`h2 ${styles.sectionTitle}`}>
            {t("publications.title")}
          </h2>
          <div className={styles.pubGrid}>
            <Card className={styles.paperCard}>
              <Label accent>{research.publicationLabel}</Label>
              <h3 className={styles.paperTitle}>{publication.title}</h3>
              <p className={styles.paperAuthors}>
                {publication.authors} · {publication.journal}{" "}
                {publication.volume}, {publication.article} ({publication.year})
              </p>
              <p className={styles.paperSummary}>
                {t("publications.paperSummary")}
              </p>
              <div className={styles.paperActions}>
                <Button
                  variant="primary"
                  href={publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("publications.doiCta")}
                  <span className="sr-only"> {tA11y("opensInNewTab")}</span>
                </Button>
                <Button
                  variant="outline"
                  href={publication.arxiv.absUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("publications.arxivCta", { id: publication.arxiv.id })}
                  <span className="sr-only"> {tA11y("opensInNewTab")}</span>
                </Button>
              </div>
            </Card>
            {TALK_IDS.map((id) => {
              const talk = research.talks[id];
              const work = talkWork[id];
              return (
                <div key={id} className={styles.posterCard}>
                  <p className={styles.posterLabel}>
                    {talk.kind} · {formatYearMonth(talkDates[id].start, locale)}
                  </p>
                  <h3 className={styles.posterTitle}>{talk.event}</h3>
                  <p className={styles.posterBody}>
                    {talk.detail} · {talk.place}
                  </p>
                  {work && (
                    <Link href={`/work/${work.slug}`} className={styles.talkLink}>
                      {t("publications.talkWorkCta", {
                        name: cv.projects[work.project].name,
                      })}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="areas-heading">
        <div className={styles.inner}>
          <p className={styles.sectionLabel}>{t("areas.label")}</p>
          <h2 id="areas-heading" className={`h2 ${styles.sectionTitle}`}>
            {t("areas.title")}
          </h2>
          <div className={styles.areasGrid}>
            {RESEARCH_AREA_IDS.map((id) => {
              const area = research.areas[id];
              return (
                <Card key={id} className={styles.areaCard}>
                  <p className={styles.areaMeta}>{area.meta}</p>
                  <h3 className={styles.areaTitle}>{area.title}</h3>
                  <p className={styles.areaBody}>{area.body}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className={styles.backgroundSection}
        aria-labelledby="background-heading"
      >
        <div className={`${styles.inner} ${styles.backgroundInner}`}>
          <div className={styles.backgroundIntro}>
            <p className={styles.sectionLabel}>{t("background.label")}</p>
            <h2 id="background-heading" className={`h2 ${styles.sectionTitle}`}>
              {t("background.title")}
            </h2>
          </div>
          <div className={styles.timeline}>
            {timeline.map(({ id, dates, title, place }) => (
              <div key={id} className={styles.timelineRow}>
                <span className={styles.timelineDates}>{dates}</span>
                <div className={styles.timelineBody}>
                  <div className={styles.timelineTitle}>{title}</div>
                  <div className={styles.timelinePlace}>{place}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.principles} aria-labelledby="principles-heading">
        <div className={styles.inner}>
          <p className={styles.sectionLabel}>{t("principles.label")}</p>
          <h2 id="principles-heading" className={`h2 ${styles.sectionTitle}`}>
            {t("principles.title")}
          </h2>
          <div className={styles.principlesGrid}>
            {PRINCIPLE_KEYS.map((key) => (
              <div key={key} className={styles.principleCard}>
                <div className={styles.principleTitle}>
                  {t(`principles.items.${key}.title`)}
                </div>
                <p className={styles.principleBody}>
                  {t(`principles.items.${key}.body`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="research-cta-heading">
        <div className={`${styles.inner} ${styles.ctaInner}`}>
          <h2 id="research-cta-heading" className={styles.ctaTitle}>
            {t("cta.title")}
          </h2>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn btn-primary">
              {t("cta.contact")}
            </Link>
            <Link href="/#work" className="btn btn-outline">
              {t("cta.work")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
