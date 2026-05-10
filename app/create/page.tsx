'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import CardForm from '@/components/CardForm';
import { useCards } from '@/hooks/useCards';

export default function CreatePage() {
  const router = useRouter();
  const { createCard, getCardsCount, maxCapacity, isLoaded } = useCards();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentCount = isLoaded ? getCardsCount() : 0;
  const remainingCapacity = maxCapacity - currentCount;
  const isAtCapacity = remainingCapacity <= 0;

  const handleSubmit = (front: string, back: string) => {
    if (isAtCapacity) return;

    setIsSubmitting(true);
    const card = createCard(front, back);
    setIsSubmitting(false);

    if (card) {
      router.push('/profile');
    }
  };

  const handleContinue = (front: string, back: string) => {
    if (isAtCapacity) return;

    setIsSubmitting(true);
    createCard(front, back);
    setIsSubmitting(false);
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
      <header className="w-full p-4 flex justify-between items-center max-w-2xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">创建卡片</h1>
        <Link
          href="/"
          className="px-4 py-2 text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
        >
          返回首页
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 dark:bg-gray-800 dark:border-gray-700 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">新建记忆卡片</h2>
            <span className={`text-sm font-medium ${isAtCapacity ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
              已使用：{currentCount}/{maxCapacity}
            </span>
          </div>

          {isAtCapacity ? (
            <div className="text-center py-8">
              <p className="text-red-500 mb-4">卡组容量已达上限（{maxCapacity}张），请先删除一些卡片</p>
              <Link
                href="/profile"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                查看我的卡片
              </Link>
            </div>
          ) : (
            <>
              <CardForm onSubmit={handleSubmit} onCancel={() => router.push('/')} isLoading={isSubmitting} />

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                <p className="text-center text-sm text-gray-500 mb-2">保存卡片后可以继续添加更多</p>
                <button
                  type="button"
                  onClick={() => {
                    const frontInput = document.getElementById('front') as HTMLTextAreaElement | null;
                    const backInput = document.getElementById('back') as HTMLTextAreaElement | null;
                    const front = frontInput?.value || '';
                    const back = backInput?.value || '';
                    if (front.trim() && back.trim()) {
                      handleContinue(front, back);
                    }
                  }}
                  className="w-full px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600 transition-colors"
                >
                  保存并继续创建
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}