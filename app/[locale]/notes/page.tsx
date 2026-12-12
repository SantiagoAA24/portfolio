import { NotesListPage } from "@/components/notes/NotesListPage";
import { routing } from "@/i18n/routing";
import { hasPublishedNotes } from "@/lib/notes";
import { buildMetadata } from "@/lib/seo";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string | string[] }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale) || !(await hasPublishedNotes(locale))) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "Notes" });
  return buildMetadata({
    locale,
    pathname: "/notes",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default function NotesRoute({ params, searchParams }: Props) {
  return (
    <Suspense>
      <NotesContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function NotesContent({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  if (!(await hasPublishedNotes(locale))) {
    notFound();
  }

  const resolved = await searchParams;
  const raw = resolved.category;
  const categoryParam = Array.isArray(raw) ? raw[0] : raw;

  return <NotesListPage locale={locale} categoryParam={categoryParam} />;
}
