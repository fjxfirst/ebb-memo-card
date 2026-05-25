'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RotateCcw, Home, PlusCircle, Trophy, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';
import ConfirmDialog from '@/components/ConfirmDialog';
import StudyCardActions from '@/components/StudyCardActions';
import { useStudy } from '@/hooks/useStudy';
import { CardStatus } from '@/types';

type Rating = 'forgot' | 'hard' | 'good' | 'easy';

const RATING_CONFIG: {
  label: string;
  value: Rating;
  status: CardStatus;
  days: string;
  bg: string;
  hover: string;
  text: string;
}[] = [
    { label: '忘记', value: 'forgot', status: 'forgot', days: '1天后', bg: 'bg-red-500', hover: 'hover:bg-red-600', text: 'text-white' },
    { label: '困难', value: 'hard', status: 'hard', days: '3天后', bg: 'bg-orange-400', hover: 'hover:bg-orange-500', text: 'text-white' },
    { label: '良好', value: 'good', status: 'good', days: '7天后', bg: 'bg-blue-500', hover: 'hover:bg-blue-600', text: 'text-white' },
    { label: '轻松', value: 'easy', status: 'easy', days: '14天后', bg: 'bg-green-500', hover: 'hover:bg-green-600', text: 'text-white' },
  ];

export default function StudyPage() {
  const router = useRouter();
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
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-gray-500">加载中...</p>
        </div>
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
          <h2 className="text-gray-800 text-lg font-medium">暂无待学习卡片</h2>
          <p className="text-gray-500">创建一些卡片，开始你的学习之旅吧！</p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors"
          >
            <PlusCircle className="w-5 h-5" />
            创建卡片
          </Link>
        </div>
      </Layout>
    );
  }

  // Session completed
  if (!isStudying || !currentCard || isSessionComplete()) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 px-4">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
            <Trophy className="w-12 h-12 text-green-500" />
          </div>
          <div>
            <h2 className="text-gray-800 mb-2 text-lg font-medium">今日学习完成！</h2>
            {
              progress.easyCount === progress.total && progress.easyCount > 0
              && <p className="text-gray-500">太棒了！本次会话中的所有卡片都已掌握。</p>
            }
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm w-full max-w-sm">
            <div className="flex justify-around">
              <div className="text-center">
                <div className="text-2xl text-indigo-600 font-bold">
                  {progress.easyCount}
                </div>
                <div className="text-xs text-gray-400 mt-1">已掌握</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-green-600 font-bold">
                  {progress.total}
                </div>
                <div className="text-xs text-gray-400 mt-1">本次总计</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
            <Link
              href="/"
              className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-600 px-5 py-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <Home className="w-4 h-4" />
              返回首页
            </Link>
            <button
              onClick={handleRestart}
              className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              再学一次
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  // Active study
  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        {showDeleteConfirm && (
          <ConfirmDialog
            onConfirm={confirmDeleteCard}
            onCancel={() => setShowDeleteConfirm(false)}
          />
        )}

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">
              学习进度
            </span>
            <span className="text-gray-500">
              已掌握 {progress.easyCount}/{progress.total}
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-green-500 transition-all duration-500"
              style={{ width: `${(progress.easyCount / progress.total) * 100}%` }}
            />
          </div>
        </div>

        {/* StudyCardActions - 位于卡片右上方，不随卡片翻转 */}
        <div className="flex justify-end">
          <StudyCardActions onEdit={handleEditCard} onDelete={handleDeleteCard} />
        </div>

        {/* Card */}
        <div
          className="relative cursor-pointer"
          style={{ perspective: '1000px', height: '320px' }}
          onClick={handleFlip}
        >
          <div
            style={{
              transformStyle: 'preserve-3d',
              transition: 'transform 0.5s',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              position: 'relative',
              width: '100%',
              height: '320px',
            }}
          >
            {/* Front */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                position: 'absolute',
                width: '100%',
                height: '100%',
              }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col"
            >
              <div className="text-xs text-indigo-400 mb-4 uppercase tracking-wider text-center flex-shrink-0">正面 · 问题</div>
              <div className="flex-1 overflow-y-auto min-h-0 flex items-center justify-center">
                <p className="text-gray-900 text-center whitespace-pre-wrap text-lg leading-relaxed break-words">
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
                position: 'absolute',
                width: '100%',
                height: '100%',
              }}
              className="bg-indigo-50 rounded-2xl border border-indigo-100 shadow-sm p-8 flex flex-col"
            >
              <div className="text-xs text-indigo-400 mb-4 uppercase tracking-wider text-center flex-shrink-0">背面 · 答案</div>
              <div className="flex-1 overflow-y-auto min-h-0">
                <p className="text-gray-900 text-center whitespace-pre-wrap text-lg leading-relaxed break-words">
                  {currentCard.back}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action area */}
        {!isFlipped ? (
          <button
            onClick={handleFlip}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-4 rounded-2xl hover:bg-indigo-700 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            显示答案
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-center text-sm text-gray-500">根据你的记忆效果评级</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {RATING_CONFIG.map(({ label, status, days, bg, hover, text }) => (
                <button
                  key={label}
                  onClick={() => onRate(status)}
                  disabled={animating}
                  className={`flex flex-col items-center gap-1 py-3 px-2 rounded-2xl ${bg} ${hover} ${text} transition-colors disabled:opacity-50`}
                >
                  <span className="font-semibold">{label}</span>
                  <span className="text-xs opacity-80">{days}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
