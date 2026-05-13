'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import StudyCard from '@/components/StudyCard';
import RatingButtons from '@/components/RatingButtons';
import Progress from '@/components/Progress';
import { useStudy } from '@/hooks/useStudy';
import { useCards } from '@/hooks/useCards';
import { CardStatus } from '@/types';

export default function StudyPage() {
  const router = useRouter();
  const { getCurrentCard, startSession, handleRate, endSession, getProgress, isStudying, isLoaded, isSessionComplete } = useStudy();
  const { cards, isLoaded: cardsLoaded } = useCards();
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = getCurrentCard();
  const progress = getProgress();
  useEffect(() => {
    if (cardsLoaded && cards.length > 0) {
      startSession();
    }
  }, [cardsLoaded, cards.length, startSession]);

  const prevCardIdRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (prevCardIdRef.current !== currentCard?.id) {
      setIsFlipped(false);
      prevCardIdRef.current = currentCard?.id;
    }
  }, [currentCard?.id]);

  const handleFlip = () => {
    setIsFlipped(true);
  };

  const onRate = (status: CardStatus) => {
    if (currentCard) {
      handleRate(currentCard.id, status);
      setIsFlipped(false);
    }
  };

  const handleExit = () => {
    endSession();
    router.push('/profile');
  };

  if (!isLoaded || !cardsLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">加载中...</p>
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-6">暂无待学习卡片，创建一个开始吧</p>
          <Link
            href="/create"
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700"
          >
            创建卡片
          </Link>
        </div>
      </div>
    );
  }

  if (!isStudying || !currentCard) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            {isSessionComplete() ? '今日学习完成！' : '当前没有可继续的学习卡片'}
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/profile"
              className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
            >
              查看卡片
            </Link>
            <Link
              href="/create"
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              创建更多
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="w-full p-4 sm:p-5 flex justify-between items-center max-w-2xl mx-auto gap-3">
        <button
          onClick={handleExit}
          className="min-h-11 px-2 text-sm sm:text-base text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
        >
          退出学习
        </button>
        <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">学习模式</h1>
        <div className="w-10 sm:w-16" />
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 sm:py-8">
        <Progress
          current={progress.current}
          total={progress.total}
          round={progress.round}
          windowSize={progress.windowSize}
          easyCount={progress.easyCount}
        />

        <div className="my-6 sm:my-10 lg:my-12">
          <StudyCard
            card={currentCard}
            isFlipped={isFlipped}
            onFlip={handleFlip}
          />
        </div>

        {isFlipped && (
          <div className="mt-6 sm:mt-8">
            <p className="text-center text-gray-600 dark:text-gray-400 mb-4">
              根据你的记忆情况选择评级
            </p>
            <RatingButtons onRate={onRate} disabled={!isFlipped} />
          </div>
        )}

        {!isFlipped && (
          <button
            onClick={handleFlip}
            className="w-full max-w-lg mx-auto block min-h-12 px-6 py-3 sm:py-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors text-base sm:text-lg"
          >
            显示答案
          </button>
        )}
      </main>
    </div>
  );
}
