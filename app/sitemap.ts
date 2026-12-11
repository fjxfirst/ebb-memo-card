import type { MetadataRoute } from "next";

import { LOCALES, getHtmlLang } from "@/utils/i18n/config";
import { SITE_URL } from "@/utils/i18n/seo";

/** 收录进 sitemap 的页面（卡片管理 / 编辑页为本地数据页，不收录） */
const INDEXABLE_ROUTES: {
  path: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
}[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/create", changeFrequency: "monthly", priority: 0.8 },
  { path: "/study", changeFrequency: "daily", priority: 0.9 },
  { path: "/profile", changeFrequency: "weekly", priority: 0.6 },
  { path: "/feedback", changeFrequency: "monthly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return INDEXABLE_ROUTES.flatMap(({ path, changeFrequency, priority }) => {
    // 每个页面的各语言版本通过 hreflang 互相指引
    const languages: Record<string, string> = {};

    for (const locale of LOCALES) {
      languages[getHtmlLang(locale)] = `${SITE_URL}/${locale}${path}`;
    }

    return LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: {
        languages,
      },
    }));
  });
}
