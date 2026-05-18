export interface ToastMessage {
    type: 'success' | 'error';
    text: string;
}

interface ToastProps {
    message: ToastMessage | null;
    onClose: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
    if (!message) return null;

    return (
        <div className={`rounded-xl p-4 text-sm flex items-center justify-between ${
            message.type === 'success'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
            <span>{message.text}</span>
            <button onClick={onClose} className="ml-3 text-current opacity-60 hover:opacity-100">✕</button>
        </div>
    );
}
