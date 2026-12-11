'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import { useTranslations } from 'next-intl';


export interface ToastMessage {
    type: 'success' | 'error';
    text: string;
}

interface ToastProps {
    message: ToastMessage | null;
    onClose: () => void;
    duration?: number;
}

export default function Toast({ message, onClose, duration = 3000 }: ToastProps) {
    const t = useTranslations();
    const [isVisible, setIsVisible] = useState(false);
    const [isLeaving, setIsLeaving] = useState(false);

    useEffect(() => {
        if (message) {
            setIsVisible(true);
            setIsLeaving(false);

            const timer = setTimeout(() => {
                setIsLeaving(true);
                setTimeout(() => {
                    setIsVisible(false);
                    onClose();
                }, 200);
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [message, duration, onClose]);

    if (!isVisible || !message) return null;

    const handleClose = () => {
        setIsLeaving(true);
        setTimeout(() => {
            setIsVisible(false);
            onClose();
        }, 200);
    };

    return (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
            <div
                className={`
          pointer-events-auto flex items-center gap-2 px-4 py-3 rounded-md text-sm shadow-lg
          transition-all duration-200 ease-out
          ${isLeaving ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'}
          ${message.type === 'success'
                        ? 'bg-white text-green-700 border border-green-200'
                        : 'bg-white text-red-700 border border-red-200'
                    }
        `}
            >
                {message.type === 'success' ? (
                    <CheckCircle className="w-4 h-4 flex-shrink-0 text-green-500" />
                ) : (
                    <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
                )}
                <span>{message.text}</span>
                <button
                    onClick={handleClose}
                    className="ml-2 p-1 hover:bg-gray-100 rounded-md transition-colors"
                    aria-label={t('common.close')}
                >
                    <X className="w-3 h-3 text-gray-400" />
                </button>
            </div>
        </div>
    );
}
