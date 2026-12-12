import { getTranslations } from "next-intl/server";
import { Button } from "@/components";
import { cvPath, PERSON } from "@/lib/site";
import styles from "./home.module.css";

export async function Contact({ number }: { number: string }) {
  const t = await getTranslations("Home.contact");
  const tA11y = await getTranslations("A11y");

  return (
    <section
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-heading"
    >
      <div className={`${styles.inner} ${styles.contactPad}`}>
        <p className={styles.sectionLabel}>{t("label", { n: number })}</p>
        <h2 id="contact-heading" className={styles.contactTitle}>
          {t("title")}
        </h2>
        <a className={styles.contactEmail} href={`mailto:${PERSON.email}`}>
          {PERSON.email}
        </a>
        <div className={styles.contactActions}>
          <Button
            variant="outline"
            href={PERSON.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("linkedin")}
            <span className="sr-only"> {tA11y("opensInNewTab")}</span>
          </Button>
          <Button
            variant="outline"
            href={PERSON.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("github")}
            <span className="sr-only"> {tA11y("opensInNewTab")}</span>
          </Button>
          <Button variant="primary" href={cvPath("en")}>
            {t("cvEn")}
          </Button>
          <Button variant="outline" href={cvPath("es")}>
            {t("cvEs")}
          </Button>
        </div>
      </div>
    </section>
  );
}
