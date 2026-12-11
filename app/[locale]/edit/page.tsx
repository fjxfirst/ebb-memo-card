'use client';

import { useState, useCallback, useEffect } from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import Layout from '@/components/Layout';
import Loading from '@/components/Loading';
import Toast, { ToastMessage } from '@/components/Toast';
import { useCards } from '@/hooks/useCards';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';

export default function EditPage() {
  const router = useRouter();
  const t = useTranslations();
  const { getCard, editCard, isLoaded } = useCards();

  // 查询参数在挂载后读取，避免依赖 Suspense 边界导致预渲染被跳过
  const [query, setQuery] = useState<{ id: string | null; from: string | null } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery({ id: params.get('id'), from: params.get('from') });
  }, []);

  // 表单状态：正面和背面内容
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  // 标记表单是否已用卡片数据初始化
  const [initialized, setInitialized] = useState(false);
  const [message, setMessage] = useState<ToastMessage | null>(null);

  const clearMessage = useCallback(() => setMessage(null), []);

  // 目标卡片查找
  const cardId = query?.id ?? null;
  const card = isLoaded && cardId ? getCard(cardId) : undefined;

  // 数据加载后预填表单（仅初始化一次，避免覆盖用户编辑）
  useEffect(() => {
    if (card && !initialized) {
      setFront(card.front);
      setBack(card.back);
      setInitialized(true);
    }
  }, [card, initialized]);

  function showMsg(type: 'success' | 'error', text: string) {
    setMessage({ type, text });
  }

  function handleSave() {
    // 输入验证：正面和背面不能为空
    if (!front.trim() || !back.trim()) {
      showMsg('error', t('edit.errorEmpty'));
      return;
    }

    if (!cardId) {
      showMsg('error', t('edit.errorNotFound'));
      return;
    }

    // 调用 editCard 保存更新
    const success = editCard(cardId, front, back);
    if (!success) {
      showMsg('error', t('edit.errorSaveFailed'));
      return;
    }

    // 保存成功，根据来源决定返回目标
    if (query?.from === 'study') {
      router.replace('/study');
    } else if (query?.from === 'profile') {
      router.replace('/profile');
    } else if (query?.from === 'cards') {
      router.replace('/cards');
    } else {
      router.replace('/');
    }
  }

  // 加载中状态：数据或查询参数尚未就绪
  if (!isLoaded || !query) {
    return (
      <Layout>
        <Loading />
      </Layout>
    );
  }

  // 卡片未找到：无 id 参数或 id 无效
  if (!cardId || !card) {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto text-center py-20">
          <p className="text-gray-500 mb-4">{t('edit.notFoundTitle')}</p>
          <button
            onClick={() => router.replace('/profile')}
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('edit.backToCards')}
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-4">
        <div>
          <h1 className="text-gray-900 text-xl font-medium">{t('edit.title')}</h1>
          <p className="text-gray-500 text-sm mt-1">{t('edit.subtitle')}</p>
        </div>

        {/* Toast notification */}
        <Toast message={message} onClose={clearMessage} />

        {/* Form — 复用创建页面的表单布局 */}
        <div className="space-y-3">
          <div className="bg-white rounded-md p-4 border border-gray-100 shadow-sm text-[0px]">
            <label className="block text-gray-700 mb-1 text-sm font-medium">
              {t('edit.frontLabel')}
            </label>
            <textarea
              className="w-full min-h-[130px] p-3 bg-gray-50 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none text-base text-gray-800 placeholder:text-gray-400"
              placeholder={t('edit.frontPlaceholder')}
              value={front}
              onChange={(e) => setFront(e.target.value)}
            />
          </div>

          <div className="bg-white rounded-md p-4 border border-gray-100 shadow-sm text-[0px]">
            <label className="block text-gray-700 mb-1 text-sm font-medium">
              {t('edit.backLabel')}
            </label>
            <textarea
              className="w-full min-h-[130px] p-3 bg-gray-50 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none text-base text-gray-800 placeholder:text-gray-400"
              placeholder={t('edit.backPlaceholder')}
              value={back}
              onChange={(e) => setBack(e.target.value)}
            />
          </div>
        </div>

        {/* Actions — 只保留一个"保存"按钮 */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Save className="w-5 h-5" />
            {t('edit.save')}
          </button>
        </div>

        {/* Tip */}
        <p className="text-center text-gray-400 text-sm">
          {t('edit.tip')}
        </p>
      </div>
    </Layout>
  );
}
