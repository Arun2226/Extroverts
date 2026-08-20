import { useEffect, useMemo, useRef } from 'react';
import { Button } from '../components/Primitives.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const COLOURS = ['#FF3A12', '#FFC01E', '#A855F7', '#00D8E6', '#17DE7C', '#FF2E6E', '#FFFFFF'];

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        left: `${Math.random() * 100}vw`,
        background: COLOURS[i % COLOURS.length],
        animation: `fall ${2.2 + Math.random() * 1.8}s linear ${Math.random() * 0.7}s forwards`,
        opacity: 0.65 + Math.random() * 0.35,
      })),
    []
  );
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {pieces.map((s, i) => (
        <i key={i} style={s} className="absolute h-2 w-2 rounded-sm" />
      ))}
    </div>
  );
}

export function Success() {
  const { data, go, reset } = useSignup();
  const toast = useToast();
  const announced = useRef(false);

  useEffect(() => {
    if (announced.current) return; // StrictMode runs effects twice in dev
    announced.current = true;
    toast.success('Profile created', `Welcome to Extroverts, @${data.username}.`, 5200);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows = [
    ['Username', `@${data.username}`],
    ['Name', data.name],
    ['Email', data.email],
    ['Age', `${data.age} years`],
    ['Pronouns', data.pronouns.join(' / ')],
    ['Location', data.location || 'Not shared'],
    ['Newsletter', data.newsletter ? 'Subscribed' : 'No thanks'],
    ['Starting HVTs', String(data.hvts)],
  ];

  return (
    <section aria-label="You're in" className="fixed inset-0 flex flex-col overflow-y-auto animate-paneIn">
      <Confetti />
      <div className="mx-auto flex min-h-screen-d w-full max-w-[520px] flex-[1_0_auto] flex-col justify-center px-6 pb-safe-bottom pt-safe-top text-center">
        <div className="mx-auto mb-[26px] grid h-[104px] w-[104px] animate-pop place-items-center rounded-full border-2 border-ok bg-ok/[.12]">
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#25D07A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 12.5l5 5 10-11" />
          </svg>
        </div>

        <h2 className="mb-3 text-[clamp(28px,7.6vw,36px)] font-extrabold uppercase leading-[1.15]">
          You're <span className="text-brand">in</span>, {data.name.split(' ')[0]}!
        </h2>
        <p className="mb-7 text-base leading-[1.6] text-white/60">
          Your profile is live. Bronze Club Member — go earn some Honorary Vibe Tokens.
        </p>

        <div className="mb-[26px] rounded-xl border border-white/[.16] bg-white/[.025] px-[18px] py-1.5 text-left">
          {rows.map(([k, v], i) => (
            <div key={k} className={`flex justify-between gap-4 py-[13px] text-[15px] ${i ? 'border-t border-white/10' : ''}`}>
              <span className="shrink-0 text-white/60">{k}</span>
              <span className="break-words text-right font-semibold">{v}</span>
            </div>
          ))}
        </div>

        <Button onClick={() => go('feed')}>Enter the party</Button>
        <Button variant="ghost" onClick={reset} className="mt-3">
          Start over
        </Button>
      </div>
    </section>
  );
}
