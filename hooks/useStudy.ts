'use client';

import { useCallback, useEffect } from 'react';
import { Card, CardStatus, SessionState } from '@/types';
import { useCards } from './useCards';
import { useStorage } from './useStorage';
import { getSessionCandidateIds, STATUS_PRIORITY } from '@/utils/ebbinghaus';
import { StorageKeys, resetSessionState } from '@/utils/storage';
import {
  EMPTY_SESSION_STATE,
  createSessionState,
  getNextRoundState,
  isLegacySessionState,
  isRoundComplete,
  isSessionComplete as isSessionCompleteByRule,
  mergeWorstRating,
} from '@/utils/studySession';

export function useStudy() {
  const { cards, applySessionRatings, isLoaded: cardsLoaded } = useCards();
  const { value: sessionState, setValue: setSessionState, isLoaded: sessionLoaded } = useStorage<SessionState>(
    StorageKeys.SESSION_STATE,
    EMPTY_SESSION_STATE
  );

  const isStudying = sessionState.isActive;

  useEffect(() => {
    // 兼容旧会话结构，确保刷新后仍可恢复。
    if (sessionLoaded && isLegacySessionState(sessionState)) {
      setSessionState(createSessionState(sessionState.sessionCards));
      return;
    }
    if (sessionLoaded && sessionState.version !== 2) {
      resetSessionState();
      setSessionState(EMPTY_SESSION_STATE);
      return;
    }
  }, [sessionLoaded, sessionState, setSessionState]);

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
    const ratings = state.allSessionCardIds.reduce<Record<string, CardStatus>>((acc, cardId) => {
      acc[cardId] = state.cardWorstRatings[cardId] ?? 'good';
      return acc;
    }, {});

    applySessionRatings(ratings, now);

    // 保存完成统计，用于展示完成页面
    setSessionState({
      ...EMPTY_SESSION_STATE,
      completedStats: {
        easyCount: state.easyCardIds.length,
        total: state.allSessionCardIds.length,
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
      setSessionState(nextState);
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
      applySessionRatings(ratings, now);
    }

    setSessionState(EMPTY_SESSION_STATE);
  }, [applySessionRatings, sessionState.cardWorstRatings, setSessionState]);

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

  return {
    isStudying,
    isLoaded: cardsLoaded && sessionLoaded,
    startSession,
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
