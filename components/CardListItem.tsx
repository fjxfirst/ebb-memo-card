'use client';

import { Card } from '@/types';
import { getStatusLabel } from '@/utils/ebbinghaus';
import { formatDate } from '@/utils/date';
import { Pencil } from 'lucide-react';

interface CardListItemProps {
  card: Card;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

export default function CardListItem({ card, onDelete, onEdit }: CardListItemProps) {
  const handleDelete = () => onDelete(card.id);
  const handleEdit = () => onEdit(card.id);

  const statusColor = card.status === 'easy'
    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
    : card.status === 'good'
      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
      : card.status === 'hard'
        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
        : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';

  // 下次复习时间：未学习则显示文本，已学习则格式化为 yyyy-mm-dd
  const reviewText = card.reviewCount === 0 || card.nextReviewAt === null
    ? '未学习'
    : formatDate(card.nextReviewAt);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700 p-4 flex justify-between items-start gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-gray-900 dark:text-white font-medium truncate">{card.front}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 truncate">{card.back}</p>
        <div className="mt-2 space-y-1">
          <span className={`inline-flex text-xs px-2 py-1 rounded-full shrink-0 whitespace-nowrap ${statusColor}`}>
            {card.reviewCount === 0 ? '未学习' : getStatusLabel(card.status)}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-xs text-gray-400">
            <span>创建于：{formatDate(card.createdAt)}</span>
            <span>下次复习：{reviewText}</span>
          </div>
        </div>
      </div>
      {/* 操作按钮组：编辑和删除 */}
      <div className="flex flex-col gap-1">
        <button
          onClick={handleEdit}
          className="text-gray-400 hover:text-indigo-500 transition-colors p-2"
          title="编辑卡片"
        >
          <Pencil className="h-5 w-5" />
        </button>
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
    </div>
  );
}
