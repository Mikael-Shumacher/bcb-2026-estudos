import React, { createContext, useContext, useCallback, useEffect, useRef, useState } from 'react';
import type { ToastItem, ToastKind } from './Toast';

interface ToastContextType {
  toasts: ToastItem[];
  show: (params: { kind?: ToastKind; title: string; message?: string; duration?: number }) => string;
  dismiss: (id: string) => void;
  success: (title: string, message?: string, duration?: number) => string;
  error: (title: string, message?: string, duration?: number) => string;
  info: (title: string, message?: string, duration?: number) => string;
  loading: (title: string, message?: string, duration?: number) => string;
}

const ToastContext = createContext<ToastContextType | null>(null);

/** Teto da pilha: rajada de ações não pode cobrir a tela (320px) com
 *  toasts empilhados; os mais antigos saem primeiro. */
export const MAX_VISIBLE_TOASTS = 4;

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef(new Map<string, number>());

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const show = useCallback(
    ({ kind = 'info', title, message, duration = 5000 }: { kind?: ToastKind; title: string; message?: string; duration?: number }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => {
        const next = [...prev, { id, kind, title, message: message ?? '', duration }];
        // Descarta os excedentes junto com seus timers (sem vazar timeout).
        for (const dropped of next.slice(0, Math.max(0, next.length - MAX_VISIBLE_TOASTS))) {
          const timer = timersRef.current.get(dropped.id);
          if (timer !== undefined) {
            window.clearTimeout(timer);
            timersRef.current.delete(dropped.id);
          }
        }
        return next.slice(-MAX_VISIBLE_TOASTS);
      });
      if (duration > 0) {
        timersRef.current.set(id, window.setTimeout(() => dismiss(id), duration));
      }
      return id;
    },
    [dismiss]
  );

  const success = useCallback((title: string, message?: string, duration?: number) => show({ kind: 'success', title, message, duration }), [show]);
  const error = useCallback((title: string, message?: string, duration?: number) => show({ kind: 'error', title, message, duration }), [show]);
  const info = useCallback((title: string, message?: string, duration?: number) => show({ kind: 'info', title, message, duration }), [show]);
  const loading = useCallback((title: string, message?: string, _duration?: number) => show({ kind: 'loading', title, message, duration: 0 }), [show]);

  return (
    <ToastContext.Provider value={{ toasts, show, dismiss, success, error, info, loading }}>
      {children}
    </ToastContext.Provider>
  );
};

export const useAppToast = (): ToastContextType => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useAppToast must be used within a ToastProvider');
  return ctx;
};

export type { ToastItem, ToastKind };
