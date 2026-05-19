'use client';

import { useCallback } from 'react';
import { useEffect } from 'react';
import { Card, CardStatus, SessionState } from '@/types';
import { useStorage } from './useStorage';
import { generateUUID } from '@/utils/uuid';
import { calculateNextReviewTime } from '@/utils/ebbinghaus';
import { StorageKeys, removeCardFromSession, getItem } from '@/utils/storage';

const MAX_CAPACITY = 20;
const INITIAL_NEW_CARD_STATUS: CardStatus = 'good';

function normalizeStatus(status: unknown): CardStatus {
  if (status === 'forgot' || status === 'hard' || status === 'good' || status === 'easy') return status;
  if (status === '陌生') return 'forgot';
  if (status === '模糊') return 'hard';
  return 'good';
}

function normalizeCard(card: Partial<Card> & { id: string; front: string; back: string; createdAt: number }): Card {
  const status = normalizeStatus(card.status);
  return {
    id: card.id,
    front: card.front,
    back: card.back,
    createdAt: card.createdAt,
    status,
    nextReviewAt: card.nextReviewAt ?? null,
    reviewCount: card.reviewCount ?? (card.lastReviewedAt ? 1 : 0),
    lastReviewedAt: card.lastReviewedAt ?? null,
  };
}

export function useCards() {
  const { value: cards, setValue: setCards, isLoaded } = useStorage<Card[]>(StorageKeys.CARDS, []);
  const canCreateCard = useCallback(() => {
    return isLoaded && cards.length < MAX_CAPACITY;
  }, [cards.length, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    // 存量数据迁移：旧三态/缺失字段在加载后统一补齐。
    const normalizedCards = cards.map(card => normalizeCard(card as Card & { id: string; front: string; back: string; createdAt: number }));
    const changed = normalizedCards.some((card, index) => {
      const current = cards[index];
      return !current || JSON.stringify(card) !== JSON.stringify(current);
    });
    if (changed) setCards(normalizedCards);
  }, [cards, isLoaded, setCards]);

  const createCard = useCallback((front: string, back: string): Card | null => {
    const normalizedFront = front.trim();
    const normalizedBack = back.trim();

    if (!normalizedFront || !normalizedBack) {
      return null;
    }

    if (!isLoaded || cards.length >= MAX_CAPACITY) {
      return null;
    }

    const newCard: Card = {
      id: generateUUID(),
      front: normalizedFront,
      back: normalizedBack,
      createdAt: Date.now(),
      // 新建卡片保持四态中的默认状态，并通过 reviewCount=0 + nextReviewAt=null 标识“未学习”。
      status: INITIAL_NEW_CARD_STATUS,
      nextReviewAt: null,
      reviewCount: 0,
      lastReviewedAt: null,
    };

    setCards([...cards, newCard]);
    return newCard;
  }, [cards, isLoaded, setCards]);

  const updateCard = useCallback((id: string, updates: Partial<Card>) => {
    setCards(cards.map(card =>
      card.id === id ? { ...card, ...updates } : card
    ));
  }, [cards, setCards]);

  const deleteCard = useCallback((id: string) => {
    removeCardFromSession(id);
    setCards(cards.filter(card => card.id !== id));
  }, [cards, setCards]);

  const applySessionRatings = useCallback((ratings: Record<string, CardStatus>, ratedAt = Date.now()) => {
    const ratingMap = new Map(Object.entries(ratings));
    if (ratingMap.size === 0) return;

    setCards(cards.map(card => {
      const status = ratingMap.get(card.id);
      if (!status) return card;

      return {
        ...card,
        status,
        reviewCount: card.reviewCount + 1,
        lastReviewedAt: ratedAt,
        nextReviewAt: calculateNextReviewTime(status, ratedAt),
      };
    }));
  }, [cards, setCards]);

  const applySessionRating = useCallback((id: string, status: CardStatus, ratedAt = Date.now()) => {
    applySessionRatings({ [id]: status }, ratedAt);
  }, [applySessionRatings]);

  const rateCard = useCallback((id: string, status: CardStatus) => {
    applySessionRating(id, status);
  }, [applySessionRating]);

  const getCard = useCallback((id: string): Card | undefined => {
    return cards.find(card => card.id === id);
  }, [cards]);

  // 编辑卡片内容：更新 front/back，若内容变更则重置学习状态并清理会话
  const editCard = useCallback((id: string, front: string, back: string): boolean => {
    const trimmedFront = front.trim();
    const trimmedBack = back.trim();
    const target = cards.find(card => card.id === id);
    // 目标卡片不存在则返回失败
    if (!target) return false;

    // 比较 trim 后的内容是否有实际变更
    const hasChanged = target.front !== trimmedFront || target.back !== trimmedBack;

    // 检查卡片是否在活跃学习会话中
    const session = getItem<SessionState>(StorageKeys.SESSION_STATE);
    const inActiveSession = hasChanged && session?.isActive && session.allSessionCardIds.includes(id);

    setCards(cards.map(card => {
      if (card.id !== id) return card;

      // 内容未变更：仅返回原卡片，不触发任何重置（FR-009）
      if (!hasChanged) return card;

      // 在活跃会话中：仅更新内容，保留学习状态，卡片继续留在会话中
      if (inActiveSession) {
        return {
          ...card,
          front: trimmedFront,
          back: trimmedBack,
        };
      }

      // 不在会话中且内容有变更：重置学习状态为"未学习"（FR-007）
      return {
        ...card,
        front: trimmedFront,
        back: trimmedBack,
        status: INITIAL_NEW_CARD_STATUS,
        reviewCount: 0,
        nextReviewAt: null,
        lastReviewedAt: null,
      };
    }));

    // 不在活跃会话中，内容变更时清理会话记录（FR-010）
    if (hasChanged && !inActiveSession) {
      removeCardFromSession(id);
    }

    return true;
  }, [cards, setCards]);

  const getCardsCount = useCallback((): number => {
    return cards.length;
  }, [cards]);

  const getRemainingCapacity = useCallback((): number => {
    return Math.max(0, MAX_CAPACITY - cards.length);
  }, [cards]);

  return {
    cards,
    isLoaded,
    createCard,
    updateCard,
    deleteCard,
    rateCard,
    applySessionRating,
    applySessionRatings,
    getCard,
    editCard,
    getCardsCount,
    getRemainingCapacity,
    canCreateCard,
    maxCapacity: MAX_CAPACITY,
  };
}
