import { forwardRef } from 'react';
import { cx } from '../lib/cx.js';
import { Warn, Tick } from './Icon.jsx';

/* ============================================================ brand mark */

const MARK_SIZE = { sm: 'text-[40px]', md: 'text-[52px]', lg: 'text-[78px]' };

export function Mark({ size = 'md', className, style }) {
  return (
    <span
      role="img"
      aria-label="Extroverts"
      style={style}
      className={cx(
        'relative inline-block select-none font-display font-black leading-[.86] tracking-[-.02em]',
        // the dot, set in ems so it tracks the font size
        "after:absolute after:right-[-.16em] after:top-[.02em] after:h-[.19em] after:w-[.19em] after:rounded-full after:bg-current after:content-['']",
        MARK_SIZE[size],
        className
      )}
    >
      E
    </span>
  );
}

/* ================================================== animated backdrop */

export function Blobs({ blur = 'blur-[2px]', className }) {
  return (
    <div
      aria-hidden="true"
      className={cx('absolute -inset-[14%] bg-blobs saturate-[1.12] animate-drift', blur, className)}
    />
  );
}

/* ====================================== desktop brand rail (≥1024px) */

export function BrandRail({ kicker, children }) {
  return (
    <aside
      aria-hidden="true"
      className="relative hidden flex-[1_1_46%] items-end overflow-hidden border-r border-white/10 p-14 lg:flex"
    >
      <div className="absolute inset-0 overflow-hidden">
        <Blobs blur="blur-[50px]" />
      </div>
      <div className="relative z-[2] max-w-[420px]">
        <p className="mb-3.5 text-sm uppercase tracking-[.22em] text-white/60">{kicker}</p>
        <p className="text-[40px] font-extrabold leading-[1.1] tracking-[-.01em] [&_em]:not-italic [&_em]:text-brand">
          {children}
        </p>
      </div>
    </aside>
  );
}

/* ============================================================== screen */

/**
 * Every screen is a fixed, scrollable pane with a centred content column.
 * With a `rail` it becomes the two-pane desktop layout above 1024px.
 */
export function Screen({ label, rail, children, className, colClassName }) {
  return (
    <section
      aria-label={label}
      className={cx(
        'fixed inset-0 flex flex-col overflow-y-auto overscroll-contain animate-paneIn',
        rail && 'lg:flex-row',
        className
      )}
    >
      {rail}
      <div
        className={cx(
          'mx-auto flex min-h-screen-d w-full max-w-[520px] flex-[1_0_auto] flex-col px-6 pb-safe-bottom pt-safe-top',
          rail && 'lg:min-h-screen lg:max-w-[560px] lg:flex-[1_1_54%] lg:justify-center lg:px-14',
          colClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

/* ====================================================== screen header */

export function ScreenHeader({ tag = 'Getting ready' }) {
  return (
    <div className="mb-[34px] flex items-start justify-between gap-4">
      <Mark size="sm" />
      <span className="pt-[9px] text-[17px] font-bold uppercase tracking-[.04em]">{tag}</span>
    </div>
  );
}

/* ========================================= wizard progress indicator */

export function Steps({ current, total = 5 }) {
  return (
    <>
      <div className="mb-[26px] flex gap-1.5" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => {
          const n = i + 1;
          const done = n < current;
          const now = n === current;
          return (
            <span key={n} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/[.16]">
              <span
                className={cx(
                  'block h-full transition-[width] duration-[450ms] ease-soft',
                  done && 'w-full bg-white',
                  now && 'w-full bg-brand',
                  !done && !now && 'w-0'
                )}
              />
            </span>
          );
        })}
      </div>
      <p className="-mt-4 mb-[26px] text-xs uppercase tracking-[.14em] text-white/45">
        Step {current} of {total}
      </p>
    </>
  );
}

/* ============================================================== button */

const BTN_BASE =
  'relative flex h-ctl w-full items-center justify-center gap-2.5 rounded-ctl border-[1.5px] border-transparent ' +
  'text-base font-bold uppercase tracking-[.06em] transition-[transform,opacity,color,background-color,border-color] ' +
  'duration-150 ease-soft active:enabled:scale-[.985] [-webkit-tap-highlight-color:transparent]';

const BTN_VARIANT = {
  primary: 'bg-white text-black hover:enabled:bg-[#ECECEC] disabled:text-[#9A9A9A] disabled:cursor-not-allowed',
  ghost:
    'border-white bg-transparent text-white hover:enabled:bg-white/10 disabled:opacity-45 disabled:cursor-not-allowed',
};

export function Button({ variant = 'primary', loading = false, children, className, ...rest }) {
  return (
    <button
      aria-busy={loading || undefined}
      disabled={rest.disabled || loading}
      className={cx(BTN_BASE, BTN_VARIANT[variant], loading && 'cursor-progress !text-transparent', className)}
      {...rest}
    >
      <span>{children}</span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Spinner dark={variant === 'primary'} />
        </span>
      )}
    </button>
  );
}

