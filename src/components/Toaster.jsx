import { cx } from '../lib/cx.js';
import { useToast } from '../context/ToastContext.jsx';
import { CircleTick, Info, Warn, X } from './Icon.jsx';

const GLYPH = {
  error: <Warn size={19} />,
  success: <CircleTick />,
  info: <Info />,
};

const ACCENT = {
  error: 'border-l-danger [&_.toast-glyph]:text-danger',
  success: 'border-l-ok [&_.toast-glyph]:text-ok',
  info: 'border-l-brand [&_.toast-glyph]:text-brand',
};

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-0 z-[120] flex flex-col items-center gap-2.5 px-3.5 top-[calc(12px+env(safe-area-inset-top))]"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cx(
            'pointer-events-auto flex w-full max-w-[440px] items-start gap-3 rounded-xl',
            'border border-white/[.12] border-l-4 bg-surface-toast px-4 py-3.5 shadow-toast',
            ACCENT[t.type],
            t.out ? 'animate-toastOut' : 'animate-toastIn'
          )}
        >
          <span className="toast-glyph mt-px shrink-0">{GLYPH[t.type]}</span>
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[14.5px] font-semibold">{t.title}</p>
            {t.detail && <p className="mt-[3px] text-[13.5px] leading-[1.45] text-white/60">{t.detail}</p>}
          </div>
          <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="p-0.5 leading-none opacity-55 hover:opacity-100">
            <X size={16} strokeWidth={2} />
          </button>
        </div>
      ))}
    </div>
  );
}
