/**
 * JSON-LD 结构化数据组件
 * 用于向搜索引擎提供丰富的结构化信息，提升搜索结果展示效果
 */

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
export function getWebSiteJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "EBB Memo",
    alternateName: "艾宾浩斯记忆卡片",
    url: siteUrl,
    description:
      "基于艾宾浩斯遗忘曲线的免费智能记忆卡片工具，科学安排复习计划，让记忆更高效。",
    inLanguage: "zh-CN",
  };
}

/** 软件应用结构化数据 */
export function getWebAppJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "EBB Memo",
    alternateName: "艾宾浩斯记忆卡片",
    url: siteUrl,
    description:
      "基于艾宾浩斯遗忘曲线的免费智能记忆卡片工具，科学安排复习计划，四档评级自动调整复习间隔。",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "CNY",
    },
    featureList: [
      "基于艾宾浩斯遗忘曲线的科学记忆",
      "四档评级：忘记、困难、良好、轻松",
      "智能复习间隔自动调整",
      "学习进度追踪",
      "支持创建和编辑记忆卡片",
    ],
    inLanguage: "zh-CN",
  };
}

/** FAQ 结构化数据 */
export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "什么是艾宾浩斯遗忘曲线？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "艾宾浩斯遗忘曲线描述了记忆随时间推移而衰退的规律，由德国心理学家赫尔曼·艾宾浩斯提出。EBB Memo 根据这一曲线科学安排复习时间，帮助用户高效巩固记忆。",
        },
      },
      {
        "@type": "Question",
        name: "EBB Memo 的四档评级是什么？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "EBB Memo 提供四档评级系统：忘记（1天后复习）、困难（3天后复习）、良好（7天后复习）、轻松（14天后复习）。系统根据评级自动调整下次复习时间。",
        },
      },
      {
        "@type": "Question",
        name: "EBB Memo 是免费的吗？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "是的，EBB Memo 完全免费使用。所有数据保存在本地浏览器中，无需注册账号即可使用。",
        },
      },
    ],
  };
}

