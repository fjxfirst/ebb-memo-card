import { NextResponse, type NextRequest } from 'next/server';

import { routing } from './i18n/routing';
import { LOCALE_HEADER, detectLocale } from './utils/i18n/detect';

/** 语言 Cookie 名称（与 next-intl 的 localeCookie 配置保持一致） */
const LOCALE_COOKIE = 'ebb-locale';

/** 语言 Cookie 有效期（一年） */
const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/**
 * 解析路径中的语言前缀，若没有合法前缀则返回 null
 */
function getLocalePrefix(pathname: string): string | null {
  const segment = pathname.split('/')[1];
  return (routing.locales as readonly string[]).includes(segment) ? segment : null;
}

/**
 * 解析当前请求应当使用的语言：
 * 1. 用户手动选择的语言（Cookie）优先
 * 2. 其次依据浏览器 Accept-Language 判断
 */
function resolveLocale(request: NextRequest): { locale: string; fromCookie: boolean } {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;

  if (cookieLocale && (routing.locales as readonly string[]).includes(cookieLocale)) {
    return { locale: cookieLocale, fromCookie: true };
  }

  return {
    locale: detectLocale(
      request.headers.get('accept-language'),
      routing.locales,
      routing.defaultLocale
    ),
    fromCookie: false,
  };
}

/**
 * 国际化路由 Proxy：
 * - 无语言前缀的请求统一重定向到 /{locale}/...
 * - 已带语言前缀的请求透传，并附加 next-intl 约定的语言请求头
 * - 首次访问时依据 Accept-Language 判定语言并写入 Cookie
 *
 * 语言判定使用自研实现而非 next-intl 内置匹配：
 * 内置匹配在无法精确命中时会回落到 defaultLocale，
 * 导致 zh-TW / zh-HK 等繁体中文地区被误判为英文。
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const prefixLocale = getLocalePrefix(pathname);

  // 已带语言前缀的路径直接放行（同时附加语言请求头）
  if (prefixLocale) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(LOCALE_HEADER, prefixLocale);

    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const { locale, fromCookie } = resolveLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;

  const response = NextResponse.redirect(url);

  // 首次访问：记录判定结果，保证后续访问语言稳定
  if (!fromCookie) {
    response.cookies.set(LOCALE_COOKIE, locale, {
      path: '/',
      maxAge: LOCALE_COOKIE_MAX_AGE,
      sameSite: 'lax',
    });
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * 匹配除以下路径外的所有请求：
     * - api（API 路由）
     * - _next/static、_next/image（构建产物与图片优化）
     * - favicon.ico、logo.svg、iconfont.js（静态资源）
     * - sitemap.xml、robots.txt、manifest.webmanifest（SEO 元数据）
     * - _not-found（Next.js 内部 404 路由，需要直接渲染全局 404 页面）
     */
    '/((?!api|_next/static|_next/image|favicon\\.ico|logo\\.svg|iconfont\\.js|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest|_not-found).*)',
  ],
};
