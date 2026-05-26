'use client';

import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Layout from '@/components/Layout';
import '@/app/waline.css';

export default function FeedbackPage() {
  const router = useRouter();
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // 动态加载 Waline 脚本并初始化
    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = `
      import { init } from 'https://unpkg.com/@waline/client@v3/dist/waline.js';
      init({
        el: '#waline',
        serverURL: 'https://ebb-comment.vercel.app',
      });
    `;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <Layout>
      <div className="space-y-4">
        {/* 顶部导航栏 */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="返回"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">意见反馈</h1>
        </div>

        {/* Waline 评论区容器 */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div id="waline" />
        </div>
      </div>
    </Layout>
  );
}




