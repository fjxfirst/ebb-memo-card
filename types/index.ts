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
  mastered: boolean;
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


export interface CompletedStats {
  easyCount: number;
  total: number;
  cardIds: string[]; // 完成会话时的卡片 ID 列表，用于"再学一次"
}

export interface SessionState {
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
  sessionState: SessionState;
}
