'use client';

interface ProgressProps {
  current: number;
  total: number;
  masteredCount: number;
}

export default function Progress({ current, total, masteredCount }: ProgressProps) {
  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-600 dark:text-gray-400">
          第 {current} 张，共 {total} 张
        </span>
        <span className="text-green-600 dark:text-green-400 font-medium">
          已掌握：{masteredCount}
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