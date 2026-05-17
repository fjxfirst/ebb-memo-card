export type CardStatus = 'forgot' | 'hard' | 'good' | 'easy';

export interface Card {
  id: string;
  front: string;
  back: string;
  createdAt: number;
  status: CardStatus;
  nextReviewAt: number | null;
  reviewCount: number;
  lastReviewedAt: number | null;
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

export interface CompletedStats {
  easyCount: number;
  total: number;
}

export interface SessionState {
  version: 2;
  isActive: boolean;
  windowSize: number;
  round: number;
  allSessionCardIds: string[];
  pendingIds: string[];
  activeWindowIds: string[];
  currentCardIndex: number;
  roundRatings: Record<string, CardStatus>;
  cardWorstRatings: Record<string, CardStatus>;
  easyCardIds: string[];
  completedStats?: CompletedStats;
}

export interface StorageData {
  cards: Card[];
  cardGroup: CardGroup;
  user: User;
  studyProgress: StudyProgress;
  sessionState: SessionState;
}
