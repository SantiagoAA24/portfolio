import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPublishedNoteMeta, noteCategoryLabelKey } from "@/lib/notes";
import styles from "./home.module.css";

const MAX_NOTES = 3;

export async function RecentNotes({ number }: { number: string }) {
  const locale = await getLocale();
  const notes = (await getPublishedNoteMeta(locale)).slice(0, MAX_NOTES);
  if (notes.length === 0) return null;

  const t = await getTranslations("Home.notes");
  const tNotes = await getTranslations("Notes");

  return (
    <section
      id="notes"
      className={styles.notesBorder}
      aria-labelledby="notes-heading"
    >
      <div className={`${styles.inner} ${styles.sectionPad}`}>
        <p className={styles.sectionLabel}>{t("label", { n: number })}</p>
        <h2 id="notes-heading" className={`h2 ${styles.sectionTitle}`}>
          {t("title")}
        </h2>
        <div className={styles.notesGrid}>
          {notes.map((note) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className={`card ${styles.noteCard}`}
            >
              <p className={styles.noteMeta}>
                {tNotes("listMeta", {
                  date: note.date,
                  category: tNotes(
                    `filters.${noteCategoryLabelKey(note.category)}`,
                  ),
                })}
              </p>
              <h3 className={styles.noteTitle}>{note.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
