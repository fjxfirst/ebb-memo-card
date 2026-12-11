'use client';

import { useState } from 'react';
import { Layers, PlusCircle, Zap, ArrowLeft } from 'lucide-react';
import Layout from '@/components/Layout';
import Loading from '@/components/Loading';
import CardListItem from '@/components/CardListItem';
import ConfirmDialog from '@/components/ConfirmDialog';
import Toast, { ToastMessage } from '@/components/Toast';
import { useCards } from '@/hooks/useCards';
import { useStudy } from '@/hooks/useStudy';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';

export default function CardsPage() {
  const router = useRouter();
  const t = useTranslations();
  const { cards, deleteCard, isLoaded } = useCards();
  const { startPracticeSession, removeCardFromActiveSession } = useStudy();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<ToastMessage | null>(null);

  const clearMessage = () => setMessage(null);

  // 处理做练习按钮点击
  function handleStartPractice() {
    const result = startPracticeSession();
    if (!result.success) {
      setMessage({ type: 'error', text: t('cards.noPracticeCards') });
      return;
    }
    router.push('/study');
  }

  // 编辑卡片：跳转到编辑页面
  function handleEdit(id: string) {
    router.push(`/edit?id=${id}&from=cards`);
  }

  function handleDeleteConfirm() {
    if (!deletingId) return;
    removeCardFromActiveSession(deletingId);
    deleteCard(deletingId);
    setDeletingId(null);
  }

  if (!isLoaded) {
    return (
      <Layout>
        <Loading />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-4">
        {deletingId && (
          <ConfirmDialog
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeletingId(null)}
          />
        )}

        <Toast message={message} onClose={clearMessage} />

        {/* 页面标题 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push('/profile')}
              className="w-8 h-8 flex items-center justify-center rounded-md text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
              title={t('cards.back')}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg text-gray-900 font-semibold">{t('cards.title')}</h1>
          </div>
          <div className="flex items-center gap-3">
            {cards.length > 0 && (
              <button
                onClick={handleStartPractice}
                className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                {t('cards.practice')}
              </button>
            )}
            <Link
              href={'/create'}
              className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800"
            >
              <PlusCircle className="w-4 h-4" />
              {t('cards.add')}
            </Link>
          </div>
        </div>

        {/* 卡片列表 */}
        {cards.length === 0 ? (
          <div className="bg-white rounded-md p-10 text-center border border-gray-100 shadow-sm">
            <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Layers className="w-7 h-7 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-4">{t('cards.empty')}</p>
            <Link
              href={'/create'}
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-md hover:bg-indigo-700 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              {t('cards.create')}
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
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
    </Layout>
  );
}
