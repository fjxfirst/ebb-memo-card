export type CardStatus = '陌生' | '模糊' | '掌握';

export interface Card {
  id: string;
  front: string;
  back: string;
  createdAt: number;
  status: CardStatus;
  nextReviewAt: number;
  lastReviewedAt?: number;
}

export interface CardGroup {
  id: string;
  name: string;
  maxCapacity: number;
  cardIds: string[];
  createdAt: number;
}

export interface User {
  id: string;
  name: string;
  cardGroupId: string;
}

export interface StudyProgress {
  currentCardIndex: number;
  sessionCards: string[];
  reviewedCount: number;
  totalCount: number;
}

export interface SessionState {
  currentCardIndex: number;
  sessionCards: string[];
}

export interface StorageData {
  cards: Card[];
  cardGroup: CardGroup;
  user: User;
  studyProgress: StudyProgress;
  sessionState: SessionState;
}