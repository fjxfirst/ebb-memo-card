import type { Metadata } from 'next';

import { LOCALES, getHtmlLang, type Locale } from './config';

/** 站点地址 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://ebb-memo-card.vercel.app';

/** 站点名称 */
export const SITE_NAME = 'EBB Memo';

/** 去掉路径首尾斜杠，统一为 '' 或 '/xxx' 形式 */
function normalizePath(path: string): string {
  if (!path || path === '/') return '';
  return path.startsWith('/')
    ? path.replace(/\/+$/, '')
    : `/${path.replace(/\/+$/, '')}`;
}

/**
 * 生成多语言 alternates，canonical 指向当前语言，并带 x-default 兜底
 */
export function buildAlternates(
  path: string,
  locale: Locale = LOCALES[0]
): {
  canonical: string;
  languages: Record<string, string>;
} {
  const normalized = normalizePath(path);
  const languages: Record<string, string> = {};

  for (const item of LOCALES) {
    languages[getHtmlLang(item)] = `${SITE_URL}/${item}${normalized}`;
  }

  languages['x-default'] = `${SITE_URL}/${LOCALES[0]}${normalized}`;

  return {
    canonical: `${SITE_URL}/${locale}${normalized}`,
    languages,
  };
}

/**
 * 构造带语言 alternates 的页面 metadata
 */
export function buildLocalizedMetadata(
  locale: Locale,
  path: string,
  meta: { title: string; description: string },
  options?: { noIndex?: boolean; twitterCard?: 'summary' | 'summary_large_image' }
): Metadata {
  const normalized = normalizePath(path);
  const url = `${SITE_URL}/${locale}${normalized}`;
  const languages: Record<string, string> = {};

  for (const item of LOCALES) {
    languages[getHtmlLang(item)] = `${SITE_URL}/${item}${normalized}`;
  }

  languages['x-default'] = `${SITE_URL}/${LOCALES[0]}${normalized}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: SITE_NAME,
      locale: locale === 'zh' ? 'zh_CN' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: options?.twitterCard ?? 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
    robots: options?.noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}
