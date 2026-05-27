/**
 * 日期格式化工具函数
 * 将毫秒时间戳转换为 yyyy-mm-dd 格式字符串
 */

// 补零：将个位数字前补 0，确保两位数显示
const pad = (n: number): string => String(n).padStart(2, '0');

/**
 * 将毫秒时间戳格式化为 yyyy-mm-dd 字符串
 * @param timestamp 毫秒时间戳
 * @returns 格式化后的日期字符串，如 '2026-05-18'
 */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return `${year}-${month}-${day}`;
}
