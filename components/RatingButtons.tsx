'use client';

import { CardStatus } from '@/types';

interface RatingButtonsProps {
  onRate: (status: CardStatus) => void;
  disabled?: boolean;
}

export default function RatingButtons({ onRate, disabled = false }: RatingButtonsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 w-full max-w-lg mx-auto">
      <button
        onClick={() => onRate('forgot')}
        disabled={disabled}
        className="min-h-24 sm:min-h-0 sm:h-full px-3 sm:px-4 py-3 sm:py-4 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
      >
        <span className="block text-xl sm:text-2xl mb-1">😵</span>
        <span>忘记</span>
        <span className="block text-xs mt-1 opacity-75">1天内复习</span>
      </button>
      <button
        onClick={() => onRate('hard')}
        disabled={disabled}
        className="min-h-24 sm:min-h-0 sm:h-full px-3 sm:px-4 py-3 sm:py-4 bg-yellow-500 text-white font-medium rounded-xl hover:bg-yellow-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
      >
        <span className="block text-xl sm:text-2xl mb-1">🤔</span>
        <span>困难</span>
        <span className="block text-xs mt-1 opacity-75">3天内复习</span>
      </button>
      <button
        onClick={() => onRate('good')}
        disabled={disabled}
        className="min-h-24 sm:min-h-0 sm:h-full px-3 sm:px-4 py-3 sm:py-4 bg-blue-500 text-white font-medium rounded-xl hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
      >
        <span className="block text-xl sm:text-2xl mb-1">🙂</span>
        <span>良好</span>
        <span className="block text-xs mt-1 opacity-75">7天内复习</span>
      </button>
      <button
        onClick={() => onRate('easy')}
        disabled={disabled}
        className="min-h-24 sm:min-h-0 sm:h-full px-3 sm:px-4 py-3 sm:py-4 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
      >
        <span className="block text-xl sm:text-2xl mb-1">😎</span>
        <span>简单</span>
        <span className="block text-xs mt-1 opacity-75">14天后复习</span>
      </button>
    </div>
  );
}
