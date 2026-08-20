import { useState } from 'react';
import { Button, Mark } from '../components/Primitives.jsx';
import { AccountSheet } from '../sheets/AccountSheet.jsx';
import { Bell, Calendar, Chat, Clock, Gem, Home, Person, Pin, Plus, VipTag } from '../components/Icon.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const CELL = 'flex flex-1 items-center justify-between gap-2.5 px-4 py-3.5 text-base';

/**
 * The landing surface. Browsable as a guest; JOIN is the gate that pushes an
 * anonymous visitor into the signup wizard.
 */
export function Feed() {
  const { go, data } = useSignup();
  const toast = useToast();
  const [gate, setGate] = useState(false);
  const [busy, setBusy] = useState(false);

  const signedIn = Boolean(data.emailVerified && data.username);

  async function join() {
    if (signedIn) {
      toast.success('You’re on the list', 'See you at Hard Rock Cafe.');
      return;
    }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 700));
    setBusy(false);
    setGate(true);
  }

  return (
    <section aria-label="Events" className="fixed inset-0 flex flex-col overflow-y-auto bg-ink animate-paneIn">
      <div className="mx-auto flex min-h-screen-d w-full max-w-[520px] flex-[1_0_auto] flex-col px-5 pb-safe-bottom pt-safe-top">
        {/* header */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <Mark size="sm" className="!text-[34px]" />
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-white px-4 py-2 text-[15px] font-semibold">
              <VipTag />
              <b>{signedIn ? 3 : 0}</b>
            </span>
            <button aria-label="Notifications" className="p-1 leading-none opacity-95 hover:opacity-100">
              <Bell />
            </button>
            <button aria-label="Messages" className="p-1 leading-none opacity-95 hover:opacity-100">
              <Chat />
            </button>
          </div>
        </div>

        {/* club status */}
        <p className="mb-2 text-[14.5px] uppercase tracking-[.03em] text-white/90">Your club</p>
        <div className="overflow-hidden rounded-[10px] border-[1.5px] border-white">
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[19px] font-semibold">
              {signedIn ? 'Bronze Club Member' : 'Silver Club Member'}
            </span>
            <Gem tone={signedIn ? 'bronze' : 'silver'} />
          </div>
          <div className="h-[11px] border-t-[1.5px] border-white bg-[#0A0A0A]">
            <i className="block h-full bg-white" style={{ width: signedIn ? '8%' : '68%' }} />
          </div>
        </div>

        <div className="my-3 mb-5 flex items-center gap-3">
          <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-gold-dot text-sm">★</span>
          <span className="text-[15px] font-semibold uppercase tracking-[.02em]">
            {signedIn ? `You have ${data.hvts} Honorary Vibe Tokens!` : '20 HVTs to golden club'}
          </span>
        </div>

        {/* event card */}
        <article className="overflow-hidden rounded-xl border border-white/[.07] bg-surface-card">
          <div className="bg-ink px-[22px] pb-[78px] pt-[26px] text-[15px] font-extrabold uppercase leading-[1.42] [mask-image:linear-gradient(to_bottom,transparent_0,#000_12%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0,#000_12%)]">
            is a must—treat others how you'd want to be treated. Everyone here is looking for reasons to{' '}
            <span className="text-brand">party</span>, so bring your best vibe and expect the same from others. Let's
            party responsibly and make every experience a great one!
          </div>

          <div className="px-5 pb-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="m-0 text-3xl font-bold leading-[1.1]">Cafe</h3>
                <p className="mt-1 text-[15px] text-white/70">Private party</p>
              </div>
              <Gem />
            </div>

            <p className="mt-3.5 text-[15px] text-white/50">Jsjsjsj</p>

            <div className="my-3.5 mb-4 flex items-center justify-between gap-3">
              <span className="text-[17px] font-bold">@chetan</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold-pill px-[18px] py-2 text-[15px] font-bold text-[#111]">
                ☕ Coffee Break
              </span>
            </div>

            <div className="overflow-hidden rounded-lg border border-white/20">
              <div className="flex">
                <div className={CELL}>
                  <span>9:49 PM</span>
                  <Clock />
                </div>
                <div className={`${CELL} border-l border-white/20`}>
                  <span>12/09/26</span>
                  <Calendar />
                </div>
              </div>
              <div className="flex border-t border-white/20">
                <div className={CELL}>
                  <span>
                    Hard Rock Cafe Bengaluru,
                    <br />
                    40, St Mark's Rd, Shanthala Naga…
                  </span>
                  <span className="shrink-0">
                    <Pin />
                  </span>
                </div>
              </div>
            </div>

            <Button onClick={join} loading={busy} className="mt-4">
              {signedIn ? 'View flyer' : 'Join'}
            </Button>
          </div>
        </article>

        {signedIn && (
          <nav className="mt-[18px] flex items-center justify-around border-t border-white/[.12] pb-safe-nav pt-3.5">
            {[
              [<Home key="h" />, 'Home', true],
              [<Chat key="c" size={26} />, 'Chat', false],
              [<Plus key="p" />, 'Create', false],
              [<Person key="u" />, 'Profile', false],
            ].map(([icon, label, on]) => (
              <button
                key={label}
                aria-label={label}
                className={`px-[18px] py-2 ${on ? 'opacity-100' : 'opacity-55 hover:opacity-80'}`}
              >
                {icon}
              </button>
            ))}
          </nav>
        )}
      </div>

      <AccountSheet
        open={gate}
        onClose={() => setGate(false)}
        onStart={() => {
          setGate(false);
          setTimeout(() => go('email'), 200);
        }}
      />
    </section>
  );
}
