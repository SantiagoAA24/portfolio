import { Fragment } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Chip, Pipeline } from "@/components";
import { Link } from "@/i18n/navigation";
import {
  getAllCaseFrontmatter,
  type ArchitectureNode,
  type CaseFrontmatter,
  type WorkSlug,
} from "@/lib/work";
import styles from "./home.module.css";

export async function FeaturedWork() {
  const t = await getTranslations("Home.work");
  const locale = await getLocale();
  const cases = await getAllCaseFrontmatter(locale);

  return (
    <section id="work" aria-labelledby="work-heading">
      <div className={`${styles.inner} ${styles.sectionPadTightBottom}`}>
        <p className={styles.sectionLabel}>{t("label")}</p>
        <h2 id="work-heading" className={`h2 ${styles.sectionTitle}`}>
          {t("title")}
        </h2>
      </div>

      <div className={`${styles.inner} ${styles.workList}`}>
        {cases.map(({ slug, frontmatter }, index) => (
          <WorkCase
            key={slug}
            slug={slug}
            frontmatter={frontmatter}
            isLast={index === cases.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

async function WorkCase({
  slug,
  frontmatter,
  isLast,
}: {
  slug: WorkSlug;
  frontmatter: CaseFrontmatter;
  isLast: boolean;
}) {
  const t = await getTranslations("Home.work");
  const { home } = frontmatter;

  return (
    <article
      className={
        isLast ? `${styles.workItem} ${styles.workItemLast}` : styles.workItem
      }
    >
      <div className={styles.workText}>
        <p className={`meta ${styles.muted}`}>{home.meta}</p>
        <h3 className={`h3 ${styles.workTitle}`}>{frontmatter.title}</h3>
        <p className={`body ${styles.workBody}`}>{home.summary}</p>
      </div>
      <div className={styles.workVisual}>
        <div className={styles.workPipeline}>
          <Pipeline aria-hidden>
            {home.pipeline.map((node, index) => (
              <Fragment key={index}>
                {index > 0 ? <Pipeline.Arrow /> : null}
                <PipelineNode node={node} />
              </Fragment>
            ))}
          </Pipeline>
        </div>
        <div className={styles.workChips}>
          {home.chips.map((chip) => (
            <Chip key={chip}>{chip}</Chip>
          ))}
        </div>
        <p className={`meta ${styles.workOutcome}`}>
          {t("outcomePrefix")} {home.outcome}
        </p>
        <Link className={styles.workLink} href={`/work/${slug}`}>
          {t("caseStudy")}
        </Link>
      </div>
    </article>
  );
}

function PipelineNode({ node }: { node: ArchitectureNode }) {
  if ("parallel" in node) {
    return node.parallel.map((step, index) => (
      <Fragment key={step.label}>
        {index > 0 ? (
          <span className={styles.pipelinePlus} aria-hidden>
            +
          </span>
        ) : null}
        <Pipeline.Step accent={step.accent}>{step.label}</Pipeline.Step>
      </Fragment>
    ));
  }
  return <Pipeline.Step accent={node.accent}>{node.label}</Pipeline.Step>;
}
