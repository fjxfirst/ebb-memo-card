const STORAGE_PREFIX = 'ebb-';

export const StorageKeys = {
  CARDS: `${STORAGE_PREFIX}cards`,
  CARD_GROUP: `${STORAGE_PREFIX}card-group`,
  USER: `${STORAGE_PREFIX}user`,
  STUDY_PROGRESS: `${STORAGE_PREFIX}study-progress`,
  // 会话快照：用于刷新后恢复窗口/轮次进度。
  SESSION_STATE: `${STORAGE_PREFIX}session-state`,
} as const;

export function getItem<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  const item = localStorage.getItem(key);
  if (!item) return null;
  try {
    return JSON.parse(item) as T;
  } catch {
    return null;
  }
}

export function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeItem(key: string): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(key);
}

export function clearAll(): void {
  if (typeof window === 'undefined') return;
  Object.values(StorageKeys).forEach(key => {
    localStorage.removeItem(key);
  });
}

export function resetSessionState(): void {
  removeItem(StorageKeys.SESSION_STATE);
}
