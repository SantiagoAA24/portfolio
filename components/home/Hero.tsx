import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button, Stat } from "@/components";
import { HERO_STAT_IDS } from "@/docs/content/cv";
import { cvPath, getCv, PERSON } from "@/lib/site";
import styles from "./home.module.css";

export async function Hero() {
  const t = await getTranslations("Home.hero");
  const locale = await getLocale();
  const cv = getCv(locale);
  const { hero } = cv;

  return (
    <section aria-labelledby="hero-heading">
      <div className={`${styles.inner} ${styles.heroTop}`}>
        <div className={styles.heroCopy}>
          <div className={styles.heroStatus}>
            <span className={styles.heroStatusDot} aria-hidden />
            <span className={styles.heroStatusLabel}>{hero.status}</span>
          </div>
          <h1 id="hero-heading" className={`h1 ${styles.heroTitle}`}>
            {hero.titleBefore}
            <span className={styles.accent}>{hero.titleAccent}</span>
            {hero.titleAfter}
          </h1>
          <p className={styles.heroLead}>{hero.lead}</p>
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
            <WhoamiRow label={t("whoami.locationKey")} value={cv.location} />
            <WhoamiRow label={t("whoami.stackKey")} value={hero.whoami.stack} />
            <WhoamiRow label={t("whoami.aiKey")} value={hero.whoami.ai} />
            <WhoamiRow
              label={t("whoami.researchKey")}
              value={hero.whoami.research}
            />
            <WhoamiRow
              label={t("whoami.statusKey")}
              value={hero.whoami.status}
              accent
            />
          </div>
        </div>
      </div>

      <div className={styles.statsBand}>
        <div className={`${styles.inner} ${styles.statsInner}`}>
          {HERO_STAT_IDS.map((id, index) => (
            <div
              key={id}
              className={
                index > 0
                  ? `${styles.statCell} ${styles.statCellDivider}`
                  : styles.statCell
              }
            >
              <Stat value={hero.stats[id].value} caption={hero.stats[id].caption} />
            </div>
          ))}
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
