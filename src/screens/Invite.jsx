import { useState } from 'react';
import {
  Actions,
  BrandRail,
  Button,
  DemoHint,
  FieldOk,
  Help,
  Screen,
  ScreenHeader,
  Steps,
  TextField,
} from '../components/Primitives.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { api, ApiError } from '../lib/api.js';
import { validateInvite } from '../lib/validators.js';

const LINES = [
  ['Kindness = good ', 'hair', ' day'],
  ['Sip in? ', 'Chip', ' in.'],
  ['Ghosting is for ', 'Halloween', '.'],
  ['Outfits loud, ', 'intentions', ' clear.'],
  ['Joining? Free. Hosting? ', 'Also', ' free.'],
  ['Earlly is ', 'iconic', '.'],
  ['Yes. ', 'Spelling', ' mistake.'],
];

export function Invite() {
  const { data, set, go, goBackTo } = useSignup();
  const toast = useToast();
  const [value, setValue] = useState(data.invite);
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const [busy, setBusy] = useState(false);

  async function signUp() {
    const local = validateInvite(value);
    if (local) {
      setError(local);
      return;
    }

    // Defensive: someone could reach this screen with a gap behind them.
    const missing = [];
    if (!data.emailVerified) missing.push('email');
    if (!data.username) missing.push('username');
    if (!data.name) missing.push('name');
    if (data.age == null) missing.push('age');
    if (!data.pronouns.length) missing.push('pronouns');
    if (missing.length) {
      toast.error('Something is missing', `Go back and fill in: ${missing.join(', ')}.`, 5200);
      return;
    }

    setBusy(true);
    setError('');
    try {
      const res = await api.signUp({ invite: value.trim() });
      set({ invite: value.trim(), hvts: res.hvts });
      if (value.trim()) setOk(`Code applied — +${res.hvts} HVTs`);
      go('success');
    } catch (e) {
      if (!(e instanceof ApiError)) throw e;
      setError(e.message);
      if (e.code === 'server_error') {
        toast.error('Sign up failed', 'Something went wrong on our end. Nothing was lost — hit Sign up again.', 6000);
      } else {
        toast.error('Invalid invite code', 'Fix it or clear the field to continue without one.', 5200);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen
      label="Invite code"
      rail={
        <BrandRail kicker="Getting ready">
          Last one.
          <br />
          <em>Then we party.</em>
        </BrandRail>
      }
    >
      <ScreenHeader />
      <Steps current={5} />

      <p className="mb-[30px] mt-1.5 text-[clamp(17px,4.6vw,21px)] font-extrabold uppercase leading-[1.5]">
        {LINES.map(([a, accent, b]) => (
          <span key={accent}>
            {a}
            <span className="text-brand">{accent}</span>
            {b}
            <br />
          </span>
        ))}
      </p>

      <TextField
        id="invite"
        label={
          <>
            Enter invite code <span className="normal-case text-white/45">(optional)</span>
          </>
        }
        maxLength={10}
        autoComplete="off"
        spellCheck={false}
        className="uppercase tracking-[.08em]"
        value={value}
        error={error}
        onChange={(e) => {
          setValue(
            e.target.value
              .toUpperCase()
              .replace(/[^A-Z0-9]/g, '')
              .slice(0, 10)
          );
          setError('');
          setOk('');
        }}
        onKeyDown={(e) => e.key === 'Enter' && !busy && signUp()}
      />
      <FieldOk>{ok}</FieldOk>
      <Help>Enter invite code and get up to +30 HVTs!</Help>

      <DemoHint>
        Demo — <code>EXTRO30</code> works. <code>FAILME</code> forces a server error.
      </DemoHint>

      <Actions>
        <Button onClick={signUp} loading={busy}>
          Sign up
        </Button>
        <Button variant="ghost" onClick={() => goBackTo('pronouns')} disabled={busy}>
          Back
        </Button>
      </Actions>
    </Screen>
  );
}
