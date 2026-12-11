import { WorkListPage } from "@/components/work/WorkListPage";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "WorkIndex" });
  return buildMetadata({
    locale,
    pathname: "/work",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function WorkRoute({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return <WorkListPage locale={locale} />;
}
