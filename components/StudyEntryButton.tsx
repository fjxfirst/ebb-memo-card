'use client';

import { ReactNode, useState } from 'react';
import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal';
import { useCards } from '@/hooks/useCards';
import { useTranslations } from 'next-intl';

type StudyEntryButtonProps = {
  className: string;
  children: ReactNode;
};

export default function StudyEntryButton({ className, children }: StudyEntryButtonProps) {
  const router = useRouter();
  const { cards, isLoaded } = useCards();
  const t = useTranslations();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStudyEntry = () => {
    if (!isLoaded) return;

    // 统一学习入口校验：无卡片时不跳转，改为弹框引导。
    if (cards.length === 0) {
      setIsModalOpen(true);
      return;
    }

    router.replace('/study');
  };

  const handleGoCreate = () => {
    // 先收起弹框再跳转，避免路由切换时视觉闪烁。
    setIsModalOpen(false);
    router.replace('/create');
  };

  return (
    <>
      <button
        type="button"
        onClick={handleStudyEntry}
        disabled={!isLoaded}
        className={className}
      >
        {children}
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t('entry.title')}
        footer={(
          <>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="w-full sm:w-auto px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={handleGoCreate}
              className="w-full sm:w-auto px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              {t('entry.goCreate')}
            </button>
          </>
        )}
      >
        {t('entry.message')}
      </Modal>
    </>
  );
}


