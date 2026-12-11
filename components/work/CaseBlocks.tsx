import { getTranslations } from "next-intl/server";
import { Chip, Pipeline } from "@/components";
import type {
  ArchitectureNode,
  CaseFrontmatter,
  WorkLinks,
} from "@/lib/work";
import styles from "./case-blocks.module.css";

function ArchitectureFlow({ nodes }: { nodes: ArchitectureNode[] }) {
  return (
    <Pipeline>
      {nodes.map((node, index) => {
        const isParallel = "parallel" in node;
        const key = isParallel
          ? node.parallel.map((s) => s.label).join("+")
          : node.label;

        return (
          <span key={key} className={styles.archNode}>
            {index > 0 ? <Pipeline.Arrow /> : null}
            {isParallel ? (
              <span className={styles.pipelineStack}>
                {node.parallel.map((step) => (
                  <Pipeline.Step key={step.label} accent={step.accent}>
                    {step.label}
                  </Pipeline.Step>
                ))}
              </span>
            ) : (
              <Pipeline.Step accent={node.accent}>{node.label}</Pipeline.Step>
            )}
          </span>
        );
      })}
    </Pipeline>
  );
}

export function caseBlocks({
  frontmatter,
  links,
}: {
  frontmatter: CaseFrontmatter;
  links: WorkLinks;
}) {
  function Architecture() {
    return (
      <figure className={styles.architecture}>
        <div className={styles.architectureRows}>
          {frontmatter.architecture.rows.map((row, rowIndex) => (
            <ArchitectureFlow key={`arch-row-${rowIndex}`} nodes={row} />
          ))}
        </div>
        <figcaption className={styles.architectureCaption}>
          {frontmatter.architecture.caption}
        </figcaption>
      </figure>
    );
  }

  function StackChips() {
    return (
      <div className={styles.chips}>
        {frontmatter.builtWith.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </div>
    );
  }

  async function CaseLinks() {
    const t = await getTranslations("Work.links");
    const items = [
      { href: links.demo, label: t("demo") },
      { href: links.github, label: t("github") },
      { href: links.paper, label: t("paper") },
    ].filter((item): item is { href: string; label: string } =>
      Boolean(item.href),
    );

    if (items.length === 0) {
      return frontmatter.clientWork ? (
        <p className={styles.note}>{t("noPublicCode")}</p>
      ) : null;
    }

    return (
      <ul className={styles.links}>
        {items.map((item) => (
          <li key={item.href}>
            <a
              className={styles.link}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return { Architecture, StackChips, CaseLinks };
}
