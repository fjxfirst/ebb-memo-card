'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import CardForm from '@/components/CardForm';
import { useCards } from '@/hooks/useCards';
import { resetSessionState } from '@/utils/storage';

export default function CreatePage() {
  const router = useRouter();
  const { createCard, getCardsCount, getRemainingCapacity, canCreateCard, maxCapacity, isLoaded } = useCards();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const currentCount = isLoaded ? getCardsCount() : 0;
  const remainingCapacity = maxCapacity - currentCount;
  const isAtCapacity = remainingCapacity <= 0;

  const handleSubmit = async (front: string, back: string, action: 'save' | 'continue' | 'study') => {
    if (!canCreateCard()) {
      setSubmitError(`卡组容量已达上限（${maxCapacity} 张），请先删除卡片后再创建。`);
      return false;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    const card = createCard(front, back);
    setIsSubmitting(false);

    if (!card) {
      setSubmitError(`保存失败：当前最多支持 ${maxCapacity} 张卡片。你可以先到个人中心删除后继续创建。`);
      return false;
    }

    if (action === 'save') {
      router.push('/profile');
      return true;
    }

    if (action === 'study') {
      // 创建后清理旧会话快照，保证学习入口从当前卡片集合重新初始化。
      resetSessionState();
      router.push('/study');
      return true;
    }

    return true;
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">加载中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="w-full p-4 sm:p-5 flex justify-between items-center max-w-2xl mx-auto gap-3">
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">创建卡片</h1>
        <Link
          href="/"
          className="px-4 py-2 text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
        >
          返回首页
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 sm:py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 dark:bg-gray-800 dark:border-gray-700 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">新建记忆卡片</h2>
            <span className={`text-sm font-medium ${isAtCapacity ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
              已使用：{currentCount}/{maxCapacity}
            </span>
          </div>

          {!isAtCapacity && (
            <p className={`mb-4 rounded-md px-3 py-2 text-sm ${remainingCapacity <= 2 ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300' : 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'}`}>
              当前还可创建 {remainingCapacity} 张卡片。
            </p>
          )}

          {submitError && !isAtCapacity && (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
              <p>{submitError}</p>
              <Link href="/profile" className="mt-2 inline-flex font-medium underline underline-offset-2">
                前往个人中心管理卡片
              </Link>
            </div>
          )}

          {isAtCapacity ? (
            <div className="text-center py-8">
              <p className="text-red-500 mb-4">卡组容量已达上限（{maxCapacity}张），请先删除一些卡片后继续创建</p>
              <Link
                href="/profile"
                className="inline-flex px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                查看我的卡片
              </Link>
            </div>
          ) : (
            <>
              <CardForm
                onSubmit={handleSubmit}
                onCancel={() => router.push('/')}
                isLoading={isSubmitting}
                disabledActions={{
                  continue: getRemainingCapacity() <= 0,
                  study: getRemainingCapacity() <= 0,
                }}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}
