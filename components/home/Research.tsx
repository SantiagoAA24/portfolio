import { getLocale, getTranslations } from "next-intl/server";
import { Card, Label } from "@/components";
import { publication, talkDates } from "@/docs/content/cv";
import { Link } from "@/i18n/navigation";
import { formatYearMonth, getCv } from "@/lib/site";
import styles from "./home.module.css";

export async function Research() {
  const t = await getTranslations("Home.research");
  const tA11y = await getTranslations("A11y");
  const locale = await getLocale();
  const { research } = getCv(locale);
  const poster = research.talks.ice9;

  return (
    <section id="research" aria-labelledby="research-heading">
      <div
        className={`${styles.inner} ${styles.sectionPad} ${styles.researchInner}`}
      >
        <div className={styles.researchCopy}>
          <p className={styles.sectionLabel}>{t("label")}</p>
          <h2 id="research-heading" className={`h2 ${styles.sectionTitle}`}>
            <Link href="/research" className={styles.sectionTitleLink}>
              {t("title")}
            </Link>
          </h2>
          <p className={`body-lg ${styles.researchBody}`}>{research.homeBody}</p>
        </div>

        <div className={styles.researchCards}>
          <Card className={styles.preprintCard}>
            <Label accent>{research.publicationLabel}</Label>
            <h3 className={`h4 ${styles.preprintTitle}`}>{publication.title}</h3>
            <p className={styles.preprintAuthors}>{publication.authors}</p>
            <a
              className={styles.preprintLink}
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
          <div className={styles.posterCard}>
            <p className={`label ${styles.muted}`}>
              {poster.kind} · {poster.place} ·{" "}
              {formatYearMonth(talkDates.ice9.start, locale)}
            </p>
            <h3 className={styles.posterTitle}>{poster.detail}</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
