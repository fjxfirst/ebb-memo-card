import { getRequestConfig } from 'next-intl/server';

import { routing } from './routing';

/**
 * 请求级国际化配置
 *
 * locale 来源有两处：
 * 1. `requestLocale` —— 由 Proxy 注入的 `X-NEXT-INTL-LOCALE` 请求头决定，
 *    静态渲染时也可通过 `setRequestLocale` 提前写入缓存。
 * 2. 兜底使用 routing.defaultLocale。
 *
 * 消息文件按语言动态加载，使各语言包彼此独立。
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale =
    requested && (routing.locales as readonly string[]).includes(requested)
      ? requested
      : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
