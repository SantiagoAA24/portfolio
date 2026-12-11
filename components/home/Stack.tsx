import { getLocale, getTranslations } from "next-intl/server";
import type { StackColumn } from "@/docs/content/profile";
import { localize, profile } from "@/lib/site";
import styles from "./home.module.css";

const columns = Object.keys(profile.stack) as StackColumn[];

export async function Stack() {
  const t = await getTranslations("Home.stack");
  const locale = await getLocale();

  return (
    <section
      id="stack"
      className={styles.stackBorder}
      aria-labelledby="stack-heading"
    >
      <div className={`${styles.inner} ${styles.sectionPad}`}>
        <p className={styles.sectionLabel}>{t("label")}</p>
        <h2 id="stack-heading" className={`h2 ${styles.sectionTitle}`}>
          {t("title")}
        </h2>
        <div className={styles.stackGrid}>
          {columns.map((col) => {
            const items = profile.stack[col].map((item) =>
              localize(item, locale),
            );
            const accent = col === "ai";
            return (
              <div key={col} className={styles.stackCol}>
                <h3
                  className={
                    accent
                      ? `label ${styles.stackColTitleAccent}`
                      : `label ${styles.stackColTitle}`
                  }
                >
                  {t(`${col}.title`)}
                </h3>
                <ul className={styles.stackList}>
                  {items.map((item) => (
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
