import { useEffect, useRef } from 'react';
import { cx } from '../lib/cx.js';
import { X } from './Icon.jsx';

/**
 * Bottom sheet on phones; centred modal from the `sheet` breakpoint (700px) up.
 * Handles scrim click, Escape, body scroll lock, focus trap and focus restore.
 */
export function Sheet({ open, onClose, title, subtitle, children, actions, className, labelledBy }) {
  const ref = useRef(null);
  const lastFocus = useRef(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      document.body.style.overflow = 'hidden';
      const t = setTimeout(() => {
        ref.current?.querySelector('input, button:not([data-sheet-close])')?.focus({ preventScroll: true });
      }, 300);
      mounted.current = true;
      return () => clearTimeout(t);
    }
    document.body.style.overflow = '';
    if (mounted.current) lastFocus.current?.focus?.({ preventScroll: true });
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !ref.current) return;
      const items = Array.from(
        ref.current.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])')
      ).filter((n) => !n.disabled && n.offsetParent !== null);
      if (!items.length) return;
      const [first] = items;
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      {/* scrim */}
      <div
        onClick={onClose}
        className={cx(
          'fixed inset-0 z-[80] bg-black/[.66] backdrop-blur-[3px] transition-opacity duration-[280ms] ease-soft',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
      />

      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-hidden={!open}
        hidden={!open}
        className={cx(
          // phone: slides up from the bottom edge
          'fixed inset-x-0 bottom-0 z-[81] max-h-sheet overflow-y-auto rounded-t-sheet bg-surface-raised',
          'px-6 pb-safe-sheet pt-3 shadow-sheet transition-transform duration-[340ms] ease-soft',
          // tablet/desktop: centred card
          'sheet:inset-x-auto sheet:bottom-auto sheet:left-1/2 sheet:top-1/2 sheet:w-[min(480px,92vw)]',
          'sheet:rounded-sheet sheet:pb-[26px] sheet:transition-[transform,opacity] sheet:duration-300',
          open
            ? 'translate-y-0 sheet:-translate-x-1/2 sheet:-translate-y-1/2 sheet:scale-100 sheet:opacity-100'
            : 'translate-y-[102%] sheet:-translate-x-1/2 sheet:-translate-y-[46%] sheet:scale-[.97] sheet:opacity-0',
          className
        )}
      >
        {/* grab handle — phone only */}
        <div className="mx-auto mb-4 h-[5px] w-[52px] rounded-full bg-white/[.34] sheet:hidden" />

        {title && (
          <div className="mb-1.5 flex items-start justify-between gap-3.5">
            <div>
              <h3 id={labelledBy} className="m-0 text-[26px] font-bold uppercase tracking-[-.01em]">
                {title}
              </h3>
              {subtitle && <p className="mt-1.5 text-[15px] text-white/60">{subtitle}</p>}
            </div>
            <button
              data-sheet-close
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 leading-none opacity-85 hover:opacity-100"
            >
              <X />
            </button>
          </div>
        )}

        {children && <div className="mt-[18px]">{children}</div>}
        {actions && <div className="mt-[22px] flex flex-col gap-3">{actions}</div>}
      </div>
    </>
  );
}
