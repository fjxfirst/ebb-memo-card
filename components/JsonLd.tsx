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
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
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
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "CNY",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      "基于艾宾浩斯遗忘曲线的科学记忆",
      "四档评级：忘记、困难、良好、轻松",
      "智能复习间隔自动调整",
      "学习进度追踪",
      "支持创建和编辑记忆卡片",
      "本地存储，无需注册",
      "PWA 支持，可离线使用",
    ],
    softwareVersion: "1.0",
    inLanguage: "zh-CN",
    screenshot: `${siteUrl}/opengraph-image`,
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
      {
        "@type": "Question",
        name: "EBB Memo 如何使用？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "使用 EBB Memo 只需三步：1. 创建记忆卡片（正面写问题，背面写答案）；2. 开始学习，翻转卡片回忆答案；3. 根据记忆效果选择四档评级，系统自动安排下次复习时间。",
        },
      },
      {
        "@type": "Question",
        name: "数据存储在哪里？会丢失吗？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "EBB Memo 的所有数据保存在您的本地浏览器中（localStorage），不会上传到服务器。但清理浏览器缓存会导致数据丢失，请谨慎操作。",
        },
      },
    ],
  };
}

/** 面包屑导航结构化数据 */
export function getBreadcrumbJsonLd(
  siteUrl: string,
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "首页",
        item: siteUrl,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: `${siteUrl}${item.path}`,
      })),
    ],
  };
}

/** 操作指南结构化数据（HowTo） */
export function getHowToJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "如何使用 EBB Memo 进行艾宾浩斯记忆法学习",
    description:
      "三步学会使用 EBB Memo 艾宾浩斯记忆卡片工具，科学安排复习计划，让记忆更高效。",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "创建记忆卡片",
        text: "在正面写下问题或提示词，在背面写下答案或详解。支持任意文本内容。",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "开始学习",
        text: "查看卡片正面，尝试回忆答案，然后翻转查看背面答案，诚实评价自己的记忆程度。",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "四档评级",
        text: "根据记忆效果选择评级：忘记（1天后复习）、困难（3天后复习）、良好（7天后复习）、轻松（14天后复习）。每张卡片都选一次\u201C轻松\u201D，才算完成今天的目标。",
      },
    ],
    totalTime: "PT5M",
  };
}
