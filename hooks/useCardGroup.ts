'use client';

import { useEffect } from 'react';
import { CardGroup, User } from '@/types';
import { useStorage } from './useStorage';
import { useCards } from './useCards';
import { generateUUID } from '@/utils/uuid';
import { StorageKeys } from '@/utils/storage';

const DEFAULT_CARD_GROUP: CardGroup = {
  id: generateUUID(),
  name: '我的卡组',
  maxCapacity: 20,
  cardIds: [],
  createdAt: Date.now(),
};

const DEFAULT_USER: User = {
  id: generateUUID(),
  name: '游客',
  cardGroupId: DEFAULT_CARD_GROUP.id,
};

export function useCardGroup() {
  const { value: cardGroup, setValue: setCardGroup, isLoaded: cardGroupLoaded } = useStorage<CardGroup>(
    StorageKeys.CARD_GROUP,
    DEFAULT_CARD_GROUP
  );

  const { value: user, setValue: setUser, isLoaded: userLoaded } = useStorage<User>(StorageKeys.USER, DEFAULT_USER);

  const { cards } = useCards();

  useEffect(() => {
    if (cardGroupLoaded && cardGroup.id === DEFAULT_CARD_GROUP.id) {
      setCardGroup(DEFAULT_CARD_GROUP);
    }
  }, [cardGroupLoaded, setCardGroup]);

  useEffect(() => {
    if (userLoaded && user.id === DEFAULT_USER.id) {
      setUser(DEFAULT_USER);
    }
  }, [userLoaded, setUser]);

  const getCardGroupStats = () => {
    const masteredCount = cards.filter(card => card.status === '掌握').length;
    return {
      totalCards: cards.length,
      masteredCount,
      remainingCount: cards.length - masteredCount,
    };
  };

  const isFullyLoaded = cardGroupLoaded && userLoaded;

  return {
    cardGroup,
    user,
    isFullyLoaded,
    getCardGroupStats,
  };
}