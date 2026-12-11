import { defineRouting } from 'next-intl/routing';

/**
 * 国际化路由配置
 *
 * - defaultLocale 设为 'en'：用户语言不属于中/英文时（如 fr、ja、ko），
 *   由 @formatjs/intl-localematcher 回落到该语言，从而满足
 *   「非中文地区显示英文」的需求。
 * - localePrefix 设为 'always'：所有页面都带语言前缀（/zh/...、/en/...）。
 */
export const routing = defineRouting({
  locales: ['zh', 'en'],
  defaultLocale: 'en',
  localePrefix: 'always',
  // 记录用户显式选择的语言，与自研 Proxy 保持一致的 Cookie 名称
  localeCookie: {
    name: 'ebb-locale',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  },
});

export type AppLocale = (typeof routing.locales)[number];
