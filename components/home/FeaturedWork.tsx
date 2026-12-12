import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { WorkCard } from "@/components/work/WorkCard";
import { getFeaturedCases, getWorkSlugs } from "@/lib/work";
import cardStyles from "@/components/work/work-card.module.css";
import styles from "./home.module.css";

export async function FeaturedWork({ number }: { number: string }) {
  const t = await getTranslations("Home.work");
  const locale = await getLocale();
  const cases = await getFeaturedCases(locale);

  return (
    <section id="work" aria-labelledby="work-heading">
      <div className={`${styles.inner} ${styles.sectionPadTightBottom}`}>
        <p className={styles.sectionLabel}>{t("label", { n: number })}</p>
        <h2 id="work-heading" className={`h2 ${styles.sectionTitle}`}>
          {t("title")}
        </h2>
      </div>

      <div className={styles.inner}>
        <div className={cardStyles.list}>
          {cases.map((item, index) => (
            <WorkCard
              key={item.slug}
              {...item}
              number={index + 1}
              headingLevel="h3"
              showPipeline
            />
          ))}
        </div>
        <p className={styles.workAll}>
          <Link className={styles.workAllLink} href="/work">
            {t("allProjects", { count: getWorkSlugs().length })}
          </Link>
        </p>
      </div>
    </section>
  );
}
