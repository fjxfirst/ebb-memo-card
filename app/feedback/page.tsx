'use client';

import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { init } from '@waline/client';
import '@waline/client/style';
import Layout from '@/components/Layout';

const WALINE_SERVER_URL =
  process.env.NEXT_PUBLIC_WALINE_SERVER_URL || 'https://ebb-comment.vercel.app';

export default function FeedbackPage() {
  const router = useRouter();
  const walineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!walineRef.current) return;

    const instance = init({
      el: walineRef.current,
      serverURL: WALINE_SERVER_URL,
    });

    return () => {
      instance?.destroy();
    };
  }, []);

  return (
    <Layout>
      <div className="space-y-4">
        {/* 顶部导航栏 */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="返回"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">意见反馈</h1>
        </div>

        {/* Waline 评论区容器 */}
        <div className="bg-white rounded-md p-4 border border-gray-100 shadow-sm">
          <div ref={walineRef} />
        </div>
      </div>
    </Layout>
  );
}
