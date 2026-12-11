import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd, { getWebSiteJsonLd, getWebAppJsonLd, getFaqJsonLd, getHowToJsonLd } from "@/components/JsonLd";
import { routing } from "@/i18n/routing";
import { getHtmlLang, getOpenGraphLocale } from "@/utils/i18n/config";
import { SITE_NAME, SITE_URL, buildAlternates } from "@/utils/i18n/seo";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1b4b" },
  ],
};

/** 预渲染全部支持的语言 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** 根据当前语言生成站点级 metadata */
export async function generateMetadata({
  params,
}: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // 静态渲染下让 next-intl 复用当前语言，避免退化为动态渲染
  setRequestLocale(locale);

  const t = await getTranslations();

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("app.title"),
      template: t("app.titleTemplate"),
    },
    description: t("app.description"),
    keywords: t("app.keywords")
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean),
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    applicationName: SITE_NAME,
    category: "education",
    classification: "Education / Learning Tools",
    icons: {
      icon: [
        { url: "/logo.svg", type: "image/svg+xml" },
      ],
      apple: "/logo.svg",
    },
    openGraph: {
      type: "website",
      locale: getOpenGraphLocale(locale),
      url: `${SITE_URL}/${locale}`,
      siteName: SITE_NAME,
      title: t("app.title"),
      description: t("app.description"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("app.twitterTitle"),
      description: t("app.description"),
    },
    alternates: buildAlternates("/", locale),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      other: {
        "baidu-site-verification": "codeva-bDeZ5usjrk",
      },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const { locale } = await params;

  // 仅允许受支持的语言前缀，其余语言代码返回 404
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // 静态渲染下让 next-intl 复用当前语言
  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations();

  return (
    <html
      lang={getHtmlLang(locale)}
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          <JsonLd data={await getWebSiteJsonLd(SITE_URL, locale)} />
          <JsonLd data={await getWebAppJsonLd(SITE_URL, locale)} />
          <JsonLd data={await getFaqJsonLd(locale)} />
          <JsonLd data={await getHowToJsonLd(locale)} />
          {children}
          <noscript>
            <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
              <h1>{t("noscript.title")}</h1>
              <p>{t("noscript.description")}</p>
              <h2>{t("noscript.featuresTitle")}</h2>
              <ul>
                <li>{t("noscript.feature1")}</li>
                <li>{t("noscript.feature2")}</li>
                <li>{t("noscript.feature3")}</li>
              </ul>
              <h2>{t("noscript.usageTitle")}</h2>
              <ol>
                <li>{t("noscript.usage1")}</li>
                <li>{t("noscript.usage2")}</li>
                <li>{t("noscript.usage3")}</li>
              </ol>
              <p>{t("noscript.enableJs")}</p>
            </div>
          </noscript>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
