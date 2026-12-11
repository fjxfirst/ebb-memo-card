'use client';

import { Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { Link, usePathname } from '@/i18n/navigation';

/**
 * 语言切换入口
 *
 * 通过 next-intl 的 Link 的 `locale` 属性切换到另一种语言版本：
 * - 自动拼接语言前缀
 * - 自动写入语言偏好 Cookie
 * - 自动补上 hreflang 属性，便于搜索引擎识别
 */
export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations('nav');
  const pathname = usePathname();

  // usePathname 不含查询参数，客户端挂载后同步一次，保证编辑页的 ?id= 不丢失
  const [search, setSearch] = useState('');

  useEffect(() => {
    setSearch(window.location.search);
  }, [pathname]);

  const targetLocale = locale === 'zh' ? 'en' : 'zh';

  return (
    <Link
      href={`${pathname}${search}`}
      locale={targetLocale}
      aria-label={t('languageSwitchLabel')}
      title={t('languageSwitchLabel')}
      className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors ${className}`}
    >
      <Languages className="w-4 h-4" />
      <span className="text-sm">{t('otherLanguage')}</span>
    </Link>
  );
}
