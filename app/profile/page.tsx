'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Layers, PlusCircle, BookOpen, AlertTriangle, Zap } from 'lucide-react';
import Layout from '@/components/Layout';
import CardListItem from '@/components/CardListItem';
import { useCards } from '@/hooks/useCards';
import { useCardGroup } from '@/hooks/useCardGroup';

// 删除确认弹窗组件
function ConfirmDialog({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <h3 className="text-gray-900 font-medium">删除卡片</h3>
        </div>
        <p className="text-gray-500 text-sm mb-6">确定删除此卡片吗？此操作无法撤销。</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-colors"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { cards, deleteCard, isLoaded, maxCapacity } = useCards();
  const { user, getCardGroupStats, isFullyLoaded } = useCardGroup();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const stats = getCardGroupStats();

  // 编辑卡片：跳转到编辑页面
  function handleEdit(id: string) {
    router.push(`/edit?id=${id}`);
  }

  function handleDeleteConfirm() {
    if (!deletingId) return;
    deleteCard(deletingId);
    setDeletingId(null);
  }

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
      <div className="space-y-6">
        {deletingId && (
          <ConfirmDialog
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeletingId(null)}
          />
        )}

        {/* User info */}
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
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

        {/* Card set summary */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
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
          {cards.length > 0 && (
            <Link
              href="/study"
              className="mt-4 flex items-center justify-center gap-2 w-full bg-indigo-600 text-white py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              开始学习
            </Link>
          )}
        </div>

        {/* Card list */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-700 font-medium">卡片列表</h2>
            <button className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 transition-colors">
              <Zap className="w-4 h-4" />
              做练习
            </button>
          </div>
          {cards.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-gray-100 shadow-sm">
              <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Layers className="w-7 h-7 text-gray-400" />
              </div>
              <p className="text-gray-500 mb-4">还没有卡片，快去创建第一张吧！</p>
              <Link
                href="/create"
                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                创建卡片
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cards.map((card) => (
                <CardListItem
                  key={card.id}
                  card={card}
                  onDelete={(id) => setDeletingId(id)}
                  onEdit={handleEdit}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
