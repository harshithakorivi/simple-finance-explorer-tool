import React, { useEffect, useState } from 'react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastMsg {
  id: number;
  msg: string;
  type: ToastType;
}

let _show: ((msg: string, type?: ToastType) => void) | null = null;

export function showToast(msg: string, type: ToastType = 'info') {
  _show?.(msg, type);
}

export function Toast() {
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  let counter = 0;

  useEffect(() => {
    _show = (msg, type = 'info') => {
      const id = ++counter;
      setToasts(prev => [...prev, { id, msg, type }]);
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 2800);
    };
    return () => { _show = null; };
  }, []);

  const colors: Record<ToastType, string> = {
    success: 'text-emerald-400 border-emerald-500/40',
    error: 'text-rose-400 border-rose-500/40',
    info: 'text-violet-400 border-violet-500/40',
  };
  const dots: Record<ToastType, string> = {
    success: 'bg-emerald-400',
    error: 'bg-rose-400',
    info: 'bg-violet-400',
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium
            bg-slate-900/90 backdrop-blur-xl border ${colors[t.type]}
            shadow-xl animate-slide-up`}
          style={{ minWidth: 200 }}
        >
          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dots[t.type]}`} />
          <span className="text-white/90">{t.msg}</span>
        </div>
      ))}
    </div>
  );
}
