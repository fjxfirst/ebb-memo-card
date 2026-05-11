'use client';

import { useState, useCallback } from 'react';
import { Card } from '@/types';
import { useCards } from './useCards';
import { useStorage } from './useStorage';
import { getDueCards } from '@/utils/ebbinghaus';
import { StorageKeys } from '@/utils/storage';
import { SessionState } from '@/types';

const INITIAL_SESSION: SessionState = {
  currentCardIndex: 0,
  sessionCards: [],
};

export function useStudy() {
  const { cards, rateCard, isLoaded: cardsLoaded } = useCards();
  const { value: sessionState, setValue: setSessionState, isLoaded: sessionLoaded } = useStorage<SessionState>(
    StorageKeys.SESSION_STATE,
    INITIAL_SESSION
  );

  const [isStudying, setIsStudying] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  const startSession = useCallback(() => {
    if (sessionState.sessionCards.length > 0) {
      setIsStudying(true);
      return true;
    }

    const dueCardIds = getDueCards(cards);
    if (dueCardIds.length === 0) {
      return false;
    }

    setSessionState({
      currentCardIndex: 0,
      sessionCards: dueCardIds,
    });
    setReviewedCount(0);
    setIsStudying(true);
    return true;
  }, [cards, sessionState.sessionCards.length, setSessionState]);

  const getCurrentCard = useCallback((): Card | null => {
    if (!isStudying || sessionState.sessionCards.length === 0) {
      return null;
    }

    const currentCardId = sessionState.sessionCards[sessionState.currentCardIndex];
    return cards.find(card => card.id === currentCardId) || null;
  }, [isStudying, sessionState, cards]);

  const nextCard = useCallback(() => {
    const nextIndex = sessionState.currentCardIndex + 1;
    if (nextIndex >= sessionState.sessionCards.length) {
      return false;
    }

    setSessionState({
      ...sessionState,
      currentCardIndex: nextIndex,
    });
    return true;
  }, [sessionState, setSessionState]);

  const handleRate = useCallback((cardId: string, status: '陌生' | '模糊' | '掌握') => {
    rateCard(cardId, status);
    setReviewedCount(prev => prev + 1);

    if (!nextCard()) {
      setIsStudying(false);
    }
  }, [rateCard, nextCard]);

  const endSession = useCallback(() => {
    setIsStudying(false);
    setSessionState(INITIAL_SESSION);
    setReviewedCount(0);
  }, [setSessionState]);

  const getProgress = useCallback(() => {
    return {
      current: sessionState.currentCardIndex + 1,
      total: sessionState.sessionCards.length,
      reviewed: reviewedCount,
    };
  }, [sessionState, reviewedCount]);

  const isSessionComplete = useCallback((): boolean => {
    return sessionState.sessionCards.length > 0 &&
      sessionState.currentCardIndex >= sessionState.sessionCards.length;
  }, [sessionState]);

  return {
    isStudying,
    isLoaded: cardsLoaded && sessionLoaded,
    startSession,
    getCurrentCard,
    nextCard,
    handleRate,
    endSession,
    getProgress,
    isSessionComplete,
    getDueCardIds: () => getDueCards(cards),
  };
}