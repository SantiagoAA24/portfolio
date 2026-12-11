import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import { Chip, Pipeline } from "@/components";
import { Link } from "@/i18n/navigation";
import type { ArchitectureNode, CaseSummary } from "@/lib/work";
import styles from "./work-card.module.css";

type Props = CaseSummary & {
  number: number;
  headingLevel: "h2" | "h3";
  showPipeline?: boolean;
};

export async function WorkCard({
  slug,
  frontmatter,
  links,
  number,
  headingLevel: Heading,
  showPipeline = false,
}: Props) {
  const t = await getTranslations("Work");
  const { card } = frontmatter;
  const external = [
    { href: links.demo, label: t("links.demo") },
    { href: links.github, label: t("links.github") },
  ].filter((item): item is { href: string; label: string } =>
    Boolean(item.href),
  );

  return (
    <article className={styles.item}>
      <div className={styles.text}>
        <p className={`meta ${styles.context}`}>
          {`${String(number).padStart(2, "0")} · ${card.context}`}
        </p>
        <Heading className={`h3 ${styles.title}`}>{frontmatter.title}</Heading>
        <p className={`body ${styles.body}`}>{frontmatter.lead}</p>
      </div>
      <div className={styles.visual}>
        {showPipeline ? (
          <div className={styles.pipeline}>
            <Pipeline aria-hidden>
              {card.pipeline.map((node, index) => (
                <Fragment key={index}>
                  {index > 0 ? <Pipeline.Arrow /> : null}
                  <PipelineNode node={node} />
                </Fragment>
              ))}
            </Pipeline>
          </div>
        ) : null}
        <div className={styles.chips}>
          {card.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
        <p className={`meta ${styles.outcome}`}>
          {t("card.outcomePrefix")} {card.result}
        </p>
        <ul className={styles.links}>
          <li>
            <Link
              className={styles.link}
              href={`/work/${slug}`}
              aria-label={t("card.caseStudyAria", { title: frontmatter.title })}
            >
              {t("card.caseStudy")}
            </Link>
          </li>
          {external.map((item) => (
            <li key={item.href}>
              <a
                className={`${styles.link} ${styles.linkMuted}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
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
