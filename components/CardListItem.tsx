'use client';

import { Card } from '@/types';
import { getStatusLabelKey } from '@/utils/ebbinghaus';
import { formatDate } from '@/utils/date';
import { Pencil, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface CardListItemProps {
  card: Card;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

export default function CardListItem({ card, onDelete, onEdit }: CardListItemProps) {
  const t = useTranslations();
  const tStatus = useTranslations('status');
  const handleDelete = () => onDelete(card.id);
  const handleEdit = () => onEdit(card.id);

  const statusColorMap: Record<string, string> = {
    easy: 'bg-green-100 text-green-600',
    good: 'bg-blue-100 text-blue-600',
    hard: 'bg-orange-100 text-orange-600',
    again: 'bg-red-100 text-red-600'
  };
  const statusColor = statusColorMap[card.status] ?? statusColorMap.again;

  // 下次复习时间：未学习则显示文本，已学习则格式化为 yyyy-mm-dd
  const reviewText = card.reviewCount === 0 || card.nextReviewAt === null
    ? '-'
    : formatDate(card.nextReviewAt);

  return (
    <div className="bg-white rounded-md p-3 border border-gray-100 shadow-sm">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <p className="text-gray-800 text-sm truncate flex-1">{card.front}</p>
          {/* 例外：状态标签使用 rounded-full 呈现药丸形状 */}
          <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${statusColor}`}>
            {card.reviewCount === 0 ? t('card.notStudied') : tStatus(getStatusLabelKey(card.status))}
          </span>
          <div className="flex items-center gap-1 flex-shrink-0 ml-1">
            <button
              onClick={handleEdit}
              className="w-7 h-7 flex items-center justify-center rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
              title={t('card.editTitle')}
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleDelete}
              className="w-7 h-7 flex items-center justify-center rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
              title={t('card.deleteTitle')}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>{t('card.created', { date: formatDate(card.createdAt) })}</span>
          <span>·</span>
          <span>{t('card.review', { date: reviewText })}</span>
        </div>
      </div>
    </div>
  );
}
