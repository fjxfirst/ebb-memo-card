'use client';

import { Card } from '@/types';

interface CardListItemProps {
  card: Card;
  onDelete: (id: string) => void;
}

export default function CardListItem({ card, onDelete }: CardListItemProps) {
  const handleDelete = () => {
    if (window.confirm('确定删除此卡片吗？')) {
      onDelete(card.id);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 flex justify-between items-start gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-gray-900 dark:text-white font-medium truncate">{card.front}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 truncate">{card.back}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className={`text-xs px-2 py-1 rounded-full ${
            card.status === '掌握'
              ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
              : card.status === '模糊'
              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
              : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
          }`}>
            {card.status}
          </span>
          <span className="text-xs text-gray-400">
            {new Date(card.createdAt).toLocaleDateString('zh-CN')}
          </span>
        </div>
      </div>
      <button
        onClick={handleDelete}
        className="text-gray-400 hover:text-red-500 transition-colors p-2"
        title="删除卡片"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}