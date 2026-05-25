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
 * 删除卡片时调用，确保会话数据与卡片状态一致
 * @param cardId 要移除的卡片 ID
 * @returns 更新后的 SessionState 或 null（如果会话不存在或未激活）
 */
export function removeCardFromSession(cardId: string): SessionState | null {
  const session = getItem<SessionState>(StorageKeys.SESSION_STATE);
  // 会话不存在或未激活则跳过
  if (!session || !session.isActive) return null;

  // 检查该卡片是否在会话中
  const inSession = session.allSessionCardIds.includes(cardId);
  if (!inSession) return null;

  // 调整 currentCardIndex：如果被删卡片在活动窗口中且位于当前索引之前，则递减
  const removedIndex = session.activeWindowIds.indexOf(cardId);
  let newCurrentCardIndex = session.currentCardIndex;
  if (removedIndex !== -1 && removedIndex < newCurrentCardIndex) {
    newCurrentCardIndex--;
  }

  // 从所有数组字段中过滤掉该卡片 ID
  const newActiveWindowIds = session.activeWindowIds.filter(id => id !== cardId);
  const newPendingIds = session.pendingIds.filter(id => id !== cardId);
  const newAllSessionCardIds = session.allSessionCardIds.filter(id => id !== cardId);

  // 从 pendingIds 补充 activeWindowIds
  while (newActiveWindowIds.length < session.windowSize && newPendingIds.length > 0) {
    const nextId = newPendingIds.shift()!;
    newActiveWindowIds.push(nextId);
  }

  // 将 currentCardIndex 限制在有效范围内
  newCurrentCardIndex = Math.min(newCurrentCardIndex, Math.max(newActiveWindowIds.length - 1, 0));

  const updated: SessionState = {
    ...session,
    allSessionCardIds: newAllSessionCardIds,
    pendingIds: newPendingIds,
    activeWindowIds: newActiveWindowIds,
    easyCardIds: session.easyCardIds.filter(id => id !== cardId),
    currentCardIndex: newCurrentCardIndex,
    // 如果所有卡片都被删除，标记会话为非活跃
    isActive: newAllSessionCardIds.length > 0,
    // 从评分记录中删除该卡片的键
    roundRatings: Object.fromEntries(
      Object.entries(session.roundRatings).filter(([id]) => id !== cardId)
    ),
    cardWorstRatings: Object.fromEntries(
      Object.entries(session.cardWorstRatings).filter(([id]) => id !== cardId)
    ),
  };

  setItem(StorageKeys.SESSION_STATE, updated);
  return updated;
}

/**
 * 在当前学习会话中重置指定卡片的进度（编辑后重置为“未学习”时调用）
 * 保留卡片在会话中，但从 easyCardIds 移除并放回待学列表
 */
export function resetCardInSession(cardId: string): SessionState | null {
  const session = getItem<SessionState>(StorageKeys.SESSION_STATE);
  if (!session || !session.isActive) return null;

  const inSession = session.allSessionCardIds.includes(cardId);
  if (!inSession) return null;

  // 从 easyCardIds 移除
  const newEasyCardIds = session.easyCardIds.filter(id => id !== cardId);

  // 从 roundRatings 和 cardWorstRatings 中移除
  const newRoundRatings = Object.fromEntries(
    Object.entries(session.roundRatings).filter(([id]) => id !== cardId)
  );
  const newCardWorstRatings = Object.fromEntries(
    Object.entries(session.cardWorstRatings).filter(([id]) => id !== cardId)
  );

  // 如果卡片不在 activeWindowIds 且不在 pendingIds，放回 pendingIds
  const inActive = session.activeWindowIds.includes(cardId);
  const inPending = session.pendingIds.includes(cardId);
  const newPendingIds = [...session.pendingIds];
  if (!inActive && !inPending) {
    newPendingIds.push(cardId);
  }

  const updated: SessionState = {
    ...session,
    easyCardIds: newEasyCardIds,
    pendingIds: newPendingIds,
    roundRatings: newRoundRatings,
    cardWorstRatings: newCardWorstRatings,
  };

  setItem(StorageKeys.SESSION_STATE, updated);
  return updated;
}
