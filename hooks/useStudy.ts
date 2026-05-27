'use client';

import { useCallback } from 'react';
import { Card, CardStatus, SessionState } from '@/types';
import { useCards } from './useCards';
import { useStorage } from './useStorage';
import { getSessionCandidateIds, STATUS_PRIORITY } from '@/utils/ebbinghaus';
import { StorageKeys } from '@/utils/storage';
import {
  EMPTY_SESSION_STATE,
  createSessionState,
  getNextRoundState,
  isRoundComplete,
  isSessionComplete as isSessionCompleteByRule,
  mergeWorstRating,
} from '@/utils/studySession';

export function useStudy() {
  const { cards, applySessionRatings, deleteCard, isLoaded: cardsLoaded } = useCards();
  const { value: sessionState, setValue: setSessionState, isLoaded: sessionLoaded } = useStorage<SessionState>(
    StorageKeys.SESSION_STATE,
    EMPTY_SESSION_STATE
  );

  const isStudying = sessionState.isActive;


  const startSession = useCallback((forceRestart = false) => {
    // 如果已有活跃会话且不强制重启，直接返回
    if (!forceRestart && sessionState.isActive && sessionState.activeWindowIds.length > 0) {
      return true;
    }

    const sessionCardIds = getSessionCandidateIds(cards);
    if (sessionCardIds.length === 0) {
      return false;
    }

    setSessionState(createSessionState(sessionCardIds));
    return true;
  }, [cards, sessionState.activeWindowIds.length, sessionState.isActive, setSessionState]);

  // 做练习入口：筛选已学习卡片（reviewCount > 0）启动定向复习会话
  const startPracticeSession = useCallback((): { success: boolean; count: number } => {
    // 筛选所有 reviewCount > 0 的卡片（已学习过的）
    const practiceCards = cards
      .filter(card => card.reviewCount > 0)
      .sort((a, b) => (a.nextReviewAt ?? Infinity) - (b.nextReviewAt ?? Infinity) || a.createdAt - b.createdAt);

    if (practiceCards.length === 0) {
      return { success: false, count: 0 };
    }

    const cardIds = practiceCards.map(card => card.id);
    // 无条件覆盖当前会话，创建新会话
    setSessionState(createSessionState(cardIds));
    return { success: true, count: cardIds.length };
  }, [cards, setSessionState]);

  // 从活跃会话中移除指定卡片（删除卡片时调用）
  const removeCardFromActiveSession = useCallback((cardId: string) => {
    if (!sessionState.isActive) return;
    if (!sessionState.allSessionCardIds.includes(cardId)) return;

    // 调整 currentCardIndex
    const removedIndex = sessionState.activeWindowIds.indexOf(cardId);
    let newCurrentCardIndex = sessionState.currentCardIndex;
    if (removedIndex !== -1 && removedIndex < newCurrentCardIndex) {
      newCurrentCardIndex--;
    }

    // 从所有数组字段中过滤掉该卡片 ID
    const newActiveWindowIds = sessionState.activeWindowIds.filter(id => id !== cardId);
    const newPendingIds = [...sessionState.pendingIds.filter(id => id !== cardId)];
    const newAllSessionCardIds = sessionState.allSessionCardIds.filter(id => id !== cardId);

    // 从 pendingIds 补充 activeWindowIds
    while (newActiveWindowIds.length < sessionState.windowSize && newPendingIds.length > 0) {
      const nextId = newPendingIds.shift()!;
      newActiveWindowIds.push(nextId);
    }

    // 将 currentCardIndex 限制在有效范围内
    newCurrentCardIndex = Math.min(newCurrentCardIndex, Math.max(newActiveWindowIds.length - 1, 0));

    const updated: SessionState = {
      ...sessionState,
      allSessionCardIds: newAllSessionCardIds,
      pendingIds: newPendingIds,
      activeWindowIds: newActiveWindowIds,
      easyCardIds: sessionState.easyCardIds.filter(id => id !== cardId),
      currentCardIndex: newCurrentCardIndex,
      // 如果所有卡片都被删除，标记会话为非活跃
      isActive: newAllSessionCardIds.length > 0,
      // 从评分记录中删除该卡片的键
      roundRatings: Object.fromEntries(
        Object.entries(sessionState.roundRatings).filter(([id]) => id !== cardId)
      ),
      cardWorstRatings: Object.fromEntries(
        Object.entries(sessionState.cardWorstRatings).filter(([id]) => id !== cardId)
      ),
    };

    // 如果所有卡片都删完了，设置完成统计
    if (newAllSessionCardIds.length === 0) {
      // 仍需将已评分的卡片持久化
      const ratedCardIds = Object.keys(sessionState.cardWorstRatings).filter(id => id !== cardId);
      if (ratedCardIds.length > 0) {
        const now = Date.now();
        const ratings = ratedCardIds.reduce<Record<string, CardStatus>>((acc, id) => {
          const status = sessionState.cardWorstRatings[id];
          if (status) acc[id] = status;
          return acc;
        }, {});
        const remainingEasyIds = sessionState.easyCardIds.filter(id => id !== cardId);
        applySessionRatings(ratings, now, remainingEasyIds);
      }
      setSessionState({
        ...EMPTY_SESSION_STATE,
        completedStats: {
          easyCount: sessionState.easyCardIds.filter(id => id !== cardId).length,
          total: sessionState.allSessionCardIds.length,
          cardIds: sessionState.allSessionCardIds.filter(id => id !== cardId),
        },
      });
    } else if (isSessionCompleteByRule(updated)) {
      // 删除卡片后剩余卡片全部已掌握，正常结束会话并持久化评分
      const now = Date.now();
      const ratings = updated.allSessionCardIds.reduce<Record<string, CardStatus>>((acc, id) => {
        acc[id] = updated.cardWorstRatings[id] ?? 'good';
        return acc;
      }, {});
      // 会话完成，所有剩余卡片标记为已掌握
      applySessionRatings(ratings, now, updated.allSessionCardIds);
      setSessionState({
        ...EMPTY_SESSION_STATE,
        completedStats: {
          easyCount: updated.easyCardIds.length,
          total: updated.allSessionCardIds.length,
          cardIds: updated.allSessionCardIds,
        },
      });
    } else {
      setSessionState(updated);
    }
  }, [sessionState, setSessionState, applySessionRatings]);

  const getCurrentCard = useCallback((): Card | null => {
    if (!isStudying || sessionState.activeWindowIds.length === 0) {
      return null;
    }

    const currentCardId = sessionState.activeWindowIds[sessionState.currentCardIndex];
    return cards.find(card => card.id === currentCardId) || null;
  }, [isStudying, sessionState, cards]);

  const nextCard = useCallback((state: SessionState) => {
    const nextIndex = state.currentCardIndex + 1;
    if (nextIndex >= state.activeWindowIds.length) return false;

    setSessionState({
      ...state,
      currentCardIndex: nextIndex,
    });
    return true;
  }, [setSessionState]);

  const finalizeSession = useCallback((state: SessionState) => {
    const now = Date.now();
    // 状态保留最差评分用于显示，但所有卡片标记为已掌握（会话完成条件即所有卡片都评过"轻松"）
    const ratings = state.allSessionCardIds.reduce<Record<string, CardStatus>>((acc, cardId) => {
      acc[cardId] = state.cardWorstRatings[cardId] ?? 'good';
      return acc;
    }, {});

    applySessionRatings(ratings, now, state.allSessionCardIds);

    // 保存完成统计，用于展示完成页面
    setSessionState({
      ...EMPTY_SESSION_STATE,
      completedStats: {
        easyCount: state.easyCardIds.length,
        total: state.allSessionCardIds.length,
        cardIds: state.allSessionCardIds,
      },
    });
  }, [applySessionRatings, setSessionState]);

  const advanceRound = useCallback((state: SessionState) => {
    if (isSessionCompleteByRule(state)) {
      finalizeSession(state);
      return;
    }

    const nextState = getNextRoundState(state);
    setSessionState(nextState);
  }, [finalizeSession, setSessionState]);

  const handleRate = useCallback((cardId: string, status: CardStatus) => {
    const worstStatus = mergeWorstRating(sessionState.cardWorstRatings[cardId], status);
    const easyCardIds = status === 'easy' && !sessionState.easyCardIds.includes(cardId)
      ? [...sessionState.easyCardIds, cardId]
      : sessionState.easyCardIds;

    const nextState: SessionState = {
      ...sessionState,
      roundRatings: {
        ...sessionState.roundRatings,
        [cardId]: status,
      },
      cardWorstRatings: {
        ...sessionState.cardWorstRatings,
        [cardId]: STATUS_PRIORITY[worstStatus] < STATUS_PRIORITY[sessionState.cardWorstRatings[cardId] ?? 'easy']
          ? worstStatus
          : sessionState.cardWorstRatings[cardId] ?? worstStatus,
      },
      easyCardIds,
    };

    if (isRoundComplete(nextState)) {
      advanceRound(nextState);
      return;
    }

    if (!nextCard(nextState)) {
      // 无法前进到下一张卡片，尝试回绕到第一张未评分的卡片
      const unratedIndex = nextState.activeWindowIds.findIndex(
        id => !nextState.roundRatings[id]
      );
      if (unratedIndex !== -1 && unratedIndex !== nextState.currentCardIndex) {
        setSessionState({ ...nextState, currentCardIndex: unratedIndex });
      } else {
        setSessionState(nextState);
      }
    }
  }, [advanceRound, nextCard, sessionState, setSessionState]);

  const endSession = useCallback(() => {
    const ratedCardIds = Object.keys(sessionState.cardWorstRatings);
    if (ratedCardIds.length > 0) {
      const now = Date.now();
      const ratings = ratedCardIds.reduce<Record<string, CardStatus>>((acc, cardId) => {
        const status = sessionState.cardWorstRatings[cardId];
        if (status) acc[cardId] = status;
        return acc;
      }, {});
      // 中途退出时，仅将已评为"轻松"的卡片标记为已掌握
      applySessionRatings(ratings, now, sessionState.easyCardIds);
    }

    setSessionState(EMPTY_SESSION_STATE);
  }, [applySessionRatings, sessionState.cardWorstRatings, sessionState.easyCardIds, setSessionState]);

  const getProgress = useCallback(() => {
    // 如果有完成统计，优先使用（用于显示完成页面）
    if (sessionState.completedStats) {
      return {
        current: sessionState.completedStats.total,
        total: sessionState.completedStats.total,
        round: sessionState.round,
        windowSize: sessionState.windowSize,
        easyCount: sessionState.completedStats.easyCount,
      };
    }

    const totalInSession = sessionState.allSessionCardIds.length;
    const masteredCount = Math.min(sessionState.easyCardIds.length, totalInSession);

    return {
      current: totalInSession === 0 ? 0 : Math.min(masteredCount + 1, totalInSession),
      total: totalInSession,
      round: sessionState.round,
      windowSize: sessionState.windowSize,
      easyCount: masteredCount,
    };
  }, [sessionState]);

  const isSessionComplete = useCallback((): boolean => {
    // 如果有完成统计，说明会话已完成
    if (sessionState.completedStats) {
      return true;
    }
    return isSessionCompleteByRule(sessionState);
  }, [sessionState]);

  const toNextCard = useCallback(() => {
    return nextCard(sessionState);
  }, [nextCard, sessionState]);

  // "再学一次"：用完成会话中的卡片 ID 重新创建学习会话（跳过已删除的卡片）
  const restartCompletedSession = useCallback(() => {
    const completedCardIds = sessionState.completedStats?.cardIds;
    if (!completedCardIds || completedCardIds.length === 0) return false;

    // 过滤掉已不存在的卡片（学习过程中被删除的）
    const existingCardIds = completedCardIds.filter(id => cards.some(card => card.id === id));
    if (existingCardIds.length === 0) return false;

    setSessionState(createSessionState(existingCardIds));
    return true;
  }, [cards, sessionState.completedStats, setSessionState]);

  return {
    cards,
    deleteCard,
    isStudying,
    isLoaded: cardsLoaded && sessionLoaded,
    startSession,
    startPracticeSession,
    restartCompletedSession,
    removeCardFromActiveSession,
    getCurrentCard,
    nextCard: toNextCard,
    handleRate,
    endSession,
    getProgress,
    isSessionComplete,
    getDueCardIds: () => getSessionCandidateIds(cards),
    sessionState,
  };
}
