import { CardStatus } from '@/types';

const INTERVALS: Record<CardStatus, number> = {
  '陌生': 1 * 24 * 60 * 60 * 1000,
  '模糊': 3 * 24 * 60 * 60 * 1000,
  '掌握': 7 * 24 * 60 * 60 * 1000,
};

export function calculateNextReviewTime(currentStatus: CardStatus): number {
  const interval = INTERVALS[currentStatus];
  return Date.now() + interval;
}

export function getIntervalDays(status: CardStatus): number {
  return INTERVALS[status] / (24 * 60 * 60 * 1000);
}

export function isDueForReview(nextReviewAt: number): boolean {
  return Date.now() >= nextReviewAt;
}

export function getDueCards(cards: { id: string; nextReviewAt: number }[]): string[] {
  return cards
    .filter(card => isDueForReview(card.nextReviewAt))
    .map(card => card.id);
}