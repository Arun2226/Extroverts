import { useEffect, useRef } from 'react';
import { cx } from '../lib/cx.js';

/**
 * Six single-character boxes behaving as one control.
 *
 * The app renders six dots over hairlines: you can't tell which digit you're
 * editing, there's no paste support and no feedback on failure. This version
 * adds auto-advance, backspace-to-previous, arrow keys, whole-code paste,
 * select-on-focus, and a shake + red state when verification fails.
 *
 * Contract: `value` is a fixed-length string where a space means "empty",
 * so gaps in the middle survive a round trip.
 */
export function OtpInput({
  value,
  onChange,
  onComplete,
  status = 'idle', // idle | error | success
  disabled = false,
  length = 6,
  shakeKey = 0, // bump to replay the shake
}) {
  const refs = useRef([]);
  const chars = Array.from({ length }, (_, i) => {
    const c = value[i];
    return c && c !== ' ' ? c : '';
  });

  useEffect(() => {
    if (status === 'error') refs.current[0]?.focus();
  }, [status, shakeKey]);

  const emit = (arr) => {
    onChange(arr.map((c) => c || ' ').join(''));
    return arr.filter(Boolean).length === length ? arr.join('') : '';
  };

  const handleInput = (i) => (e) => {
    const char = e.target.value.replace(/\D/g, '').slice(-1);
    const arr = [...chars];
    arr[i] = char;
    const complete = emit(arr);
    if (char && i < length - 1) refs.current[i + 1]?.focus();
    if (complete) onComplete?.(complete);
  };

  const handleKey = (i) => (e) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const arr = [...chars];
      if (arr[i]) {
        arr[i] = '';
        emit(arr);
      } else if (i > 0) {
        arr[i - 1] = '';
        emit(arr);
        refs.current[i - 1]?.focus();
      }
      return;
    }
    if (e.key === 'ArrowLeft' && i > 0) {
      e.preventDefault();
      refs.current[i - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && i < length - 1) {
      e.preventDefault();
      refs.current[i + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    const arr = Array.from({ length }, (_, i) => pasted[i] || '');
    const complete = emit(arr);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
    if (complete) onComplete?.(complete);
  };

  const bad = status === 'error';
  const good = status === 'success';

  return (
    // key replays the shake — it only changes when an attempt fails, so typing
    // never remounts (and never steals focus).
    <div key={shakeKey} role="group" aria-label={`${length} digit code`} className={cx('flex justify-between gap-2.5', bad && 'animate-shake')}>
      {chars.map((c, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          disabled={disabled}
          aria-label={`Digit ${i + 1}`}
          value={c}
          onChange={handleInput(i)}
          onKeyDown={handleKey(i)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={cx(
            'h-otp min-w-0 flex-1 appearance-none rounded-xl border-[1.5px] text-center text-[26px] font-semibold tabular-nums text-white',
            'transition-[border-color,background-color,box-shadow] duration-150',
            'focus:border-white focus:bg-white/[.08] focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,255,255,.09)]',
            bad
              ? 'border-danger bg-danger/[.08]'
              : good
              ? 'border-ok bg-ok/[.09]'
              : cx('bg-white/[.035]', c ? 'border-white/70' : 'border-white/30')
          )}
        />
      ))}
    </div>
  );
}