export function Spinner({ dark = false, size = 22 }) {
  return (
    <span
      style={{ width: size, height: size }}
      className={cx(
        'inline-block animate-spin rounded-full border-[2.5px]',
        dark ? 'border-black/20 border-t-black' : 'border-white/25 border-t-white'
      )}
    />
  );
}

/* ================================================ actions (bottom stack) */

export function Actions({ children, top = false, className }) {
  return (
    <div className={cx('flex flex-col gap-3', top ? 'mt-[26px]' : 'mt-auto pt-8', className)}>{children}</div>
  );
}

/* ==================================================== field messages */

export function FieldError({ children, id }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="mt-2.5 flex animate-errIn items-start gap-[7px] text-[13.5px] leading-[1.45] text-danger">
      <span className="mt-px shrink-0">
        <Warn />
      </span>
      <span>{children}</span>
    </p>
  );
}

export function FieldOk({ children }) {
  if (!children) return null;
  return (
    <p className="mt-2.5 flex items-center gap-[7px] text-[13.5px] text-ok">
      <span className="shrink-0">
        <Tick />
      </span>
      <span>{children}</span>
    </p>
  );
}

/* =============================================================== input */

export const INPUT_CLASS =
  'h-ctl w-full appearance-none rounded-ctl border border-white/30 bg-transparent px-[18px] text-[17px] text-white ' +
  'transition-[border-color,box-shadow,background-color] duration-150 hover:border-white/50 ' +
  'focus:border-white/85 focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,255,255,.08)] ' +
  'placeholder:text-[16px] placeholder:uppercase placeholder:tracking-[.02em] placeholder:text-white/[.34] ' +
  'aria-[invalid=true]:border-danger aria-[invalid=true]:focus:shadow-[0_0_0_3px_rgba(255,77,91,.16)] ' +
  'read-only:cursor-pointer';

export const TextField = forwardRef(function TextField(
  { label, error, hint, counter, affix, id, className, ...rest },
  ref
) {
  return (
    <>
      {label && (
        <label htmlFor={id} className="mb-2.5 block text-[15px] uppercase tracking-[.02em] text-white/90">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={id}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className={cx(INPUT_CLASS, className)}
          {...rest}
        />
        {affix && (
          <span className="pointer-events-none absolute right-4 top-1/2 flex -translate-y-1/2 items-center">
            {affix}
          </span>
        )}
      </div>
      {counter != null && (
        <p
          className={cx(
            'mt-2 text-right text-xs tabular-nums',
            counter.now >= counter.max ? 'text-danger' : 'text-white/45'
          )}
        >
          {counter.now} / {counter.max}
        </p>
      )}
      <FieldError id={`${id}-err`}>{error}</FieldError>
      {hint && <Help>{hint}</Help>}
    </>
  );
});

export function Help({ children }) {
  return <p className="mt-3 text-[14.5px] leading-[1.55] text-white/60">{children}</p>;
}

/* ============================================================ checkbox */

export function Checkbox({ checked, onChange, children, id }) {
  return (
    <label htmlFor={id} className="group mt-[18px] flex cursor-pointer select-none items-center gap-3.5">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] border-[1.5px] border-white/30
                   transition-colors group-hover:border-white/60
                   peer-checked:border-white peer-checked:bg-white
                   peer-checked:[&>svg]:scale-100 peer-checked:[&>svg]:opacity-100
                   peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-brand"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#000"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="scale-50 opacity-0 transition"
        >
          <path d="M4.5 12.5l5 5 10-11" />
        </svg>
      </span>
      <span className="text-base leading-[1.4]">{children}</span>
    </label>
  );
}

/* ================================================= demo callout box */

export function DemoHint({ children }) {
  return (
    <div className="mt-3.5 rounded-[10px] border border-brand/30 bg-brand/10 px-3.5 py-3 text-[13.5px] leading-[1.5] text-[#E8D5FF] [&_code]:rounded-[5px] [&_code]:bg-white/[.13] [&_code]:px-[7px] [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px]">
      {children}
    </div>
  );
}

/* ==================================================== headings, links */

export function H1({ children, className }) {
  return (
    <h2 className={cx('mb-[26px] text-[clamp(27px,7.2vw,34px)] font-bold leading-[1.24] tracking-[-.01em]', className)}>
      {children}
    </h2>
  );
}

export function LinkButton({ children, ...rest }) {
  return (
    <button
      className="border-0 bg-transparent p-0 font-normal text-white underline underline-offset-[3px] hover:text-brand"
      {...rest}
    >
      {children}
    </button>
  );
}
