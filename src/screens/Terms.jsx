import { useState } from 'react';
import { BrandRail, Button, LinkButton, Mark, Screen } from '../components/Primitives.jsx';
import { LegalSheet } from '../sheets/LegalSheet.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { api } from '../lib/api.js';

export function Terms() {
  const { go, set } = useSignup();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [legal, setLegal] = useState(false);

  async function accept() {
    setBusy(true);
    try {
      await api.acceptTerms();
      set({ acceptedTerms: true });
      toast.success('House rules accepted', 'Welcome aboard.');
      go('location');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen
      label="Terms and conditions"
      rail={
        <BrandRail kicker="An app only for">
          Extroverts.
          <br />
          <em>House rules first.</em>
        </BrandRail>
      }
    >
      <div>
        <Mark size="sm" />
      </div>

      <p className="mt-2 text-[clamp(20px,5.4vw,25px)] font-extrabold uppercase leading-[1.32] tracking-[-.005em]">
        By using this app, you're agreeing to keep things fun, safe, and respectful… and also agreeing to our terms and
        conditions. Politeness is a must—treat others how you'd want to be treated. Everyone here is looking for reasons
        to <span className="text-brand">party</span>, so bring your best vibe and expect the same from others. Let's
        party responsibly and make every experience a great one!
      </p>

      <div className="mt-auto pt-[34px]">
        <p className="mb-4 text-[15px] text-white/60">
          To proceed, accept <LinkButton onClick={() => setLegal(true)}>Terms and Conditions</LinkButton>
        </p>
        <Button onClick={accept} loading={busy}>
          Accept
        </Button>
      </div>

      <LegalSheet open={legal} onClose={() => setLegal(false)} />
    </Screen>
  );
}
