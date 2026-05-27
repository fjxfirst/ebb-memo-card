'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Layers, PlusCircle, BookOpen, List, Info } from 'lucide-react';
import Layout from '@/components/Layout';
import { useCards } from '@/hooks/useCards';
import { useCardGroup } from '@/hooks/useCardGroup';

export default function ProfilePage() {
  const router = useRouter();
  const { cards, isLoaded, maxCapacity } = useCards();
  const { user, getCardGroupStats, isFullyLoaded } = useCardGroup();

  const stats = getCardGroupStats(cards);

  // 加载 iconfont 字体图标脚本
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/iconfont.js';
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);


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
        {/* User info */}
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-md p-6 text-white">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-white/70 text-sm">当前用户</div>
              <div className="text-white font-semibold text-xl">{user.name}</div>
            </div>
          </div>
        </div>

        {/* Local storage tip */}
        {cards.length > 0 && (
          <div className="bg-blue-50/80 border border-blue-100 rounded-md p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800 leading-relaxed">
              温馨提示：<br/>当前所有数据均保存在您的本地浏览器中，暂不支持跨设备同步。清理浏览器缓存会导致数据丢失，请谨慎操作。
            </div>
          </div>
        )}

        {/* Card set summary */}
        <div className="bg-white rounded-md p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-500" />
              <h2 className="text-gray-900 font-medium">我的卡片</h2>
            </div>
            <Link
              href="/create"
              className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800"
            >
              <PlusCircle className="w-4 h-4" />
              添加
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="text-2xl text-gray-800 font-bold">{cards.length}</div>
              <div className="text-xs text-gray-400">总卡片</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-green-600 font-bold">{stats.masteredCount}</div>
              <div className="text-xs text-gray-400">已掌握</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-indigo-600 font-bold">{maxCapacity - cards.length}</div>
              <div className="text-xs text-gray-400">剩余容量</div>
            </div>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            {cards.length > 0 && (
              <Link
                href="/study"
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-md hover:bg-indigo-700 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                开始学习
              </Link>
            )}
            <button
              onClick={() => router.push('/cards')}
              className="flex-1 flex items-center justify-center gap-2 bg-white text-indigo-600 border border-indigo-200 py-2.5 rounded-md hover:bg-indigo-50 transition-colors cursor-pointer"
            >
              <List className="w-4 h-4" />
              卡片管理
            </button>
          </div>
        </div>
      </div>

      {/* 悬浮意见反馈按钮 */}
      <Link
        href="/feedback"
        className="fixed right-0 bottom-24 md:bottom-8 z-40 flex flex-col items-center gap-1 bg-white text-gray-600 px-2 py-2 rounded-l-md shadow-md hover:shadow-lg transition-shadow"
      >
        <svg className="w-4 h-4" aria-hidden="true">
          <use xlinkHref="#icon-comment-filling" />
        </svg>
        <span className="text-xs font-medium leading-tight">意<br/>见<br/>反<br/>馈</span>
      </Link>
    </Layout>
  );
}
