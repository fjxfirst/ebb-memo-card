/**
 * JSON-LD 结构化数据组件
 * 用于向搜索引擎提供丰富的结构化信息，提升搜索结果展示效果
 */

import { getTranslations } from 'next-intl/server';

import { getHtmlLang, type Locale } from '@/utils/i18n/config';

type JsonLdData = Record<string, unknown>;

export default function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** 网站级结构化数据 */
export async function getWebSiteJsonLd(siteUrl: string, locale: Locale) {
  const t = await getTranslations('seo');

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "EBB Memo",
    alternateName: t('alternateName'),
    url: `${siteUrl}/${locale}`,
    description: t('websiteDescription'),
    inLanguage: getHtmlLang(locale),
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/${locale}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

/** 软件应用结构化数据 */
export async function getWebAppJsonLd(siteUrl: string, locale: Locale) {
  const t = await getTranslations('seo');

  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "EBB Memo",
    alternateName: t('alternateName'),
    url: `${siteUrl}/${locale}`,
    description: t('appDescription'),
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web Browser",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "CNY",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      t('feature1'),
      t('feature2'),
      t('feature3'),
      t('feature4'),
      t('feature5'),
      t('feature6'),
      t('feature7'),
    ],
    softwareVersion: "1.0",
    inLanguage: getHtmlLang(locale),
    screenshot: `${siteUrl}/${locale}/opengraph-image`,
  };
}

/** FAQ 结构化数据 */
export async function getFaqJsonLd(locale: Locale) {
  const t = await getTranslations('seo');

  const faq = [
    { question: t('faq1Question'), answer: t('faq1Answer') },
    { question: t('faq2Question'), answer: t('faq2Answer') },
    { question: t('faq3Question'), answer: t('faq3Answer') },
    { question: t('faq4Question'), answer: t('faq4Answer') },
    { question: t('faq5Question'), answer: t('faq5Answer') },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: getHtmlLang(locale),
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** 面包屑导航结构化数据 */
export async function getBreadcrumbJsonLd(
  siteUrl: string,
  locale: Locale,
  items: { name: string; path: string }[]
) {
  const t = await getTranslations('seo');

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t('breadcrumbHome'),
        item: `${siteUrl}/${locale}`,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: `${siteUrl}/${locale}${item.path}`,
      })),
    ],
  };
}

/** 操作指南结构化数据（HowTo） */
export async function getHowToJsonLd(locale: Locale) {
  const t = await getTranslations('seo');

  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: t('howToName'),
    description: t('howToDescription'),
    inLanguage: getHtmlLang(locale),
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: t('howToStep1Name'),
        text: t('howToStep1Text'),
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: t('howToStep2Name'),
        text: t('howToStep2Text'),
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: t('howToStep3Name'),
        text: t('howToStep3Text'),
      },
    ],
    totalTime: "PT5M",
  };
}
