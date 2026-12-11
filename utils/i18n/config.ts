import type { Locale } from 'next-intl';

import { routing } from '@/i18n/routing';

export type { Locale };

/** 当前支持的语言代码（与 next-intl 路由配置保持一致） */
export const LOCALES = routing.locales;

/** 语言选择 Cookie 名称 */
export const LOCALE_COOKIE = 'ebb-locale';

/** 语言 Cookie 有效期（一年） */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/**
 * 判断字符串是否为受支持的语言代码
 *
 * 作为类型守卫使用，可把 string 收窄为受支持的 Locale 字面量联合类型。
 */
export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** BCP-47 形式的语言标签，用于 <html lang> 与 hreflang */
export function getHtmlLang(locale: Locale): string {
  return locale === 'zh' ? 'zh-CN' : 'en';
}

/** Open Graph 使用的 locale 值 */
export function getOpenGraphLocale(locale: Locale): string {
  return locale === 'zh' ? 'zh_CN' : 'en_US';
}
