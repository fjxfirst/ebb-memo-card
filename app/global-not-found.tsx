import type { Metadata } from "next";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";

import "./globals.css";
import { routing } from "@/i18n/routing";
import { getHtmlLang, isLocale, type Locale } from "@/utils/i18n/config";
import { LOCALE_HEADER, detectLocale } from "@/utils/i18n/detect";

/**
 * 推断 404 页面应展示的语言：
 * 1. URL 中的语言前缀（由 Proxy 注入请求头）优先
 * 2. 其次依据浏览器 Accept-Language 判断
 */
async function resolveLocale(): Promise<Locale> {
  try {
    const headerList = await headers();
    const headerLocale = headerList.get(LOCALE_HEADER);

    if (isLocale(headerLocale)) {
      return headerLocale;
    }

    const detected = detectLocale(
      headerList.get("accept-language"),
      routing.locales,
      routing.defaultLocale
    );

    return isLocale(detected) ? detected : routing.defaultLocale;
  } catch {
    return routing.defaultLocale;
  }
}

/** 404 页面 metadata */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale();
  const t = await getTranslations({ locale, namespace: "notFound" });

  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: false },
  };
}

/**
 * 全局 404 页面
 *
 * 由于根布局位于动态路由段 `app/[locale]/layout.tsx` 下，
 * 无法通过 `app/not-found.tsx` 组合出一致的 404 页面，
 * 因此使用 Next.js 的 `global-not-found` 约定（需开启 experimental.globalNotFound）。
 *
 * 注意：该文件会跳过应用的常规渲染流程，
 * 必须自行引入全局样式，并返回完整的 <html> / <body> 文档。
 */
export default async function GlobalNotFound() {
  const locale = await resolveLocale();
  const t = await getTranslations({ locale, namespace: "notFound" });

  return (
    <html lang={getHtmlLang(locale)}>
      <body>
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              lineHeight: 1,
              color: "var(--primary)",
            }}
          >
            404
          </p>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 500 }}>{t("title")}</h1>
          <p style={{ color: "var(--muted-foreground)" }}>{t("description")}</p>
          <a
            href={`/${locale}`}
            style={{
              marginTop: "0.5rem",
              padding: "0.625rem 1.25rem",
              borderRadius: "var(--radius)",
              background: "var(--primary)",
              color: "var(--primary-foreground)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            {t("backHome")}
          </a>
        </main>
      </body>
    </html>
  );
}
