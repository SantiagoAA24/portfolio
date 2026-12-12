import { getLocale, getTranslations } from "next-intl/server";
import { SKILL_GROUP_IDS } from "@/docs/content/cv";
import { getCv } from "@/lib/site";
import styles from "./home.module.css";

export async function Stack({ number }: { number: string }) {
  const t = await getTranslations("Home.stack");
  const locale = await getLocale();
  const { skills } = getCv(locale);

  return (
    <section
      id="stack"
      className={styles.stackBorder}
      aria-labelledby="stack-heading"
    >
      <div className={`${styles.inner} ${styles.sectionPad}`}>
        <p className={styles.sectionLabel}>{t("label", { n: number })}</p>
        <h2 id="stack-heading" className={`h2 ${styles.sectionTitle}`}>
          {t("title")}
        </h2>
        <div className={styles.stackGrid}>
          {SKILL_GROUP_IDS.map((id) => {
            const group = skills[id];
            const accent = id === "ai";
            return (
              <div key={id} className={styles.stackCol}>
                <h3
                  className={
                    accent
                      ? `label ${styles.stackColTitleAccent}`
                      : `label ${styles.stackColTitle}`
                  }
                >
                  {group.label}
                </h3>
                <ul className={styles.stackList}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
