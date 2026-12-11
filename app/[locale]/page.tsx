'use client';

import Image from 'next/image';
import { Zap, RefreshCw, BarChart2, ChevronRight, BookOpen, Brain } from 'lucide-react';
import Layout from '@/components/Layout';
import Loading from '@/components/Loading';
import { useCards } from '@/hooks/useCards';
import { useCardGroup } from '@/hooks/useCardGroup';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';

export default function Home() {
  const { cards, isLoaded } = useCards();
  const { getCardGroupStats, getTodayDueReviewCount, isFullyLoaded } = useCardGroup();
  const t = useTranslations();

  const stats = getCardGroupStats();
  const todayDue = getTodayDueReviewCount();
  const hasCards = cards.length > 0;

  if (!isLoaded || !isFullyLoaded) {
    return (
      <Layout>
        <Loading />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-4">
        {/* Hero */}
        <section className="text-center py-10 md:py-16">
          <div className="flex justify-center mb-4">
            <Image src="/logo.svg" alt={t('home.logoAlt')} width={64} height={64} priority />
          </div>
          <h1 className="text-gray-900 mb-3 text-2xl font-medium">
            EBB Memo <span className="sr-only">{t('home.srTitle')}</span>
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto mb-8">
            {t('home.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={'/create'}
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
            >
              <Zap className="w-5 h-5" />
              {hasCards ? t('home.ctaContinueCreate') : t('home.ctaFirstCreate')}
            </Link>
            {hasCards && (
              <Link
                href={'/study'}
                className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 border border-indigo-200 px-6 py-3 rounded-md hover:bg-indigo-50 transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                {t('home.ctaStartStudy')}
                {todayDue > 0 && (
                  <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {todayDue}
                  </span>
                )}
              </Link>
            )}
          </div>
        </section>

        {/* Stats — show only if cards exist */}
        {hasCards && (
          <section className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className="bg-white rounded-md p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl text-indigo-600 font-bold">{cards.length}</div>
              <div className="text-xs text-gray-500 mt-1">{t('home.statTotal')}</div>
            </div>
            <div className="bg-white rounded-md p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl text-green-600 font-bold">{stats.masteredCount}</div>
              <div className="text-xs text-gray-500 mt-1">{t('home.statMastered')}</div>
            </div>
            <div className="bg-white rounded-md p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl text-orange-500 font-bold">{todayDue}</div>
              <div className="text-xs text-gray-500 mt-1">{t('home.statDueToday')}</div>
            </div>
          </section>
        )}

        {/* Features */}
        <section aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-center text-gray-800 mb-6">{t('home.featuresTitle')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: Brain,
                color: 'indigo',
                title: t('home.featureScienceTitle'),
                desc: t('home.featureScienceDesc'),
              },
              {
                icon: RefreshCw,
                color: 'purple',
                title: t('home.featureIntervalTitle'),
                desc: t('home.featureIntervalDesc'),
              },
              {
                icon: BarChart2,
                color: 'blue',
                title: t('home.featureProgressTitle'),
                desc: t('home.featureProgressDesc'),
              },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="bg-white rounded-md p-5 shadow-sm border border-gray-100">
                <div className={`w-10 h-10 rounded-md flex items-center justify-center mb-3 ${
                  color === 'indigo' ? 'bg-indigo-100' : color === 'purple' ? 'bg-purple-100' : 'bg-blue-100'
                }`}>
                  <Icon className={`w-5 h-5 ${
                    color === 'indigo' ? 'text-indigo-600' : color === 'purple' ? 'text-purple-600' : 'text-blue-600'
                  }`} />
                </div>
                <h3 className="text-gray-800 mb-2 font-medium">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tutorial */}
        <section aria-labelledby="tutorial-heading" className="bg-white rounded-md p-6 md:p-8 shadow-sm border border-gray-100">
          <h2 id="tutorial-heading" className="text-gray-800 mb-2">{t('home.tutorialTitle')}</h2>
          <p className="text-gray-500 text-sm mb-6">{t('home.tutorialSubtitle')}</p>
          <div className="space-y-4">
            {[
              {
                step: '01',
                title: t('home.step1Title'),
                desc: t('home.step1Desc'),
                action: { label: t('home.step1Action'), to: '/create' },
              },
              {
                step: '02',
                title: t('home.step2Title'),
                desc: t('home.step2Desc'),
                action: { label: t('home.step2Action'), to: '/study' },
              },
              {
                step: '03',
                title: t('home.step3Title'),
                desc: t('home.step3Desc'),
                action: null,
              },
            ].map(({ step, title, desc, action }) => (
              <div key={step} className="flex gap-4 items-start">
                {/* 例外：步骤编号使用 rounded-full 呈现圆形 */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
                  {step}
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-800 font-medium">{title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{desc}</p>
                  {action && (
                    <Link
                      href={action.to}
                      className="inline-flex items-center gap-1 text-indigo-600 text-sm mt-2 hover:text-indigo-800"
                    >
                      {action.label} <ChevronRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
