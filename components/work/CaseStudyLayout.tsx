import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Button, Label } from "@/components";
import { Link } from "@/i18n/navigation";
import { cvPath } from "@/lib/site";
import type { CaseFrontmatter, WorkSlug } from "@/lib/work";
import styles from "./case-study.module.css";

const TOC_IDS = [
  "problem",
  "solution",
  "architecture",
  "stack",
  "result",
  "links",
] as const;

type Props = {
  slug: WorkSlug;
  frontmatter: CaseFrontmatter;
  children: ReactNode;
};

function titleParts(title: string, accent: string): {
  before: string;
  accent: string;
  after: string;
} {
  const index = accent ? title.indexOf(accent) : -1;
  if (index === -1) {
    return { before: title, accent: "", after: "" };
  }
  return {
    before: title.slice(0, index),
    accent,
    after: title.slice(index + accent.length),
  };
}

export async function CaseStudyLayout({ slug, frontmatter, children }: Props) {
  const t = await getTranslations("Work");
  const locale = await getLocale();
  const order = String(frontmatter.order).padStart(2, "0");
  const parts = titleParts(frontmatter.title, frontmatter.titleAccent);
  const stackText = frontmatter.builtWith.join(" · ");

  const nextHref =
    frontmatter.next.kind === "case" && frontmatter.next.slug
      ? `/work/${frontmatter.next.slug}`
      : (frontmatter.next.path ?? "/research");

  return (
    <main id="main-content">
    <article className={styles.page}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <p className={styles.breadcrumb}>
            <Link href="/work" className={styles.breadcrumbLink}>
              {t("breadcrumbWork")}
            </Link>
            {` / ${order} · ${slug}`}
          </p>
          <p className={styles.category}>{frontmatter.category}</p>
          <h1 className={`h1 ${styles.title}`}>
            {parts.before}
            {parts.accent ? (
              <span className={styles.titleAccent}>{parts.accent}</span>
            ) : null}
            {parts.after}
          </h1>
          <p className={`lead ${styles.lead}`}>{frontmatter.lead}</p>
        </div>

        <div className={styles.inner}>
          <dl className={styles.meta}>
            <div className={styles.metaCell}>
              <dt className={styles.metaLabel}>{t("meta.role")}</dt>
              <dd className={styles.metaValue}>{frontmatter.role}</dd>
            </div>
            <div className={styles.metaCell}>
              <dt className={styles.metaLabel}>{t("meta.context")}</dt>
              <dd className={styles.metaValue}>{frontmatter.context}</dd>
            </div>
            <div className={styles.metaCell}>
              <dt className={styles.metaLabel}>{frontmatter.metaThird.label}</dt>
              <dd
                className={
                  frontmatter.metaThird.accent
                    ? `${styles.metaValue} ${styles.metaValueAccent}`
                    : styles.metaValue
                }
              >
                {frontmatter.metaThird.value}
              </dd>
            </div>
            <div className={styles.metaCell}>
              <dt className={styles.metaLabel}>{t("meta.stack")}</dt>
              <dd className={styles.metaValue}>{stackText}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className={`${styles.inner} ${styles.article}`}>
        <aside className={styles.toc}>
          <Label className={styles.tocLabel}>{t("onThisPage")}</Label>
          <nav aria-label={t("onThisPage")}>
            <ol className={styles.tocList}>
              {TOC_IDS.map((id, index) => (
                <li key={id}>
                  <a className={styles.tocLink} href={`#${id}`}>
                    {`${String(index + 1).padStart(2, "0")} ${t(`toc.${id}`)}`}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <div className={styles.prose}>{children}</div>
      </div>

      <section className={styles.next}>
        <div className={`${styles.inner} ${styles.nextInner}`}>
          <div>
            <p className={styles.nextLabel}>{frontmatter.next.label}</p>
            <Link href={nextHref} className={styles.nextTitle}>
              {frontmatter.next.title}{" "}
              <span className={styles.nextTitleArrow} aria-hidden>
                →
              </span>
            </Link>
          </div>
          <Link href="/work" className="btn btn-outline">
            {t("allWork")}
          </Link>
        </div>
      </section>

      <section className={styles.contact}>
        <div className={`${styles.inner} ${styles.contactInner}`}>
          <h2 className={`h2 ${styles.contactTitle}`}>
            {frontmatter.contactHeadline}
          </h2>
          <div className={styles.contactActions}>
            <Link href="/contact" className="btn btn-primary">
              {t("getInTouch")}
            </Link>
            <Button variant="outline" href={cvPath(locale)}>
              {t("cv")}
            </Button>
          </div>
        </div>
      </section>
    </article>
    </main>
  );
}
