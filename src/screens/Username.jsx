import { useEffect, useRef, useState } from 'react';
import {
  Actions,
  BrandRail,
  Button,
  FieldOk,
  H1,
  Help,
  Screen,
  ScreenHeader,
  Spinner,
  Steps,
  TextField,
} from '../components/Primitives.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { api } from '../lib/api.js';
import { validateUsername } from '../lib/validators.js';

export function Username() {
  const { data, set, go, goBackTo } = useSignup();
  const [value, setValue] = useState(data.username);
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');
  const [ok, setOk] = useState(data.usernameAvailable ? `@${data.username} is available` : '');
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState(data.usernameAvailable);
  const debounce = useRef(null);
  const latest = useRef('');

  useEffect(() => () => clearTimeout(debounce.current), []);

  function onChange(e) {
    const next = e.target.value.replace(/\s/g, '');
    setValue(next);
    setOk('');
    setAvailable(false);
    clearTimeout(debounce.current);

    const localError = validateUsername(next);
    if (localError) {
      setChecking(false);
      if (touched) setError(localError);
      return;
    }

    setError('');
    setChecking(true);
    latest.current = next;
    debounce.current = setTimeout(async () => {
      const { available: free } = await api.checkUsername(next);
      if (latest.current !== next) return; // a newer keystroke won
      setChecking(false);
      if (free) {
        setAvailable(true);
        setOk(`@${next} is available`);
      } else {
        setAvailable(false);
        setError(`@${next} is already taken. Try another.`);
      }
    }, 480);
  }

  function next() {
    const err = validateUsername(value);
    if (err) {
      setTouched(true);
      setError(err);
      return;
    }
    if (!available) return;
    set({ username: value.trim(), usernameAvailable: true });
    go('name');
  }

  return (
    <Screen
      label="Create a username"
      rail={
        <BrandRail kicker="Getting ready">
          Pick a name
          <br />
          that <em>fits the vibe</em>.
        </BrandRail>
      }
    >
      <ScreenHeader />
      <Steps current={1} />
      <H1>Create a username that fits your vibe!</H1>

      <TextField
        id="username"
        label="Username"
        maxLength={20}
        autoComplete="off"
        spellCheck={false}
        value={value}
        error={error}
        counter={{ now: value.length, max: 20 }}
        affix={checking ? <Spinner size={18} /> : null}
        onChange={onChange}
        onBlur={() => {
          setTouched(true);
          const err = validateUsername(value);
          if (err) setError(err);
        }}
        onKeyDown={(e) => e.key === 'Enter' && available && next()}
      />
      <FieldOk>{ok}</FieldOk>
      <Help>All your Superlatives and Invites will come your way with this name, so make it unforgettable!</Help>

      <Actions>
        <Button onClick={next} disabled={!available}>
          Next
        </Button>
        <Button variant="ghost" onClick={() => goBackTo('email')}>
          Back
        </Button>
      </Actions>
    </Screen>
  );
}
