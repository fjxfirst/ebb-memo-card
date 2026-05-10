'use client';

import { useState } from 'react';
import { Card } from '@/types';

interface StudyCardProps {
  card: Card;
  isFlipped: boolean;
  onFlip: () => void;
}

export default function StudyCard({ card, isFlipped, onFlip }: StudyCardProps) {
  return (
    <div className="w-full max-w-lg mx-auto">
      <div
        className={`relative min-h-[300px] cursor-pointer transition-transform duration-500 transform-style-preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        onClick={onFlip}
      >
        <div
          className={`absolute inset-0 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 flex flex-col items-center justify-center backface-hidden ${
            isFlipped ? 'hidden' : ''
          }`}
        >
          <p className="text-gray-400 text-sm mb-4">点击查看答案</p>
          <p className="text-xl text-gray-900 dark:text-white text-center font-medium">
            {card.front}
          </p>
        </div>

        <div
          className={`absolute inset-0 bg-blue-50 dark:bg-blue-900 rounded-2xl shadow-lg border border-blue-200 dark:border-blue-700 p-8 flex flex-col items-center justify-center ${
            isFlipped ? '' : 'hidden'
          }`}
        >
          <p className="text-blue-600 dark:text-blue-300 text-sm mb-4">答案</p>
          <p className="text-lg text-gray-900 dark:text-white text-center">
            {card.back}
          </p>
        </div>
      </div>

      <p className="text-center text-gray-400 text-sm mt-4">
        {isFlipped ? '根据记忆情况选择评级' : '点击卡片显示答案'}
      </p>
    </div>
  );
}