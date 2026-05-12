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
  const { cards, applySessionRating, isLoaded: cardsLoaded } = useCards();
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

  const startSession = useCallback(() => {
    if (sessionState.isActive && sessionState.activeWindowIds.length > 0) {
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
    state.allSessionCardIds.forEach(cardId => {
      const finalStatus = state.cardWorstRatings[cardId] ?? 'good';
      applySessionRating(cardId, finalStatus, now);
    });

    setSessionState({
      ...EMPTY_SESSION_STATE,
    });
  }, [applySessionRating, setSessionState]);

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
    setSessionState(EMPTY_SESSION_STATE);
  }, [setSessionState]);

  const getProgress = useCallback(() => {
    return {
      current: sessionState.activeWindowIds.length === 0 ? 0 : sessionState.currentCardIndex + 1,
      total: sessionState.activeWindowIds.length,
      round: sessionState.round,
      windowSize: sessionState.windowSize,
      easyCount: sessionState.easyCardIds.length,
    };
  }, [sessionState]);

  const isSessionComplete = useCallback((): boolean => {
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
