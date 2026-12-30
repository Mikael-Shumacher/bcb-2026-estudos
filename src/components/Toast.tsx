import React, { useCallback, useRef, useState } from 'react';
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
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast toast--${t.kind}`}
          role="alert"
          style={{ animationDelay: `${toasts.indexOf(t) * 120}ms` }}
        >
          <div className="toast-icon" style={{ color: KIND_COLOR[t.kind] }}>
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
            <X size={14} strokeWidth={2} />
          </button>
        </div>
      ))}
    </div>
  );
};

type UseToastReturn = {
  toasts: ToastItem[];
  show: (params: { kind?: ToastKind; title: string; message?: string; duration?: number }) => string;
  dismiss: (id: string) => void;
  success: (title: string, message?: string, duration?: number) => string;
  error: (title: string, message?: string, duration?: number) => string;
  info: (title: string, message?: string, duration?: number) => string;
  loading: (title: string, message?: string, duration?: number) => string;
};

export function useToast(): UseToastReturn {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    ({ kind = 'info', title, message, duration = 5000 }: { kind?: ToastKind; title: string; message?: string; duration?: number }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, kind, title, message: message ?? '', duration }]);
      if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
      }
      return id;
    },
    [dismiss]
  );

  const success = useCallback((title: string, message?: string, duration?: number) => show({ kind: 'success', title, message, duration }), [show]);
  const error = useCallback((title: string, message?: string, duration?: number) => show({ kind: 'error', title, message, duration }), [show]);
  const info = useCallback((title: string, message?: string, duration?: number) => show({ kind: 'info', title, message, duration }), [show]);
  const loading = useCallback((title: string, message?: string, duration?: number) => show({ kind: 'loading', title, message, duration: 0 }), [show]);

  return { toasts, show, dismiss, success, error, info, loading };
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toasts, show, dismiss, success, error, info, loading } = useToast();
  return <>{children}</>;
};

export type { ToastItem, ToastKind };
export { useToast as default };
