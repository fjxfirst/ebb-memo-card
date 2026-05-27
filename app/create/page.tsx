'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { PlusCircle, BookOpen, AlertCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import Toast, { ToastMessage } from '@/components/Toast';
import { useCards } from '@/hooks/useCards';
import { resetSessionState } from '@/utils/storage';

const MAX_CARDS = 20;

export default function CreatePage() {
  const router = useRouter();
  const { createCard, getCardsCount, canCreateCard, maxCapacity, isLoaded } = useCards();
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [message, setMessage] = useState<ToastMessage | null>(null);

  const usedCount = isLoaded ? getCardsCount() : 0;
  const isFull = usedCount >= MAX_CARDS;

  const clearMessage = useCallback(() => setMessage(null), []);

  function showMsg(type: 'success' | 'error', text: string) {
    setMessage({ type, text });
  }

  function handleCreateCard(): boolean {
    if (!front.trim() || !back.trim()) {
      showMsg('error', '请填写正面和背面内容');
      return false;
    }
    if (!canCreateCard()) {
      showMsg('error', `卡组容量已达上限（${maxCapacity}张），请先删除一些卡片`);
      return false;
    }
    const card = createCard(front.trim(), back.trim());
    if (!card) {
      showMsg('error', `保存失败：当前最多支持 ${maxCapacity} 张卡片。`);
      return false;
    }
    return true;
  }

  function handleContinue() {
    if (handleCreateCard()) {
      setFront('');
      setBack('');
      showMsg('success', '卡片已保存！');
    }
  }

  function handleStudy() {
    if (handleCreateCard()) {
      resetSessionState();
      router.replace('/study');
    }
  }

  if (!isLoaded) {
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
      <div className="max-w-2xl mx-auto space-y-4">
        <div>
          <h1 className="text-gray-900 text-xl font-medium">新建记忆卡片</h1>
          <p className="text-gray-500 text-sm mt-1">正面写问题或提示，背面写答案或详解</p>
        </div>

        {/* Capacity bar */}
        <div className="bg-white rounded-md p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">卡组容量</span>
            <span className={`text-sm font-medium ${isFull ? 'text-red-500' : 'text-gray-700'}`}>
              已使用：{usedCount}/{MAX_CARDS}
            </span>
          </div>
          {/* 例外：进度条使用 rounded-full 实现药丸形状 */}
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${isFull ? 'bg-red-500' : 'bg-indigo-500'}`}
              style={{ width: `${(usedCount / MAX_CARDS) * 100}%` }}
            />
          </div>
          {isFull && (
            <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              卡组已满，请先在"我的"页面删除一些卡片
            </p>
          )}
        </div>

        {/* Toast notification */}
        <Toast message={message} onClose={clearMessage} />

        {/* Form */}
        <div className="space-y-3">
          <div className="bg-white rounded-md p-3 border border-gray-100 shadow-sm text-[0px]">
            <label className="block text-gray-700 mb-1 text-sm font-medium">
              正面（问题 / 提示）
            </label>
            <textarea
              className="w-full min-h-[120px] p-3 bg-gray-50 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none text-base text-gray-800 placeholder:text-gray-400"
              placeholder="例如：什么是艾宾浩斯遗忘曲线？"
              value={front}
              onChange={(e) => setFront(e.target.value)}
              disabled={isFull}
            />
          </div>

          <div className="bg-white rounded-md p-3 border border-gray-100 shadow-sm text-[0px]">
            <label className="block text-gray-700 mb-1 text-sm font-medium">
              背面（答案 / 详解）
            </label>
            <textarea
              className="w-full min-h-[120px] p-3 bg-gray-50 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none text-base text-gray-800 placeholder:text-gray-400"
              placeholder="例如：描述记忆随时间流逝而减退的规律，由德国心理学家赫尔曼·艾宾浩斯提出。"
              value={back}
              onChange={(e) => setBack(e.target.value)}
              disabled={isFull}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleContinue}
            disabled={isFull}
            className="flex-1 flex items-center justify-center gap-2 bg-white text-indigo-600 border border-indigo-200 px-6 py-3 rounded-md hover:bg-indigo-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <PlusCircle className="w-5 h-5" />
            保存并继续创建
          </button>
          <button
            onClick={handleStudy}
            disabled={isFull}
            className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <BookOpen className="w-5 h-5" />
            保存并开始学习
          </button>
        </div>

        {/* Tip */}
        <p className="text-center text-gray-400 text-sm">
          创建后可在「我的」页面管理所有卡片
        </p>
      </div>
    </Layout>
  );
}
