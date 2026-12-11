'use client';

import { LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface LoadingProps {
  text?: string;
}

/**
 * 通用加载状态组件
 * 显示旋转的 loading 图标和提示文字
 */
export default function Loading({ text }: LoadingProps) {
  const t = useTranslations();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
      <LoaderCircle className="w-8 h-8 text-indigo-400 animate-spin" />
      <p className="text-gray-500">{text ?? t('common.loading')}</p>
    </div>
  );
}

