import { useEffect, useRef, useState } from 'react';
import { Button, INPUT_CLASS } from '../components/Primitives.jsx';
import { Sheet } from '../components/Sheet.jsx';
import { cx } from '../lib/cx.js';
import { validateDob } from '../lib/validators.js';

const EMPTY = { d: '', m: '', y: '' };

/**
 * The app asks for an age but collects a date of birth, and never checks the
 * result — a 12-year-old walks straight through. This sheet computes the age
 * live and blocks anything under 18.
 */
export function DobSheet({ open, onClose, initial, onConfirm }) {
  const [dob, setDob] = useState(initial || EMPTY);
  const refs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    if (open) setDob(initial || EMPTY);
  }, [open, initial]);

  const { age, error, pending } = validateDob(dob);
  const valid = !pending && !error && age != null;

  const field = (key, i, max, label, placeholder) => (
    <div className="flex-1">
      <p className="mb-[7px] text-center text-[11px] uppercase tracking-[.14em] text-white/45">{label}</p>
      <input
        ref={refs[i]}
        id={`dob${key.toUpperCase()}`}
        inputMode="numeric"
        maxLength={max}
        placeholder={placeholder}
        aria-label={label}
        value={dob[key]}
        onChange={(e) => {
          const v = e.target.value.replace(/\D/g, '').slice(0, max);
          setDob((s) => ({ ...s, [key]: v }));
          if (v.length >= max && i < 2) refs[i + 1].current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Backspace' && !dob[key] && i > 0) refs[i - 1].current?.focus();
          if (e.key === 'Enter' && valid) onConfirm({ ...dob, age });
        }}
        className={cx(INPUT_CLASS, 'px-1.5 text-center tracking-[.04em] tabular-nums')}
      />
    </div>
  );

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Date of birth"
      labelledBy="dob-title"
      actions={
        <Button onClick={() => onConfirm({ ...dob, age })} disabled={!valid}>
          Proceed
        </Button>
      }
    >
      <div className="flex gap-3">
        {field('d', 0, 2, 'Day', 'DD')}
        {field('m', 1, 2, 'Month', 'MM')}
        {field('y', 2, 4, 'Year', 'YYYY')}
      </div>

      <p
        role="status"
        className={cx('mt-4 min-h-[22px] text-center text-[14.5px]', error ? 'text-danger' : 'text-white/60')}
      >
        {pending ? (
          'Enter your date of birth.'
        ) : error ? (
          error
        ) : (
          <>
            You’ll show up as <b className="font-semibold text-white">{age}</b> years old.
          </>
        )}
      </p>
    </Sheet>
  );
}
