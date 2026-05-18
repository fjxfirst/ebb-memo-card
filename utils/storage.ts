import { SessionState } from '@/types';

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

/**
 * 从当前学习会话中移除指定卡片的所有记录
 * 编辑卡片时调用，确保会话数据与卡片状态一致
 * @param cardId 要移除的卡片 ID
 */
export function removeCardFromSession(cardId: string): void {
  const session = getItem<SessionState>(StorageKeys.SESSION_STATE);
  // 会话不存在或未激活则跳过
  if (!session) return;

  // 检查该卡片是否在会话中
  const inSession = session.allSessionCardIds.includes(cardId);
  if (!inSession) return;

  // 从所有数组字段中过滤掉该卡片 ID
  const updated: SessionState = {
    ...session,
    allSessionCardIds: session.allSessionCardIds.filter(id => id !== cardId),
    pendingIds: session.pendingIds.filter(id => id !== cardId),
    activeWindowIds: session.activeWindowIds.filter(id => id !== cardId),
    easyCardIds: session.easyCardIds.filter(id => id !== cardId),
    // 从评分记录中删除该卡片的键
    roundRatings: Object.fromEntries(
      Object.entries(session.roundRatings).filter(([id]) => id !== cardId)
    ),
    cardWorstRatings: Object.fromEntries(
      Object.entries(session.cardWorstRatings).filter(([id]) => id !== cardId)
    ),
  };

  setItem(StorageKeys.SESSION_STATE, updated);
}
