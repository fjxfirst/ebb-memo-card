'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

interface ProgressProps {
  total: number;
  easyCount: number;
}

export default function Progress({ total, easyCount }: ProgressProps) {
  const t = useTranslations();
  const [barWidth, setBarWidth] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);

  const mastered = Math.min(Math.max(easyCount, 0), total);
  const pending = Math.max(total - mastered, 0);
  const masteredRatio = total > 0 ? mastered / total : 0;

  const masteredLabel = useMemo(() => t('progress.mastered', { count: mastered }), [t, mastered]);
  const pendingLabel = useMemo(() => t('progress.pending', { count: pending }), [t, pending]);

  useEffect(() => {
    if (!barRef.current) return;

    const updateWidth = () => setBarWidth(barRef.current?.clientWidth ?? 0);
    updateWidth();

    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(barRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // 通过段宽近似判断文案是否能完整展示，避免挤压导致视觉噪音。
  const canShowMasteredLabel = mastered > 0 && barWidth * masteredRatio >= masteredLabel.length * 14;
  const canShowPendingLabel = pending > 0 && barWidth * (1 - masteredRatio) >= pendingLabel.length * 14;

  return (
    <div className="w-full max-w-lg mx-auto">
      <div
        ref={barRef}
        className="w-full bg-blue-100 dark:bg-blue-950 rounded-full h-8 flex overflow-hidden"
        aria-label={t('progress.ariaLabel', { mastered, pending })}
      >
        <div
          className="bg-blue-600 text-white text-xs sm:text-sm font-medium flex items-center justify-center transition-[width] duration-300"
          style={{ width: `${masteredRatio * 100}%` }}
        >
          {canShowMasteredLabel ? masteredLabel : null}
        </div>
        <div
          className="text-blue-700 dark:text-blue-200 text-xs sm:text-sm font-medium flex items-center justify-center"
          style={{ width: `${(1 - masteredRatio) * 100}%` }}
        >
          {canShowPendingLabel ? pendingLabel : null}
        </div>
      </div>
    </div>
  );
}
