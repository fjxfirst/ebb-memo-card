import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { buildLocalizedMetadata } from "@/utils/i18n/seo";

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]/study">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // ?????? next-intl ??????
  setRequestLocale(locale);

  const t = await getTranslations("study");

  return buildLocalizedMetadata(
    locale,
    "/study",
    { title: t("metaTitle"), description: t("metaDescription") },
    { noIndex: false, twitterCard: "summary" }
  );
}

export default function StudyLayout({ children }: LayoutProps<"/[locale]/study">) {
  return children;
}
