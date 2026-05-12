import { CardStatus } from '@/types';

export const INTERVALS: Record<CardStatus, number> = {
  forgot: 1 * 24 * 60 * 60 * 1000,
  hard: 3 * 24 * 60 * 60 * 1000,
  good: 7 * 24 * 60 * 60 * 1000,
  easy: 14 * 24 * 60 * 60 * 1000,
};

export const STATUS_PRIORITY: Record<CardStatus, number> = {
  forgot: 0,
  hard: 1,
  good: 2,
  easy: 3,
};

export function calculateNextReviewTime(currentStatus: CardStatus, baseTime = Date.now()): number {
  const interval = INTERVALS[currentStatus];
  return baseTime + interval;
}

export function getIntervalDays(status: CardStatus): number {
  return INTERVALS[status] / (24 * 60 * 60 * 1000);
}

export function isDueForReview(nextReviewAt: number | null, now = Date.now()): boolean {
  return nextReviewAt !== null && now >= nextReviewAt;
}

export function getDueCards(cards: { id: string; createdAt: number; nextReviewAt: number | null; reviewCount: number }[]): string[] {
  return cards
    .filter(card => card.reviewCount > 0 && isDueForReview(card.nextReviewAt))
    .sort((a, b) => (a.nextReviewAt ?? 0) - (b.nextReviewAt ?? 0) || a.createdAt - b.createdAt)
    .map(card => card.id);
}

export function getNewCardIds(cards: { id: string; createdAt: number; reviewCount: number }[]): string[] {
  return cards
    .filter(card => card.reviewCount === 0)
    .sort((a, b) => a.createdAt - b.createdAt)
    .map(card => card.id);
}

export function getSessionCandidateIds(cards: { id: string; createdAt: number; nextReviewAt: number | null; reviewCount: number }[]): string[] {
  const dueIds = getDueCards(cards);
  const newIds = getNewCardIds(cards);
  return [...dueIds, ...newIds];
}

export function getStatusLabel(status: CardStatus): string {
  const labels: Record<CardStatus, string> = {
    forgot: '忘记',
    hard: '困难',
    good: '良好',
    easy: '简单',
  };
  return labels[status];
}
