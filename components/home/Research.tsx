import { getTranslations } from "next-intl/server";
import { Card, Label } from "@/components";
import { Link } from "@/i18n/navigation";
import { profile } from "@/lib/site";
import styles from "./home.module.css";

export async function Research() {
  const t = await getTranslations("Home.research");
  const tA11y = await getTranslations("A11y");
  const { arxiv, paper, poster } = profile.research;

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
          <p className={`body-lg ${styles.researchBody}`}>{t("body")}</p>
        </div>

        <div className={styles.researchCards}>
          <Card className={styles.preprintCard}>
            <Label accent>{t("preprintLabel")}</Label>
            <h3 className={`h4 ${styles.preprintTitle}`}>{paper.title}</h3>
            <p className={styles.preprintAuthors}>{paper.authors}</p>
            <a
              className={styles.preprintLink}
              href={arxiv.absUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("preprintLink", {
                url: arxiv.absUrl.replace(/^https?:\/\//, ""),
              })}
              <span className="sr-only"> {tA11y("opensInNewTab")}</span>
            </a>
          </Card>
          <div className={styles.posterCard}>
            <p className={`label ${styles.muted}`}>{t("posterLabel")}</p>
            <h3 className={styles.posterTitle}>{poster.title}</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
