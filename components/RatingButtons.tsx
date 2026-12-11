'use client';

import { CardStatus } from '@/types';
import { useTranslations } from 'next-intl';

interface RatingButtonsProps {
  onRate: (status: CardStatus) => void;
  disabled?: boolean;
}

export default function RatingButtons({ onRate, disabled = false }: RatingButtonsProps) {
  const t = useTranslations();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 w-full max-w-lg mx-auto">
      <button
        onClick={() => onRate('forgot')}
        disabled={disabled}
        className="min-h-24 sm:min-h-0 sm:h-full px-3 sm:px-4 py-3 sm:py-4 bg-red-500 text-white font-medium rounded-md hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
      >
        <span className="block text-xl sm:text-2xl mb-1">😵</span>
        <span>{t('rating.forgot')}</span>
        <span className="block text-xs mt-1 opacity-75">{t('rating.forgotHint')}</span>
      </button>
      <button
        onClick={() => onRate('hard')}
        disabled={disabled}
        className="min-h-24 sm:min-h-0 sm:h-full px-3 sm:px-4 py-3 sm:py-4 bg-yellow-500 text-white font-medium rounded-md hover:bg-yellow-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
      >
        <span className="block text-xl sm:text-2xl mb-1">🤔</span>
        <span>{t('rating.hard')}</span>
        <span className="block text-xs mt-1 opacity-75">{t('rating.hardHint')}</span>
      </button>
      <button
        onClick={() => onRate('good')}
        disabled={disabled}
        className="min-h-24 sm:min-h-0 sm:h-full px-3 sm:px-4 py-3 sm:py-4 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
      >
        <span className="block text-xl sm:text-2xl mb-1">🙂</span>
        <span>{t('rating.good')}</span>
        <span className="block text-xs mt-1 opacity-75">{t('rating.goodHint')}</span>
      </button>
      <button
        onClick={() => onRate('easy')}
        disabled={disabled}
        className="min-h-24 sm:min-h-0 sm:h-full px-3 sm:px-4 py-3 sm:py-4 bg-green-500 text-white font-medium rounded-md hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
      >
        <span className="block text-xl sm:text-2xl mb-1">😎</span>
        <span>{t('rating.easy')}</span>
        <span className="block text-xs mt-1 opacity-75">{t('rating.easyHint')}</span>
      </button>
    </div>
  );
}
