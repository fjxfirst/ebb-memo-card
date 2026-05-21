'use client';

import { Card } from '@/types';
import { getStatusLabel } from '@/utils/ebbinghaus';
import { formatDate } from '@/utils/date';
import { Pencil, Trash2 } from 'lucide-react';

interface CardListItemProps {
  card: Card;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

export default function CardListItem({ card, onDelete, onEdit }: CardListItemProps) {
  const handleDelete = () => onDelete(card.id);
  const handleEdit = () => onEdit(card.id);

  const statusColorMap: Record<string, string> = {
    easy: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300',
    good: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300',
    hard: 'bg-orange-100 text-orange-600 dark:bg-yellow-900 dark:text-yellow-300',
    again: 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300'
  };
  const statusColor = statusColorMap[card.status] ?? statusColorMap.again;

  // 下次复习时间：未学习则显示文本，已学习则格式化为 yyyy-mm-dd
  const reviewText = card.reviewCount === 0 || card.nextReviewAt === null
    ? '-'
    : formatDate(card.nextReviewAt);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-gray-800 dark:text-white truncate">{card.front}</p>
          <p className="text-sm text-gray-400 dark:text-gray-400 mt-1 truncate">{card.back}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor}`}>
              {card.reviewCount === 0 ? '未学习' : getStatusLabel(card.status)}
            </span>
          </div>
        </div>
        {/* 操作按钮组：编辑和删除 */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={handleEdit}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900 transition-colors"
            title="编辑卡片"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
            title="删除卡片"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
        <span className="text-xs text-gray-400">创建：{formatDate(card.createdAt)}</span>
        <span className="text-xs text-gray-400">复习：{reviewText}</span>
      </div>
    </div>
  );
}
