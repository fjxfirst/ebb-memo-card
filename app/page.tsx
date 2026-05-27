'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Zap, RefreshCw, BarChart2, ChevronRight, BookOpen, Brain } from 'lucide-react';
import Layout from '@/components/Layout';
import { useCards } from '@/hooks/useCards';
import { useCardGroup } from '@/hooks/useCardGroup';

export default function Home() {
  const { cards, isLoaded } = useCards();
  const { getCardGroupStats, getTodayDueReviewCount, isFullyLoaded } = useCardGroup();
  
  const stats = getCardGroupStats();
  const todayDue = getTodayDueReviewCount();
  const hasCards = cards.length > 0;

  if (!isLoaded || !isFullyLoaded) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-gray-500">加载中...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-4">
        {/* Hero */}
        <section className="text-center py-10 md:py-16">
          <div className="flex justify-center mb-4">
            <Image src="/logo.svg" alt="EBB Memo 艾宾浩斯记忆卡片 Logo" width={64} height={64} priority />
          </div>
          <h1 className="text-gray-900 mb-3 text-2xl font-medium">
            EBB Memo <span className="sr-only">- 艾宾浩斯记忆卡片学习工具</span>
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto mb-8">
            基于艾宾浩斯遗忘曲线的智能记忆卡片工具，科学安排复习计划，让记忆更高效。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/create"
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
            >
              <Zap className="w-5 h-5" />
              {hasCards ? '继续创建卡片' : '开始创建第一张卡片'}
            </Link>
            {hasCards && (
              <Link
                href="/study"
                className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 border border-indigo-200 px-6 py-3 rounded-md hover:bg-indigo-50 transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                开始学习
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
              <div className="text-xs text-gray-500 mt-1">总卡片</div>
            </div>
            <div className="bg-white rounded-md p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl text-green-600 font-bold">{stats.masteredCount}</div>
              <div className="text-xs text-gray-500 mt-1">已掌握</div>
            </div>
            <div className="bg-white rounded-md p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl text-orange-500 font-bold">{todayDue}</div>
              <div className="text-xs text-gray-500 mt-1">今日待复习</div>
            </div>
          </section>
        )}

        {/* Features */}
        <section aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-center text-gray-800 mb-6">为什么选择艾宾浩斯记忆法？</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: Brain,
                color: 'indigo',
                title: '科学记忆曲线',
                desc: '根据艾宾浩斯遗忘曲线，在最佳时间点提醒复习，巩固长期记忆。',
              },
              {
                icon: RefreshCw,
                color: 'purple',
                title: '智能复习间隔',
                desc: '四档评级自动调整复习间隔：忘记1天、困难3天、良好7天、轻松14天。',
              },
              {
                icon: BarChart2,
                color: 'blue',
                title: '追踪学习进度',
                desc: '直观查看每张卡片的掌握状态，了解自己的学习成果。',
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
          <h2 id="tutorial-heading" className="text-gray-800 mb-2">三步学会使用</h2>
          <p className="text-gray-500 text-sm mb-6">每张卡片都选一次&ldquo;轻松&rdquo;，才算完成</p>
          <div className="space-y-4">
            {[
              {
                step: '01',
                title: '创建记忆卡片',
                desc: '在正面写下问题或提示词，在背面写下答案或详解。支持任意文本内容。',
                action: { label: '去创建', to: '/create' },
              },
              {
                step: '02',
                title: '开始学习',
                desc: '查看卡片正面，尝试回忆答案，然后翻转查看背面答案，诚实评价自己的记忆程度。',
                action: { label: '去学习', to: '/study' },
              },
              {
                step: '03',
                title: '四档评级',
                desc: '根据记忆效果选择：忘记（1天后复习）、困难（3天）、良好（7天）、轻松（14天）。每张卡片都选一次"轻松"，才算完成今天的目标。',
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
