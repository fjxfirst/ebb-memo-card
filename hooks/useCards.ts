'use client';

import { useCallback } from 'react';
import { Card, CardStatus, SessionState } from '@/types';
import { useStorage } from './useStorage';
import { generateUUID } from '@/utils/uuid';
import { calculateNextReviewTime } from '@/utils/ebbinghaus';
import { StorageKeys, removeCardFromSession, resetCardInSession, getItem } from '@/utils/storage';

const MAX_CAPACITY = 20; // 项目允许创建卡片的最大数量
const INITIAL_NEW_CARD_STATUS: CardStatus = 'good';


export function useCards() {
  const { value: cards, setValue: setCards, isLoaded } = useStorage<Card[]>(StorageKeys.CARDS, []);
  const canCreateCard = useCallback(() => {
    return isLoaded && cards.length < MAX_CAPACITY;
  }, [cards.length, isLoaded]);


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
      // 新建卡片保持四态中的默认状态，并通过 reviewCount=0 + nextReviewAt=null 标识"未学习"。
      status: INITIAL_NEW_CARD_STATUS,
      nextReviewAt: null,
      reviewCount: 0,
      lastReviewedAt: null,
      mastered: false,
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
    setCards(prevCards => prevCards.filter(card => card.id !== id));
  }, [setCards]);

  const applySessionRatings = useCallback((ratings: Record<string, CardStatus>, ratedAt = Date.now(), masteredIds?: string[]) => {
    const ratingMap = new Map(Object.entries(ratings));
    const masteredSet = new Set(masteredIds ?? []);
    if (ratingMap.size === 0) return;

    setCards(prevCards => prevCards.map(card => {
      const status = ratingMap.get(card.id);
      if (!status) return card;

      return {
        ...card,
        status,
        reviewCount: card.reviewCount + 1,
        lastReviewedAt: ratedAt,
        nextReviewAt: calculateNextReviewTime(status, ratedAt),
        // 如果在已掌握列表中则标记为 mastered，否则保持原值
        mastered: masteredSet.has(card.id) ? true : card.mastered,
      };
    }));
  }, [setCards]);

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

    // 内容未变更：不触发任何重置（FR-009）
    if (!hasChanged) return true;

    // 内容有变更：始终重置学习状态为"未学习"
    setCards(cards.map(card => {
      if (card.id !== id) return card;
      return {
        ...card,
        front: trimmedFront,
        back: trimmedBack,
        status: INITIAL_NEW_CARD_STATUS,
        reviewCount: 0,
        nextReviewAt: null,
        lastReviewedAt: null,
        mastered: false,
      };
    }));

    // 检查卡片是否在活跃学习会话中
    const session = getItem<SessionState>(StorageKeys.SESSION_STATE);
    const inActiveSession = session?.isActive && session.allSessionCardIds.includes(id);

    if (inActiveSession) {
      // 在活跃会话中：重置卡片在会话中的进度（从 easyCardIds 移除，放回待学列表）
      resetCardInSession(id);
    } else {
      // 不在活跃会话中：清理会话记录（FR-010）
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
