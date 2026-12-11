/**
 * 国际化语言判定
 *
 * 需求：首次访问时按浏览器语言选择界面语言，
 * 中文地区显示中文，其余地区（非中文）统一显示英文。
 *
 * 这里不直接依赖 @formatjs/intl-localematcher 的默认回落行为，
 * 因为它在无法精确匹配时会回落到 defaultLocale，
 * 导致 zh-TW / zh-HK 等繁体中文地区被误判为英文。
 */

/** 与 next-intl 约定的请求头名称，用于把当前语言传递给服务端组件 */
export const LOCALE_HEADER = 'X-NEXT-INTL-LOCALE'

interface LanguageRange {
  tag: string
  quality: number
}

/**
 * 解析 Accept-Language 请求头，按质量值从高到低返回语言标签列表
 */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return []

  const ranges: LanguageRange[] = header.split(',').map((part) => {
    const [tag, ...parameters] = part.trim().split(';')
    const qParam = parameters
      .map((parameter) => parameter.trim())
      .find((parameter) => parameter.startsWith('q='))
    const parsed = qParam ? Number.parseFloat(qParam.slice(2)) : 1

    return {
      tag: tag.trim().toLowerCase(),
      quality: Number.isNaN(parsed) ? 0 : parsed,
    }
  })

  return ranges
    .filter((range) => range.tag.length > 0 && range.quality > 0)
    .sort((a, b) => b.quality - a.quality)
    .map((range) => range.tag)
}

/**
 * 根据 Accept-Language 判断用户语言：
 * 首选语言为中文（含 zh-CN / zh-TW / zh-HK 等变体）时返回中文，
 * 其余情况统一返回英文。
 */
export function detectLocale(
  header: string | null | undefined,
  supported: readonly string[],
  defaultLocale: string
): string {
  const tags = parseAcceptLanguage(header)

  if (tags.length === 0) {
    // 没有语言偏好信息时使用默认语言
    return defaultLocale
  }

  for (const tag of tags) {
    const primary = tag.split('-')[0]
    if (supported.includes(primary)) return primary
  }

  // 非中文地区统一使用默认语言（英文）
  return defaultLocale
}
