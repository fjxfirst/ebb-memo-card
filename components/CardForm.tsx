'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

interface CardFormProps {
  onSubmit: (front: string, back: string, action: 'save' | 'continue' | 'study') => boolean | Promise<boolean>;
  onCancel?: () => void;
  isLoading?: boolean;
  disabledActions?: Partial<Record<'save' | 'continue' | 'study', boolean>>;
}

export default function CardForm({ onSubmit, onCancel, isLoading = false, disabledActions }: CardFormProps) {
  const t = useTranslations();
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [action, setAction] = useState<'save' | 'continue' | 'study'>('save');
  const [errors, setErrors] = useState<{ front?: string; back?: string }>({});

  const validate = (): boolean => {
    const newErrors: { front?: string; back?: string } = {};

    if (!front.trim()) {
      newErrors.front = t('form.frontRequired');
    } else if (front.length > 1000) {
      newErrors.front = t('form.frontTooLong');
    }

    if (!back.trim()) {
      newErrors.back = t('form.backRequired');
    } else if (back.length > 2000) {
      newErrors.back = t('form.backTooLong');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const succeed = await onSubmit(front.trim(), back.trim(), action);
      if (succeed && action === 'continue') {
        setFront('');
        setBack('');
        setErrors({});
      }
    }
  };

  const isEmpty = !front.trim() || !back.trim();
  const isDisabled = isLoading || isEmpty;
  const isActionDisabled = (target: 'save' | 'continue' | 'study') => isDisabled || Boolean(disabledActions?.[target]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="front" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
          {t('form.frontLabel')}
        </label>
        <textarea
          id="front"
          value={front}
          onChange={(e) => setFront(e.target.value)}
          placeholder={t('form.frontPlaceholder')}
          className="w-full px-4 py-3 border border-gray-300 rounded-md outline-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white resize-none"
          rows={4}
          maxLength={1000}
        />
        {errors.front && <p className="mt-1 text-sm text-red-500">{errors.front}</p>}
        <p className="mt-1 text-sm text-gray-400">{front.length}/1000</p>
      </div>

      <div>
        <label htmlFor="back" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
          {t('form.backLabel')}
        </label>
        <textarea
          id="back"
          value={back}
          onChange={(e) => setBack(e.target.value)}
          placeholder={t('form.backPlaceholder')}
          className="w-full px-4 py-3 border border-gray-300 rounded-md outline-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white resize-none"
          rows={6}
          maxLength={2000}
        />
        {errors.back && <p className="mt-1 text-sm text-red-500">{errors.back}</p>}
        <p className="mt-1 text-sm text-gray-400">{back.length}/2000</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          type="submit"
          onClick={() => setAction('save')}
          disabled={isActionDisabled('save')}
          className="flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading && action === 'save' ? t('common.saving') : t('form.saveAndBack')}
        </button>
        <button
          type="submit"
          onClick={() => setAction('continue')}
          disabled={isActionDisabled('continue')}
          className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-100 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:disabled:bg-gray-700 dark:disabled:text-gray-500 transition-colors"
        >
          {isLoading && action === 'continue' ? t('common.saving') : t('form.saveAndContinue')}
        </button>
        <button
          type="submit"
          onClick={() => setAction('study')}
          disabled={isActionDisabled('study')}
          className="flex-1 px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading && action === 'study' ? t('common.saving') : t('form.saveAndStudy')}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-100 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 transition-colors"
          >
            {t('common.cancel')}
          </button>
        )}
      </div>
      {isEmpty && <p className="text-sm text-amber-600 dark:text-amber-400">{t('form.hint')}</p>}
    </form>
  );
}
