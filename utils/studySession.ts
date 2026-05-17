import { CardStatus, SessionState } from '@/types';
import { STATUS_PRIORITY } from './ebbinghaus';

export const WINDOW_SIZE = 5;

export const EMPTY_SESSION_STATE: SessionState = {
  version: 2,
  isActive: false,
  windowSize: WINDOW_SIZE,
  round: 1,
  allSessionCardIds: [],
  pendingIds: [],
  activeWindowIds: [],
  currentCardIndex: 0,
  roundRatings: {},
  cardWorstRatings: {},
  easyCardIds: [],
  completedStats: undefined,
};

export function createSessionState(sessionCardIds: string[]): SessionState {
  const windowSize = Math.min(WINDOW_SIZE, sessionCardIds.length);
  return {
    ...EMPTY_SESSION_STATE,
    isActive: sessionCardIds.length > 0,
    windowSize,
    allSessionCardIds: sessionCardIds,
    activeWindowIds: sessionCardIds.slice(0, windowSize),
    pendingIds: sessionCardIds.slice(windowSize),
  };
}

export function mergeWorstRating(previous: CardStatus | undefined, next: CardStatus): CardStatus {
  if (!previous) return next;
  return STATUS_PRIORITY[next] < STATUS_PRIORITY[previous] ? next : previous;
}

export function getNextRoundState(state: SessionState): SessionState {
  // 轮次重排：先移除本轮打过“简单”的卡，再按忘记>困难>良好排序，最后补卡。
  const continuingIds = state.activeWindowIds.filter(cardId => state.roundRatings[cardId] !== 'easy');

  const sortedContinuing = [...continuingIds].sort((a, b) => {
    const statusA = state.roundRatings[a] ?? 'good';
    const statusB = state.roundRatings[b] ?? 'good';
    return STATUS_PRIORITY[statusA] - STATUS_PRIORITY[statusB];
  });

  const nextActiveWindowIds = [...sortedContinuing];
  const nextPendingIds = [...state.pendingIds];

  while (nextActiveWindowIds.length < state.windowSize && nextPendingIds.length > 0) {
    const nextId = nextPendingIds.shift();
    if (nextId) nextActiveWindowIds.push(nextId);
  }

  return {
    ...state,
    round: state.round + 1,
    activeWindowIds: nextActiveWindowIds,
    pendingIds: nextPendingIds,
    currentCardIndex: 0,
    roundRatings: {},
  };
}

export function isRoundComplete(state: SessionState): boolean {
  return state.activeWindowIds.length > 0 && state.activeWindowIds.every(cardId => !!state.roundRatings[cardId]);
}

export function isSessionComplete(state: SessionState): boolean {
  if (!state.isActive || state.allSessionCardIds.length === 0) return false;
  return state.allSessionCardIds.every(cardId => state.easyCardIds.includes(cardId));
}

export function isLegacySessionState(value: unknown): value is { currentCardIndex: number; sessionCards: string[] } {
  if (!value || typeof value !== 'object') return false;
  const data = value as { currentCardIndex?: unknown; sessionCards?: unknown };
  return typeof data.currentCardIndex === 'number' && Array.isArray(data.sessionCards);
}

