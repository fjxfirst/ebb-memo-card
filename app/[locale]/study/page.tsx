'use client';

import { useState, useEffect, useRef } from 'react';
import { RotateCcw, Home, PlusCircle, Trophy, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';
import Loading from '@/components/Loading';
import ConfirmDialog from '@/components/ConfirmDialog';
import StudyCardActions from '@/components/StudyCardActions';
import { useStudy } from '@/hooks/useStudy';
import { CardStatus } from '@/types';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';

type Rating = 'forgot' | 'hard' | 'good' | 'easy';

const RATING_CONFIG: {
  labelKey: 'study.ratingForgot' | 'study.ratingHard' | 'study.ratingGood' | 'study.ratingEasy';
  daysKey: 'study.daysForgot' | 'study.daysHard' | 'study.daysGood' | 'study.daysEasy';
  value: Rating;
  status: CardStatus;
  bg: string;
  hover: string;
  text: string;
}[] = [
    { labelKey: 'study.ratingForgot', daysKey: 'study.daysForgot', value: 'forgot', status: 'forgot', bg: 'bg-red-500', hover: 'hover:bg-red-600', text: 'text-white' },
    { labelKey: 'study.ratingHard', daysKey: 'study.daysHard', value: 'hard', status: 'hard', bg: 'bg-orange-400', hover: 'hover:bg-orange-500', text: 'text-white' },
    { labelKey: 'study.ratingGood', daysKey: 'study.daysGood', value: 'good', status: 'good', bg: 'bg-blue-500', hover: 'hover:bg-blue-600', text: 'text-white' },
    { labelKey: 'study.ratingEasy', daysKey: 'study.daysEasy', value: 'easy', status: 'easy', bg: 'bg-green-500', hover: 'hover:bg-green-600', text: 'text-white' },
  ];

export default function StudyPage() {
  const router = useRouter();
  const t = useTranslations();
  const { getCurrentCard, startSession, handleRate, endSession, getProgress, isStudying, isLoaded, isSessionComplete, getDueCardIds, sessionState, removeCardFromActiveSession, cards, deleteCard, restartCompletedSession } = useStudy();
  const cardsLoaded = isLoaded;
  const [isFlipped, setIsFlipped] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const currentCard = getCurrentCard();
  const progress = getProgress();

  // 处理编辑按钮点击：跳转到编辑页面，来源标记为 study
  function handleEditCard() {
    if (!currentCard) return;
    router.push(`/edit?id=${currentCard.id}&from=study`);
  }

  // 处理删除按钮点击：显示确认对话框
  function handleDeleteCard() {
    if (!currentCard) return;
    setShowDeleteConfirm(true);
  }

  // 确认删除卡片
  function confirmDeleteCard() {
    if (!currentCard) return;
    const cardId = currentCard.id;
    // 先从学习会话中移除该卡片，再从卡片列表中删除
    removeCardFromActiveSession(cardId);
    deleteCard(cardId);
    setShowDeleteConfirm(false);
    setIsFlipped(false);
  }

  useEffect(() => {
    if (!cardsLoaded || cards.length === 0) return;
    
    // 检测是否有待学习的卡片
    const currentDueIds = getDueCardIds();

    // 如果会话已完成（显示完成页面），检查是否有新的待学习卡片
    if (sessionState.completedStats) {
      // 有新的待学习卡片时，强制启动新会话
      if (currentDueIds.length > 0) {
        startSession(true);
      }
      return;
    }

    const sessionCardCount = sessionState.allSessionCardIds.length;
    
    // 如果有新卡片添加，强制重新开始会话
    if (sessionState.isActive && currentDueIds.length > sessionCardCount) {
      startSession(true);
    } else {
      startSession(false);
    }
  }, [cardsLoaded, cards.length, startSession, getDueCardIds, sessionState]);

  const prevCardIdRef = useRef<string | undefined>(undefined);
  const prevCardContentRef = useRef<{ front: string; back: string } | undefined>(undefined);

  useEffect(() => {
    if (prevCardIdRef.current !== currentCard?.id) {
      // 卡片切换：翻回正面
      setIsFlipped(false);
      prevCardIdRef.current = currentCard?.id;
      prevCardContentRef.current = currentCard ? { front: currentCard.front, back: currentCard.back } : undefined;
    } else if (
      currentCard &&
      prevCardContentRef.current &&
      (prevCardContentRef.current.front !== currentCard.front || prevCardContentRef.current.back !== currentCard.back)
    ) {
      // 同一卡片内容变化（编辑后返回）：翻回正面
      setIsFlipped(false);
      prevCardContentRef.current = { front: currentCard.front, back: currentCard.back };
    }
  }, [currentCard?.id, currentCard?.front, currentCard?.back]);

  const handleFlip = () => {
    if (animating) return;
    setIsFlipped((prev) => !prev);
  };

  const onRate = (status: CardStatus) => {
    if (!currentCard || animating) return;
    setAnimating(true);
    handleRate(currentCard.id, status);
    setTimeout(() => {
      setIsFlipped(false);
      setAnimating(false);
    }, 200);
  };

  const handleRestart = () => {
    restartCompletedSession();
    setIsFlipped(false);
  };

  if (!isLoaded || !cardsLoaded) {
    return (
      <Layout>
        <Loading />
      </Layout>
    );
  }

  // No cards at all
  if (cards.length === 0) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 px-4">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center">
            <PlusCircle className="w-10 h-10 text-indigo-400" />
          </div>
          <h2 className="text-gray-800 text-lg font-medium">{t('study.emptyTitle')}</h2>
          <p className="text-gray-500">{t('study.emptyDesc')}</p>
          <Link
            href={'/create'}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
          >
            <PlusCircle className="w-5 h-5" />
            {t('study.createCard')}
          </Link>
        </div>
      </Layout>
    );
  }

  // Session completed
  if (!isStudying || !currentCard || isSessionComplete()) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 px-4">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
            <Trophy className="w-12 h-12 text-green-500" />
          </div>
          <div>
            <h2 className="text-gray-800 mb-2 text-lg font-medium">{t('study.completeTitle')}</h2>
            {
              progress.easyCount === progress.total && progress.easyCount > 0
              && <p className="text-gray-500">{t('study.completeDesc')}</p>
            }
          </div>
          <div className="bg-white rounded-md p-5 border border-gray-100 shadow-sm w-full max-w-sm">
            <div className="flex justify-center">
              <div className="text-center">
                <div className="text-2xl text-indigo-600 font-bold">
                  {progress.easyCount}
                </div>
                <div className="text-xs text-gray-400 mt-1">{t('study.masteredThisSession')}</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
            <Link
              href={'/'}
              className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-600 px-5 py-3 rounded-md hover:bg-gray-50 transition-colors"
            >
              <Home className="w-4 h-4" />
              {t('study.backHome')}
            </Link>
            <button
              onClick={handleRestart}
              className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-md hover:bg-indigo-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t('study.studyAgain')}
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  // Active study
  return (
    <Layout>
      <div className="flex flex-col h-[calc(100dvh-10.5rem)] md:h-[calc(100dvh-7.5rem)] max-w-2xl mx-auto w-full gap-2">
        {showDeleteConfirm && (
          <ConfirmDialog
            onConfirm={confirmDeleteCard}
            onCancel={() => setShowDeleteConfirm(false)}
          />
        )}

        {/* Progress & Card Actions - same row */}
        <div className="flex items-center justify-between gap-1 flex-shrink-0">
          <div className="flex-1">
            <div className="w-full bg-gray-200 rounded-full h-6 flex overflow-hidden text-xs font-medium">
              {progress.easyCount > 0 && (
                <div
                  className="bg-green-500 flex items-center justify-center transition-all duration-500 text-white min-w-[24px]"
                  style={{ width: `${(progress.easyCount / progress.total) * 100}%` }}
                >
                  {progress.easyCount}
                </div>
              )}
              {progress.easyCount < progress.total && (
                <div className="flex-1 text-gray-500 flex items-center justify-center transition-all duration-500">
                  {progress.total - progress.easyCount}
                </div>
              )}
            </div>
          </div>
          <div className="flex-shrink-0">
            <StudyCardActions onEdit={handleEditCard} onDelete={handleDeleteCard} />
          </div>
        </div>

        {/* Card - fills remaining space */}
        <div
          className="flex-1 relative min-h-0 cursor-pointer"
          style={{ perspective: '1000px' }}
          onClick={handleFlip}
        >
          <div
            style={{
              transformStyle: 'preserve-3d',
              transition: 'transform 0.5s',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Front */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 bg-white rounded-md border border-gray-100 shadow-sm p-4 sm:p-6 flex flex-col"
            >
              <div className="text-xs text-indigo-400 mb-3 uppercase tracking-wider text-center flex-shrink-0">{t('study.frontLabel')}</div>
              <div className="flex-1 overflow-y-auto w-full flex flex-col justify-center min-h-0">
                <p className="text-gray-900 text-center whitespace-pre-wrap m-auto w-full text-lg leading-relaxed break-words">
                  {currentCard.front}
                </p>
              </div>
            </div>

            {/* Back */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 bg-indigo-50 rounded-md border border-indigo-100 shadow-sm p-4 sm:p-6 flex flex-col"
            >
              <div className="text-xs text-indigo-400 mb-3 uppercase tracking-wider text-center flex-shrink-0">{t('study.backLabel')}</div>
              <div className="flex-1 overflow-y-auto w-full min-h-0">
                <p className="text-gray-900 whitespace-pre-wrap w-full text-lg leading-relaxed break-words">
                  {currentCard.back}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action area：固定高度保证卡片区域不因翻转而跳动，内容顶部对齐贴近卡片 */}
        <div className="flex-shrink-0 h-[76px] flex flex-col justify-start">
          {!isFlipped ? (
            <button
              onClick={handleFlip}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              {t('study.showAnswer')}
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-center text-xs text-gray-500">{t('study.rateHint')}</p>
              <div className="grid grid-cols-4 gap-2">
                {RATING_CONFIG.map(({ labelKey, daysKey, status, bg, hover, text }) => (
                  <button
                    key={labelKey}
                    onClick={() => onRate(status)}
                    disabled={animating}
                    className={`flex flex-col items-center gap-0.5 py-2.5 px-2 rounded-md ${bg} ${hover} ${text} transition-colors disabled:opacity-50`}
                  >
                    <span className="font-semibold">{t(labelKey)}</span>
                    <span className="text-xs opacity-80">{t(daysKey)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
