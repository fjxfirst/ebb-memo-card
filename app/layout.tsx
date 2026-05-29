import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import JsonLd, { getWebSiteJsonLd, getWebAppJsonLd, getFaqJsonLd, getHowToJsonLd } from "@/components/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const SITE_NAME = "EBB Memo";
const SITE_DESCRIPTION =
  "基于艾宾浩斯遗忘曲线的免费智能记忆卡片工具，科学安排复习计划，四档评级自动调整复习间隔，让记忆更高效。支持创建、编辑、学习和进度追踪。";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1b4b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "EBB Memo - 艾宾浩斯记忆卡片 | 科学高效的间隔重复学习工具",
    template: "%s | EBB Memo",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "艾宾浩斯",
    "遗忘曲线",
    "记忆卡片",
    "间隔重复",
    "闪卡",
    "Flashcard",
    "Spaced Repetition",
    "Ebbinghaus",
    "学习工具",
    "复习计划",
    "记忆法",
    "高效学习",
    "单词记忆",
    "知识管理",
  ],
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
    locale: "zh_CN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "EBB Memo - 艾宾浩斯记忆卡片 | 科学高效的间隔重复学习工具",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "EBB Memo - 艾宾浩斯记忆卡片",
    description: SITE_DESCRIPTION,
  },
  alternates: {
    canonical: SITE_URL,
  },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <JsonLd data={getWebSiteJsonLd(SITE_URL)} />
        <JsonLd data={getWebAppJsonLd(SITE_URL)} />
        <JsonLd data={getFaqJsonLd()} />
        <JsonLd data={getHowToJsonLd()} />
        {children}
        <Analytics />
        <noscript>
          <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
            <h1>EBB Memo - 艾宾浩斯记忆卡片</h1>
            <p>基于艾宾浩斯遗忘曲线的免费智能记忆卡片工具，科学安排复习计划，四档评级自动调整复习间隔，让记忆更高效。</p>
            <h2>功能特色</h2>
            <ul>
              <li>科学记忆曲线 — 根据艾宾浩斯遗忘曲线，在最佳时间点提醒复习</li>
              <li>智能复习间隔 — 四档评级：忘记1天、困难3天、良好7天、轻松14天</li>
              <li>追踪学习进度 — 直观查看每张卡片的掌握状态</li>
            </ul>
            <h2>使用方法</h2>
            <ol>
              <li>创建记忆卡片：正面写问题，背面写答案</li>
              <li>开始学习：翻转卡片，诚实评价记忆程度</li>
              <li>四档评级：根据记忆效果选择评级，系统自动安排下次复习时间</li>
            </ol>
            <p>请启用 JavaScript 以使用 EBB Memo 的全部功能。</p>
          </div>
        </noscript>
      </body>
    </html>
  );
}
