'use client';

interface ProgressProps {
  current: number;
  total: number;
  round: number;
  windowSize: number;
  easyCount: number;
}

export default function Progress({ current, total, round, windowSize, easyCount }: ProgressProps) {
  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-600 dark:text-gray-400">
          第 {current} 张，共 {total} 张（第 {round} 轮）
        </span>
        <span className="text-green-600 dark:text-green-400 font-medium">
          窗口 {windowSize} · 已轻松 {easyCount}
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${total > 0 ? (current / total) * 100 : 0}%` }}
        />
      </div>
    </div>
  );
}
