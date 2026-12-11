import type { MetadataRoute } from "next";

import { SITE_URL } from "@/utils/i18n/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // 卡片管理与编辑页为本地数据页，不纳入索引
        disallow: ["/edit", "/cards", "/*/edit", "/*/cards"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
