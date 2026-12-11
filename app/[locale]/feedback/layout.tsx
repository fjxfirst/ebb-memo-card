import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { buildLocalizedMetadata } from "@/utils/i18n/seo";

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]/feedback">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // ?????? next-intl ??????
  setRequestLocale(locale);

  const t = await getTranslations("feedback");

  return buildLocalizedMetadata(
    locale,
    "/feedback",
    { title: t("metaTitle"), description: t("metaDescription") },
    { noIndex: false, twitterCard: "summary" }
  );
}

export default function FeedbackLayout({ children }: LayoutProps<"/[locale]/feedback">) {
  return children;
}
