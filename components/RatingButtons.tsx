'use client';

import { CardStatus } from '@/types';

interface RatingButtonsProps {
  onRate: (status: CardStatus) => void;
  disabled?: boolean;
}

export default function RatingButtons({ onRate, disabled = false }: RatingButtonsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg mx-auto">
      <button
        onClick={() => onRate('陌生')}
        disabled={disabled}
        className="flex-1 px-6 py-4 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-lg"
      >
        <span className="block text-2xl mb-1">😵</span>
        <span>陌生</span>
        <span className="block text-xs mt-1 opacity-75">1天内复习</span>
      </button>
      <button
        onClick={() => onRate('模糊')}
        disabled={disabled}
        className="flex-1 px-6 py-4 bg-yellow-500 text-white font-medium rounded-xl hover:bg-yellow-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-lg"
      >
        <span className="block text-2xl mb-1">🤔</span>
        <span>模糊</span>
        <span className="block text-xs mt-1 opacity-75">3天内复习</span>
      </button>
      <button
        onClick={() => onRate('掌握')}
        disabled={disabled}
        className="flex-1 px-6 py-4 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-lg"
      >
        <span className="block text-2xl mb-1">😎</span>
        <span>掌握</span>
        <span className="block text-xs mt-1 opacity-75">7天内复习</span>
      </button>
    </div>
  );
}