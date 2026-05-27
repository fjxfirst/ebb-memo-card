'use client';

import { useState, useCallback, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Save, ArrowLeft } from 'lucide-react';
import Layout from '@/components/Layout';
import Toast, { ToastMessage } from '@/components/Toast';
import { useCards } from '@/hooks/useCards';

export default function EditPage() {
  return (
    <Suspense fallback={<Layout><div className="flex items-center justify-center min-h-[60vh]"><p className="text-gray-500">加载中...</p></div></Layout>}>
      <EditPageContent />
    </Suspense>
  );
}

function EditPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const cardId = searchParams.get('id');
  const fromSource = searchParams.get('from');
  const { getCard, editCard, isLoaded } = useCards();

  // 表单状态：正面和背面内容
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  // 标记表单是否已用卡片数据初始化
  const [initialized, setInitialized] = useState(false);
  const [message, setMessage] = useState<ToastMessage | null>(null);

  const clearMessage = useCallback(() => setMessage(null), []);

  // 目标卡片查找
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
      showMsg('error', '请填写正面和背面内容');
      return;
    }

    if (!cardId) {
      showMsg('error', '卡片不存在');
      return;
    }

    // 调用 editCard 保存更新
    const success = editCard(cardId, front, back);
    if (!success) {
      showMsg('error', '保存失败：卡片可能已被删除');
      return;
    }

    // 保存成功，根据来源决定返回目标
    if (fromSource === 'study') {
      router.replace('/study');
    } else if (fromSource === 'profile') {
      router.replace('/profile');
    } else if (fromSource === 'cards') {
      router.replace('/cards');
    } else {
      router.replace('/');
    }
  }

  // 加载中状态
  if (!isLoaded) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-gray-500">加载中...</p>
        </div>
      </Layout>
    );
  }

  // 卡片未找到：无 id 参数或 id 无效
  if (!cardId || !card) {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto text-center py-20">
          <p className="text-gray-500 mb-4">卡片不存在或已被删除</p>
          <button
            onClick={() => router.replace('/profile')}
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800"
          >
            <ArrowLeft className="w-4 h-4" />
            返回我的卡片
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-4">
        <div>
          <h1 className="text-gray-900 text-xl font-medium">编辑记忆卡片</h1>
          <p className="text-gray-500 text-sm mt-1">修改卡片内容后点击保存</p>
        </div>

        {/* Toast notification */}
        <Toast message={message} onClose={clearMessage} />

        {/* Form — 复用创建页面的表单布局 */}
        <div className="space-y-3">
          <div className="bg-white rounded-md p-4 border border-gray-100 shadow-sm text-[0px]">
            <label className="block text-gray-700 mb-1 text-sm font-medium">
              正面（问题 / 提示）
            </label>
            <textarea
              className="w-full min-h-[130px] p-3 bg-gray-50 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none text-base text-gray-800 placeholder:text-gray-400"
              placeholder="例如：什么是艾宾浩斯遗忘曲线？"
              value={front}
              onChange={(e) => setFront(e.target.value)}
            />
          </div>

          <div className="bg-white rounded-md p-4 border border-gray-100 shadow-sm text-[0px]">
            <label className="block text-gray-700 mb-1 text-sm font-medium">
              背面（答案 / 详解）
            </label>
            <textarea
              className="w-full min-h-[130px] p-3 bg-gray-50 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none text-base text-gray-800 placeholder:text-gray-400"
              placeholder="例如：描述记忆随时间流逝而减退的规律，由德国心理学家赫尔曼·艾宾浩斯提出。"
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
            保存
          </button>
        </div>

        {/* Tip */}
        <p className="text-center text-gray-400 text-sm">
          修改内容后卡片将重置为「未学习」状态
        </p>
      </div>
    </Layout>
  );
}
