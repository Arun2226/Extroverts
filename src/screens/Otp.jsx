import { useCallback, useEffect, useRef, useState } from 'react';
import { Actions, BrandRail, Button, DemoHint, FieldError, Mark, Screen } from '../components/Primitives.jsx';
import { OtpInput } from '../components/OtpInput.jsx';
import { Info } from '../components/Icon.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { api, ApiError, MAX_OTP_ATTEMPTS } from '../lib/api.js';

const RESEND_SECONDS = 30;
const EMPTY = '      '; // six spaces = six empty boxes

export function Otp() {
  const { data, set, go, goBackTo } = useSignup();
  const toast = useToast();

  const [code, setCode] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const [left, setLeft] = useState(RESEND_SECONDS);
  const timer = useRef(null);

  const clean = code.replace(/ /g, '');
  const complete = clean.length === 6;

  const startCountdown = useCallback(() => {
    clearInterval(timer.current);
    setLeft(RESEND_SECONDS);
    timer.current = setInterval(() => {
      setLeft((n) => {
        if (n <= 1) {
          clearInterval(timer.current);
          return 0;
        }
        return n - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    startCountdown();
    return () => clearInterval(timer.current);
  }, [startCountdown]);

  const verify = useCallback(
    async (candidate) => {
      const submitted = candidate ?? clean;
      if (locked || busy) return;
      if (submitted.length !== 6) {
        setError('Enter all 6 digits.');
        return;
      }

      setBusy(true);
      setError('');
      try {
        await api.verifyOtp(submitted);
        setStatus('success');
        set({ emailVerified: true, verifiedEmail: data.email });
        clearInterval(timer.current);
        toast.success('Email verified', 'Let’s build your profile.');
        setTimeout(() => go('username'), 500);
      } catch (e) {
        if (!(e instanceof ApiError)) throw e;
        const used = attempts + 1;
        const remaining = MAX_OTP_ATTEMPTS - used;
        setAttempts(used);
        setStatus('error');
        if (remaining <= 0) {
          setLocked(true);
          setError('Too many incorrect attempts. Request a new code to try again.');
          toast.error('Locked for now', 'Tap Resend OTP to get a fresh code.', 6000);
        } else {
          setCode(EMPTY);
          setError(`That code is incorrect. ${remaining} attempt${remaining === 1 ? '' : 's'} left.`);
          toast.error('Incorrect code', `${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`);
        }
      } finally {
        setBusy(false);
      }
    },
    [attempts, busy, clean, data.email, go, locked, set, toast]
  );

  async function resend() {
    setLeft(RESEND_SECONDS);
    await api.sendOtp(data.email);
    setAttempts(0);
    setLocked(false);
    setCode(EMPTY);
    setError('');
    setStatus('idle');
    toast.info('New code sent', `We sent a fresh code to ${data.email}.`);
    startCountdown();
  }

  return (
    <Screen
      label="Verify your email"
      rail={
        <BrandRail kicker="Step 2">
          Prove it's <em>you</em>.
        </BrandRail>
      }
    >
      <div className="mb-[34px] flex justify-center">
        <Mark size="sm" />
      </div>

      <h2 className="mb-5 text-[23px] font-normal uppercase tracking-[.02em]">Enter OTP</h2>

      <OtpInput
        value={code}
        shakeKey={attempts}
        onChange={(v) => {
          setCode(v);
          if (status === 'error') setStatus('idle');
          if (error) setError('');
        }}
        onComplete={verify}
        status={status}
        disabled={locked || busy}
      />

      <FieldError>{error}</FieldError>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2">
        <p className="flex flex-[1_1_210px] items-start gap-2 text-sm leading-[1.5] text-white/60">
          <span className="mt-0.5 shrink-0">
            <Info size={15} />
          </span>
          <span>
            A 6-digit code was sent to <b className="font-medium text-white">{data.email || '—'}</b>
          </span>
        </p>
        <button
          onClick={resend}
          disabled={left > 0}
          className="ml-auto shrink-0 whitespace-nowrap py-1.5 text-[14.5px] font-semibold text-white underline underline-offset-[3px] disabled:tabular-nums disabled:text-white/45 disabled:no-underline"
        >
          {left > 0 ? `Resend in 0:${String(left).padStart(2, '0')}` : 'Resend OTP'}
        </button>
      </div>

      <DemoHint>
        Demo build — no email is really sent. Use <code>123456</code> to verify. Any other code fails.
      </DemoHint>

      <Actions>
        <Button onClick={() => verify()} disabled={!complete || locked} loading={busy}>
          Verify
        </Button>
        <Button variant="ghost" onClick={() => goBackTo('email')}>
          Go back
        </Button>
      </Actions>
    </Screen>
  );
}
