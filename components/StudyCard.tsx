'use client';

import { Card } from '@/types';
import { useTranslations } from 'next-intl';

interface StudyCardProps {
  card: Card;
  isFlipped: boolean;
  onFlip: () => void;
}

export default function StudyCard({ card, isFlipped, onFlip }: StudyCardProps) {
  const t = useTranslations();

  return (
    <div className="w-full max-w-lg mx-auto px-1 sm:px-0">
      <div
        className="relative min-h-60 sm:min-h-70 lg:min-h-80 cursor-pointer rounded-md transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
        onClick={onFlip}
      >
        <div
          className="absolute inset-0 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 p-5 sm:p-8 flex flex-col items-center justify-center"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">{t('studyCard.tapToAnswer')}</p>
          <p className="text-lg sm:text-xl text-gray-900 dark:text-white text-center font-medium break-words">
            {card.front}
          </p>
        </div>

        <div
          className="absolute inset-0 bg-blue-50 dark:bg-blue-900 rounded-md shadow-lg border border-blue-200 dark:border-blue-700 p-5 sm:p-8 flex flex-col items-center justify-center"
          style={{
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <p className="text-blue-600 dark:text-blue-300 text-xs sm:text-sm mb-3 sm:mb-4">{t('studyCard.answer')}</p>
          <p className="text-base sm:text-lg text-gray-900 dark:text-white text-center break-words">
            {card.back}
          </p>
        </div>
      </div>

      <p className="text-center text-gray-400 text-xs sm:text-sm mt-3 sm:mt-4">
        {isFlipped ? t('studyCard.rateHint') : t('studyCard.tapHint')}
      </p>
    </div>
  );
}
