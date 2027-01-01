import React from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, X } from 'lucide-react';

type ToastKind = 'success' | 'error' | 'info' | 'loading';

interface ToastItem {
  id: string;
  kind: ToastKind;
  title: string;
  message?: string;
  duration?: number;
}

interface ToastProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

const KIND_ICON: Record<ToastKind, React.ReactNode> = {
  success: <CheckCircle2 size={16} strokeWidth={2.5} />,
  error: <AlertCircle size={16} strokeWidth={2.5} />,
  info: <Info size={16} strokeWidth={2.5} />,
  loading: <Loader2 size={16} strokeWidth={2.5} />,
};

const KIND_COLOR: Record<ToastKind, string> = {
  success: 'var(--success)',
  error: 'var(--danger)',
  info: 'var(--brand)',
  loading: 'var(--muted)',
};

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="toast-container">
      {toasts.map((t, idx) => (
        <div
          key={t.id}
          className={`toast toast--${t.kind}`}
          role={t.kind === 'error' ? 'alert' : 'status'}
          aria-busy={t.kind === 'loading' || undefined}
          style={{ animationDelay: `${idx * 120}ms` }}
        >
          <div className="toast-icon" style={{ color: KIND_COLOR[t.kind] }} aria-hidden="true">
            {KIND_ICON[t.kind]}
          </div>
          <div className="toast-body">
            <div className="toast-title">{t.title}</div>
            {t.message && <div className="toast-message">{t.message}</div>}
          </div>
          <button
            type="button"
            className="toast-dismiss"
            onClick={() => onDismiss(t.id)}
            aria-label="Fechar notificação"
          >
            <X size={14} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
};

export type { ToastItem, ToastKind };
