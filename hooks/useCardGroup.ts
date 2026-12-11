'use client';

import { useEffect } from 'react';
import { Card, CardGroup, User } from '@/types';
import { useStorage } from './useStorage';
import { useCards } from './useCards';
import { generateUUID } from '@/utils/uuid';
import { StorageKeys } from '@/utils/storage';
import { isDueForReview } from '@/utils/ebbinghaus';

/**
 * 默认用户名称
 *
 * 该值会随初始数据写入本地存储，界面展示时按当前语言做一次转换，
 * 因此需要导出常量供展示层判断是否为默认名称。
 */
export const DEFAULT_USER_NAME = '游客';

const DEFAULT_CARD_GROUP: CardGroup = {
  id: generateUUID(),
  name: '我的卡组',
  maxCapacity: 20,
  cardIds: [],
  createdAt: Date.now(),
};

const DEFAULT_USER: User = {
  id: generateUUID(),
  name: DEFAULT_USER_NAME,
  cardGroupId: DEFAULT_CARD_GROUP.id,
};

export function useCardGroup() {
  const { value: cardGroup, setValue: setCardGroup, isLoaded: cardGroupLoaded } = useStorage<CardGroup>(
    StorageKeys.CARD_GROUP,
    DEFAULT_CARD_GROUP
  );

  const { value: user, setValue: setUser, isLoaded: userLoaded } = useStorage<User>(StorageKeys.USER, DEFAULT_USER);

  const { cards } = useCards();

  const getTodayDueReviewCount = () => {
    return cards.filter(card => card.reviewCount > 0 && isDueForReview(card.nextReviewAt)).length;
  };

  useEffect(() => {
    if (cardGroupLoaded && cardGroup.id === DEFAULT_CARD_GROUP.id) {
      setCardGroup(DEFAULT_CARD_GROUP);
    }
  }, [cardGroup.id, cardGroupLoaded, setCardGroup]);

  useEffect(() => {
    if (userLoaded && user.id === DEFAULT_USER.id) {
      setUser(DEFAULT_USER);
    }
  }, [setUser, user.id, userLoaded]);

  const getCardGroupStats = (externalCards?: Card[]) => {
    const sourceCards = externalCards ?? cards;
    const masteredCount = sourceCards.filter(card => card.mastered).length;
    const dueTodayCount = getTodayDueReviewCount();
    return {
      totalCards: sourceCards.length,
      masteredCount,
      dueTodayCount,
      remainingCount: sourceCards.length - masteredCount,
    };
  };

  const isFullyLoaded = cardGroupLoaded && userLoaded;

  return {
    cardGroup,
    user,
    isFullyLoaded,
    getCardGroupStats,
    getTodayDueReviewCount,
  };
}
