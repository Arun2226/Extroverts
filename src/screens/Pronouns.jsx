import { useState } from 'react';
import { Actions, BrandRail, Button, H1, Help, Screen, ScreenHeader, Steps, TextField } from '../components/Primitives.jsx';
import { PronounSheet } from '../sheets/PronounSheet.jsx';
import { Chevron, X } from '../components/Icon.jsx';
import { useSignup } from '../context/SignupContext.jsx';

export function Pronouns() {
  const { data, set, go, goBackTo } = useSignup();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  function remove(p) {
    const next = data.pronouns.filter((x) => x !== p);
    set({ pronouns: next });
    if (!next.length) setError('Select at least one pronoun.');
  }

  return (
    <Screen
      label="Your pronouns"
      rail={
        <BrandRail kicker="Getting ready">
          However feels
          <br />
          <em>right</em>.
        </BrandRail>
      }
    >
      <ScreenHeader />
      <Steps current={4} />
      <H1>Which pronouns feel right for you?</H1>

      <TextField
        id="pronouns"
        label="Pronouns"
        readOnly
        placeholder="Tap to select"
        value={data.pronouns.join(' / ')}
        error={error}
        affix={<span className="text-white/55"><Chevron /></span>}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      />

      {data.pronouns.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {data.pronouns.map((p) => (
            <span
              key={p}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-3.5 pr-2 text-sm"
            >
              <span>{p}</span>
              <button
                onClick={() => remove(p)}
                aria-label={`Remove ${p}`}
                className="rounded-full p-0.5 leading-none opacity-70 hover:bg-white/[.16] hover:opacity-100"
              >
                <X size={14} strokeWidth={2.4} />
              </button>
            </span>
          ))}
        </div>
      )}

      <Help>Select the pronouns that feel right for you.</Help>

      <Actions>
        <Button
          onClick={() => (data.pronouns.length ? go('invite') : setError('Select at least one pronoun.'))}
          disabled={!data.pronouns.length}
        >
          Next
        </Button>
        <Button variant="ghost" onClick={() => goBackTo('age')}>
          Back
        </Button>
      </Actions>

      <PronounSheet
        open={open}
        onClose={() => setOpen(false)}
        selected={data.pronouns}
        onConfirm={(list) => {
          set({ pronouns: list });
          setError('');
          setOpen(false);
        }}
      />
    </Screen>
  );
}
