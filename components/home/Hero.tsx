import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components";
import {
  HERO_FACT_IDS,
  periods,
  publication,
  type HeroFactId,
} from "@/docs/content/cv";
import { cvPath, getCv, PERSON } from "@/lib/site";
import styles from "./home.module.css";

export async function Hero() {
  const t = await getTranslations("Home.hero");
  const tA11y = await getTranslations("A11y");
  const locale = await getLocale();
  const cv = getCv(locale);
  const { hero } = cv;

  const facts: Record<HeroFactId, ReactNode> = {
    location: cv.location,
    remote: cv.remote,
    since: `${hero.facts.sincePrefix} ${periods.intelisoft.start.slice(0, 4)}`,
    clients: hero.facts.clients,
    paper: (
      <a
        href={publication.url}
        className={styles.factLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        {hero.facts.paper}
        <span className="sr-only"> {tA11y("opensInNewTab")}</span>
      </a>
    ),
    ai: hero.facts.ai,
  };

  return (
    <section aria-labelledby="hero-heading" className={styles.heroSection}>
      <div className={`${styles.inner} ${styles.heroTop}`}>
        <div className={styles.heroCopy}>
          <div className={styles.heroStatus}>
            <span className={styles.heroStatusDot} aria-hidden />
            <span className={styles.heroStatusLabel}>{cv.remote}</span>
          </div>
          <h1 id="hero-heading" className={`h1 ${styles.heroTitle}`}>
            {hero.title}
          </h1>
          <p className={styles.heroLead}>{hero.subtitle}</p>
          <p className={`meta ${styles.heroStack}`}>
            {hero.stack.map((item, index) => (
              <Fragment key={item}>
                {index > 0 && (
                  <>
                    {" "}
                    <span className={styles.heroStackSep} aria-hidden>
                      ·
                    </span>{" "}
                  </>
                )}
                <span className={styles.heroStackItem}>{item}</span>
              </Fragment>
            ))}
          </p>
          <div className={styles.heroCtas}>
            <Button
              variant="primary"
              href={cvPath(locale)}
              download
              type="application/pdf"
              hrefLang={locale}
              aria-label={t("ctaCvAria")}
            >
              {t("ctaCv")}
            </Button>
            <Button variant="outline" href="#contact">
              {t("ctaContact")}
            </Button>
          </div>
        </div>

        <div className={styles.heroAside}>
          <Image
            src={PERSON.portraitPath}
            alt={t("portraitAlt", { name: PERSON.shortName })}
            width={200}
            height={200}
            className={styles.portrait}
            sizes="200px"
          />
          <div className={styles.whoami}>
            <div className={styles.whoamiPrompt} aria-hidden>
              {t("facts.prompt")}
            </div>
            <dl className={styles.whoamiList}>
              {HERO_FACT_IDS.map((id) => (
                <div key={id} className={styles.whoamiRow}>
                  <dt className={styles.whoamiKey}>{t(`facts.${id}Key`)}</dt>
                  <dd className={styles.whoamiValue}>{facts[id]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
