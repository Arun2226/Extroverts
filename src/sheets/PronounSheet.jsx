import { useEffect, useState } from 'react';
import { Button } from '../components/Primitives.jsx';
import { Sheet } from '../components/Sheet.jsx';
import { cx } from '../lib/cx.js';
import { useToast } from '../context/ToastContext.jsx';

export const PRONOUNS = ['he', 'him', 'his', 'she', 'her', 'hers', 'they', 'them', 'theirs', 'ze', 'zir', 'zirs'];
const MAX = 3;

export function PronounSheet({ open, onClose, selected, onConfirm }) {
  const toast = useToast();
  const [draft, setDraft] = useState(selected);

  useEffect(() => {
    if (open) setDraft(selected);
  }, [open, selected]);

  function toggle(p) {
    setDraft((cur) => {
      if (cur.includes(p)) return cur.filter((x) => x !== p);
      if (cur.length >= MAX) {
        toast.info(`Up to ${MAX} pronouns`, 'Uncheck one to pick a different set.', 3200);
        return cur;
      }
      return [...cur, p];
    });
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Select pronouns"
      subtitle={draft.length ? `${draft.length} of ${MAX} selected` : `Select up to ${MAX}`}
      labelledBy="pronoun-title"
      actions={
        <Button
          onClick={() =>
            draft.length
              ? onConfirm(draft)
              : toast.error('Pick at least one', 'Choose the pronouns that feel right for you.')
          }
        >
          Done
        </Button>
      }
    >
      <div className="-mx-1.5 mt-1 flex max-h-[46vh] flex-col overflow-y-auto">
        {PRONOUNS.map((p) => {
          const on = draft.includes(p);
          const locked = !on && draft.length >= MAX;
          return (
            <label
              key={p}
              className={cx(
                'group flex select-none items-center gap-4 rounded-[10px] px-1.5 py-[13px]',
                locked ? 'cursor-not-allowed opacity-40' : 'cursor-pointer hover:bg-white/5'
              )}
            >
              <input
                type="checkbox"
                value={p}
                checked={on}
                onChange={() => toggle(p)}
                className="peer sr-only"
              />
              <span
                className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] border-[1.5px] border-white/30
                           transition-colors peer-checked:border-white peer-checked:bg-white
                           peer-checked:[&>svg]:scale-100 peer-checked:[&>svg]:opacity-100
                           peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-brand"
              >
                <svg
                  width="17"
                  height="17"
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
              <span className="text-lg font-medium">{p}</span>
            </label>
          );
        })}
      </div>
    </Sheet>
  );
}
