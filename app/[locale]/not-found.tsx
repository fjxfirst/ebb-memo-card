'use client';

import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

/**
 * ??????? 404 ??
 *
 * ???????????????????? /en/unknown??
 * ????? [locale] ?????????????????????????
 */
export default function LocaleNotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-5xl font-bold text-indigo-600">404</p>
      <h1 className="text-xl font-semibold text-gray-900">{t('title')}</h1>
      <p className="text-gray-500">{t('description')}</p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
      >
        {t('backHome')}
      </Link>
    </div>
  );
}
