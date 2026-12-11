import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAllCases } from "@/lib/work";
import { WorkCard } from "./WorkCard";
import cardStyles from "./work-card.module.css";
import styles from "./work-list.module.css";

export async function WorkListPage({ locale }: { locale: string }) {
  const t = await getTranslations("WorkIndex");
  const cases = await getAllCases(locale);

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
          <p className={`lead ${styles.lead}`}>{t("lead")}</p>
        </div>
      </header>

      <div className={`${styles.inner} ${styles.listWrap}`}>
        <div className={cardStyles.list}>
          {cases.map((item, index) => (
            <WorkCard
              key={item.slug}
              {...item}
              number={index + 1}
              headingLevel="h2"
              showPipeline
            />
          ))}
        </div>
      </div>
    </main>
  );
}
