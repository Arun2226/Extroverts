import { useState } from 'react';
import { Actions, BrandRail, Button, Checkbox, H1, Mark, Screen, TextField } from '../components/Primitives.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { api, ApiError } from '../lib/api.js';
import { validateEmail } from '../lib/validators.js';

export function Email() {
  const { data, set, go, goBackTo } = useSignup();
  const toast = useToast();
  const [value, setValue] = useState(data.email);
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const canSubmit = !validateEmail(value) && !busy;

  async function submit() {
    setTouched(true);
    const err = validateEmail(value);
    if (err) {
      setError(err);
      return;
    }
    const clean = value.trim().toLowerCase();

    // Already verified this exact address — don't make them redo the OTP.
    if (data.emailVerified && data.verifiedEmail === clean) {
      toast.info('Already verified', 'Skipping straight to your profile.');
      go('username');
      return;
    }

    setBusy(true);
    try {
      await api.sendOtp(clean);
      set({ email: clean });
      toast.success('Code sent', `Check ${clean} for a 6-digit code.`);
      go('otp');
    } catch (e) {
      if (!(e instanceof ApiError)) throw e;
      setError(e.message);
      toast.error('Could not send code', 'Our mail service rejected that address. Try another one.', 5200);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen
      label="Enter your email"
      rail={
        <BrandRail kicker="Step 1">
          Let's get you <em>in</em>.
        </BrandRail>
      }
    >
      <div className="mb-10">
        <Mark size="sm" />
      </div>

      <H1>Enter your email</H1>

      <TextField
        id="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="Email"
        maxLength={254}
        spellCheck={false}
        value={value}
        error={error}
        onChange={(e) => {
          setValue(e.target.value);
          setError(touched ? validateEmail(e.target.value) : '');
        }}
        onBlur={() => {
          setTouched(true);
          if (value.trim()) setError(validateEmail(value));
        }}
        onKeyDown={(e) => e.key === 'Enter' && canSubmit && submit()}
      />

      <Actions top>
        <Button onClick={submit} disabled={!canSubmit} loading={busy}>
          Proceed
        </Button>
      </Actions>

      <Checkbox id="news" checked={data.newsletter} onChange={(v) => set({ newsletter: v })}>
        I'd like to subscribe to your newsletter
      </Checkbox>

      <Actions>
        <Button variant="ghost" onClick={() => goBackTo('feed')}>
          Back
        </Button>
      </Actions>
    </Screen>
  );
}
