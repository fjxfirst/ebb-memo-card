'use client';

import { ReactNode, useEffect } from 'react';

type ModalProps = {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
};

export default function Modal({ isOpen, title, children, footer, onClose }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    // 支持键盘 Esc 关闭，兼顾 PC 端使用习惯。
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      // 移动端底部弹出，sm 及以上改为居中弹窗。
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        // 阻止点击弹窗内容时冒泡到遮罩层，避免误关闭。
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-700"
        onClick={event => event.stopPropagation()}
      >
        <div className="px-5 pt-5 pb-3 sm:p-6">
          <h2 id="modal-title" className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h2>
          <div className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-300">{children}</div>
        </div>

        <div className="px-5 pb-5 sm:px-6 sm:pb-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          {footer}
        </div>
      </div>
    </div>
  );
}


