'use client';

import Link from 'next/link';
import CardListItem from '@/components/CardListItem';
import { useCards } from '@/hooks/useCards';
import { useCardGroup } from '@/hooks/useCardGroup';

export default function ProfilePage() {
  const { cards, deleteCard, isLoaded } = useCards();
  const { user, cardGroup, getCardGroupStats, getTodayDueReviewCount, isFullyLoaded } = useCardGroup();

  const stats = getCardGroupStats();
  const todayDueReviewCount = getTodayDueReviewCount();

  const handleDeleteCard = (cardId: string) => {
    if (!window.confirm('确定删除此卡片吗？')) {
      return;
    }
    deleteCard(cardId);
  };

  if (!isLoaded || !isFullyLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">加载中...</p>
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <header className="w-full p-4 sm:p-5 flex justify-between items-center max-w-2xl mx-auto gap-3">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">个人中心</h1>
          <Link href="/" className="text-gray-600 hover:text-gray-800 dark:text-gray-300">
            返回首页
          </Link>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-12 sm:py-16 text-center">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 dark:bg-gray-800 dark:border-gray-700 p-6 sm:p-8">
            <p className="text-gray-500 dark:text-gray-400 mb-6">还没有创建任何卡片</p>
            <Link
              href="/create"
              className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
            >
              创建第一张卡片
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="w-full p-4 sm:p-5 flex justify-between items-center max-w-2xl mx-auto gap-3">
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">个人中心</h1>
        <Link href="/" className="text-gray-600 hover:text-gray-800 dark:text-gray-300">
          返回首页
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 sm:py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 dark:bg-gray-800 dark:border-gray-700 p-4 sm:p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-xl">👤</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{user.name}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{cardGroup.name}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalCards}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">总卡片数</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
              <p className="text-2xl font-bold text-green-600 dark:text-green-300">{stats.masteredCount}</p>
              <p className="text-sm text-green-600 dark:text-green-400">已简单</p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-4">
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-300">{todayDueReviewCount}</p>
              <p className="text-sm text-yellow-600 dark:text-yellow-400">今日待复习</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">我的卡片</h3>
          <Link
            href="/create"
            className="inline-flex justify-center px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
          >
            添加卡片
          </Link>
        </div>

        <div className="space-y-3">
          {cards.map((card) => (
            <CardListItem key={card.id} card={card} onDelete={handleDeleteCard} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/study"
            className="w-full sm:w-auto text-center px-8 py-3 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors"
          >
            开始学习
          </Link>
        </div>
      </main>
    </div>
  );
}
