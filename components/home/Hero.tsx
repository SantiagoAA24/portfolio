import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button, Stat } from "@/components";
import { cvPath, PERSON, profile } from "@/lib/site";
import styles from "./home.module.css";

export async function Hero() {
  const t = await getTranslations("Home.hero");
  const locale = await getLocale();

  return (
    <section aria-labelledby="hero-heading">
      <div className={`${styles.inner} ${styles.heroTop}`}>
        <div className={styles.heroCopy}>
          <div className={styles.heroStatus}>
            <span className={styles.heroStatusDot} aria-hidden />
            <span className={styles.heroStatusLabel}>{t("status")}</span>
          </div>
          <h1 id="hero-heading" className={`h1 ${styles.heroTitle}`}>
            {t("titleBefore")}
            <span className={styles.accent}>{t("titleAccent")}</span>
            {t("titleAfter")}
          </h1>
          <p className={styles.heroLead}>{t("lead")}</p>
          <div className={styles.heroCtas}>
            <Button variant="primary" href={cvPath(locale)}>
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
          <div className={styles.whoami} aria-label={t("whoami.prompt")}>
            <div className={styles.whoamiPrompt}>{t("whoami.prompt")}</div>
            <WhoamiRow label={t("whoami.locationKey")} value={PERSON.location} />
            <WhoamiRow
              label={t("whoami.stackKey")}
              value={profile.whoami.stack}
            />
            <WhoamiRow label={t("whoami.aiKey")} value={profile.whoami.ai} />
            <WhoamiRow
              label={t("whoami.researchKey")}
              value={`arXiv:${profile.research.arxiv.id}`}
            />
            <WhoamiRow
              label={t("whoami.statusKey")}
              value={t("whoami.statusValue")}
              accent
            />
          </div>
        </div>
      </div>

      <div className={styles.statsBand}>
        <div className={`${styles.inner} ${styles.statsInner}`}>
          <div className={styles.statCell}>
            <Stat
              value={profile.stats.shippingSince}
              caption={t("stats.shippingCaption")}
            />
          </div>
          <div className={`${styles.statCell} ${styles.statCellDivider}`}>
            <Stat
              value={profile.stats.clientCountries}
              caption={t("stats.countriesCaption")}
            />
          </div>
          <div className={`${styles.statCell} ${styles.statCellDivider}`}>
            <Stat
              value={profile.stats.preprints}
              caption={t("stats.arxivCaption")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoamiRow({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className={styles.whoamiRow}>
      <span className={styles.whoamiKey}>{label}</span>
      <span className={accent ? styles.accent : undefined}>{value}</span>
    </div>
  );
}
