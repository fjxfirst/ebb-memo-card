'use client';

import { useCallback } from 'react';
import { Card } from '@/types';
import { useStorage } from './useStorage';
import { generateUUID } from '@/utils/uuid';
import { calculateNextReviewTime } from '@/utils/ebbinghaus';
import { StorageKeys } from '@/utils/storage';

const MAX_CAPACITY = 20;

export function useCards() {
  const { value: cards, setValue: setCards, isLoaded } = useStorage<Card[]>(StorageKeys.CARDS, []);

  const createCard = useCallback((front: string, back: string): Card | null => {
    if (cards.length >= MAX_CAPACITY) {
      return null;
    }

    const newCard: Card = {
      id: generateUUID(),
      front,
      back,
      createdAt: Date.now(),
      status: '陌生',
      nextReviewAt: calculateNextReviewTime('陌生'),
    };

    setCards([...cards, newCard]);
    return newCard;
  }, [cards, setCards]);

  const updateCard = useCallback((id: string, updates: Partial<Card>) => {
    setCards(cards.map(card =>
      card.id === id ? { ...card, ...updates } : card
    ));
  }, [cards, setCards]);

  const deleteCard = useCallback((id: string) => {
    setCards(cards.filter(card => card.id !== id));
  }, [cards, setCards]);

  const rateCard = useCallback((id: string, status: '陌生' | '模糊' | '掌握') => {
    setCards(cards.map(card =>
      card.id === id
        ? {
            ...card,
            status,
            lastReviewedAt: Date.now(),
            nextReviewAt: calculateNextReviewTime(status),
          }
        : card
    ));
  }, [cards, setCards]);

  const getCard = useCallback((id: string): Card | undefined => {
    return cards.find(card => card.id === id);
  }, [cards]);

  const getCardsCount = useCallback((): number => {
    return cards.length;
  }, [cards]);

  const getRemainingCapacity = useCallback((): number => {
    return MAX_CAPACITY - cards.length;
  }, [cards]);

  return {
    cards,
    isLoaded,
    createCard,
    updateCard,
    deleteCard,
    rateCard,
    getCard,
    getCardsCount,
    getRemainingCapacity,
    maxCapacity: MAX_CAPACITY,
  };
}