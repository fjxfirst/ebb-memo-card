'use client';

import { Pencil, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';


interface StudyCardActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}

export default function StudyCardActions({ onEdit, onDelete }: StudyCardActionsProps) {
  const t = useTranslations();

  return (
    <div className="flex items-center justify-end gap-2">
      <button
        onClick={onEdit}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
        title={t('card.editTitle')}
      >
        <Pencil className="w-4 h-4" />
        <span>{t('common.edit')}</span>
      </button>
      <button
        onClick={onDelete}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors"
        title={t('card.deleteTitle')}
      >
        <Trash2 className="w-4 h-4" />
        <span>{t('common.delete')}</span>
      </button>
    </div>
  );
}
