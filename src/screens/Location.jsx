import { useEffect, useState } from 'react';
import { Actions, BrandRail, Button, Help, Mark, Screen } from '../components/Primitives.jsx';
import { PermissionSheet } from '../sheets/PermissionSheet.jsx';
import { Pin } from '../components/Icon.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { api } from '../lib/api.js';

export function Location() {
  const { go, set } = useSignup();
  const toast = useToast();
  const [busy, setBusy] = useState(true);
  const [prompt, setPrompt] = useState(false);
  const [denied, setDenied] = useState(false);
  const [city, setCity] = useState(null);

  // the app opens the OS permission dialog automatically on arrival
  useEffect(() => {
    const t = setTimeout(() => {
      setBusy(false);
      setPrompt(true);
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  async function decide(granted) {
    setPrompt(false);
    setBusy(true);
    try {
      const res = await api.resolveLocation(granted);
      setCity(res.city);
      setDenied(false);
      set({ location: res.city });
      toast.success('Location enabled', `Showing parties near ${res.city.split(',')[0]}.`);
      setTimeout(() => go('feed'), 700);
    } catch {
      // The app sits on "Trying to fetch your location…" forever here.
      setDenied(true);
      set({ location: null });
      toast.error('Location permission denied', 'You can still browse — distances just won’t be sorted.', 5200);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen
      label="Location"
      rail={
        <BrandRail kicker="Nearby">
          Find the <em>parties</em>
          <br />
          around you.
        </BrandRail>
      }
    >
      <div>
        <Mark size="sm" />
      </div>

      <h2 className="mt-[34px] text-[clamp(24px,6.4vw,30px)] font-extrabold uppercase leading-[1.28]">
        {denied ? (
          <>
            We could not get your
            <br />
            <span className="text-brand">location</span>
          </>
        ) : city ? (
          <>
            Found you in
            <br />
            <span className="text-brand">{city.split(',')[0]}</span>
          </>
        ) : (
          <>
            Trying to fetch your
            <br />
            <span className="text-brand ellipsis">location</span>
          </>
        )}
      </h2>

      <div aria-hidden="true" className="relative mx-auto mt-11 grid h-28 w-28 place-items-center">
        <span className="absolute inset-0 rounded-full border-[1.5px] border-brand/50 animate-pingOut" />
        <span className="absolute inset-0 rounded-full border-[1.5px] border-brand/50 animate-pingOut [animation-delay:1.2s]" />
        <span className="text-brand">
          <Pin size={34} />
        </span>
      </div>

      <div className="text-center">
        <Help>
          {denied
            ? 'Without it we will show parties from everywhere instead. You can enable it later in settings.'
            : city
            ? 'Showing parties near you.'
            : 'We use your location to show parties near you.'}
        </Help>
      </div>

      <Actions>
        <Button onClick={() => setPrompt(true)} loading={busy}>
          {denied ? 'Try again' : 'Enable location'}
        </Button>
        {denied && (
          <Button variant="ghost" onClick={() => go('feed')}>
            Continue without location
          </Button>
        )}
      </Actions>

      <PermissionSheet open={prompt} onClose={() => decide(false)} onDecide={decide} />
    </Screen>
  );
}
