import { Button, Label } from "@/components";
import { Link } from "@/i18n/navigation";
import { cvPath, getCv, PERSON, profile } from "@/lib/site";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { ContactForm } from "./ContactForm";
import styles from "./contact.module.css";

export async function ContactPage() {
  const t = await getTranslations("Contact");
  const tA11y = await getTranslations("A11y");
  const locale = await getLocale();
  const cv = getCv(locale);
  const email = PERSON.email;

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
          <p className={styles.pageLabel}>
            <Label as="span" accent>
              {t("label")}
            </Label>
          </p>
          <h1 className={`display-xl ${styles.title}`}>
            {t("titleBefore")}
            <span className={styles.titleAccent}>{t("titleAccent")}</span>
          </h1>
          <p className={`lead ${styles.lead}`}>{t("lead")}</p>
        </div>
      </header>

      <div className={`${styles.inner} ${styles.body}`}>
        <aside className={styles.aside}>
          <div className={styles.profile}>
            <Image
              src={PERSON.portraitPath}
              alt={t("portraitAlt", { name: PERSON.shortName })}
              width={96}
              height={96}
              className={styles.portrait}
              sizes="96px"
            />
            <div>
              <div className={styles.fullName}>{PERSON.fullName}</div>
              <div className={styles.role}>{cv.contact.role}</div>
            </div>
          </div>

          <div className={styles.lookingFor}>
            <div className={styles.lookingForLabel}>
              <Label accent>{t("lookingForLabel")}</Label>
            </div>
            <ul className={styles.lookingForList}>
              {cv.contact.lookingFor.map((item) => (
                <li key={item} className={styles.lookingForItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <dl className={styles.rows}>
            <div className={styles.row}>
              <dt className={styles.rowLabel}>{t("rows.email")}</dt>
              <dd>
                <a className={styles.rowValue} href={`mailto:${email}`}>
                  {email}
                </a>
              </dd>
            </div>
            <div className={styles.row}>
              <dt className={styles.rowLabel}>{t("rows.linkedin")}</dt>
              <dd>
                <a
                  className={styles.rowValue}
                  href={PERSON.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("linkedin", { handle: profile.links.linkedIn.handle })}
                  <span className="sr-only"> {tA11y("opensInNewTab")}</span>
                </a>
              </dd>
            </div>
            <div className={styles.row}>
              <dt className={styles.rowLabel}>{t("rows.github")}</dt>
              <dd>
                <a
                  className={styles.rowValue}
                  href={PERSON.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("github", { handle: profile.links.github.handle })}
                  <span className="sr-only"> {tA11y("opensInNewTab")}</span>
                </a>
              </dd>
            </div>
            <div className={styles.row}>
              <dt className={styles.rowLabel}>{t("rows.location")}</dt>
              <dd>
                <span className={styles.rowValue}>
                  {cv.location} · {cv.remote}
                </span>
              </dd>
            </div>
            <div className={styles.row}>
              <dt className={styles.rowLabel}>{t("rows.languages")}</dt>
              <dd>
                <span className={styles.rowValue}>{cv.contact.languages}</span>
              </dd>
            </div>
            <div className={styles.row}>
              <dt className={styles.rowLabel}>{t("rows.availability")}</dt>
              <dd>
                <span className={styles.rowValue}>
                  {cv.contact.availability}
                </span>
              </dd>
            </div>
          </dl>

          <div className={styles.cvActions}>
            <Button variant="primary" href={cvPath("en")} download>
              {t("cvEn")}
            </Button>
            <Button variant="outline" href={cvPath("es")} download>
              {t("cvEs")}
            </Button>
          </div>
        </aside>

        <div className={styles.formCol}>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
