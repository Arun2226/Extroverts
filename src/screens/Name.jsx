import { useState } from 'react';
import { Actions, BrandRail, Button, H1, Screen, ScreenHeader, Steps, TextField } from '../components/Primitives.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { validateName } from '../lib/validators.js';

export function Name() {
  const { data, set, go, goBackTo } = useSignup();
  const [value, setValue] = useState(data.name);
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');

  const valid = !validateName(value);

  function next() {
    const err = validateName(value);
    if (err) {
      setTouched(true);
      setError(err);
      return;
    }
    set({ name: value.trim().replace(/\s+/g, ' ') });
    go('age');
  }

  return (
    <Screen
      label="Your name"
      rail={
        <BrandRail kicker="Getting ready">
          Name for the
          <br />
          <em>party check</em>.
        </BrandRail>
      }
    >
      <ScreenHeader />
      <Steps current={2} />
      <H1>"Name, please, for the party check!"</H1>

      <TextField
        id="name"
        label="Name"
        maxLength={40}
        autoComplete="name"
        value={value}
        error={error}
        counter={{ now: value.length, max: 40 }}
        onChange={(e) => {
          setValue(e.target.value);
          if (touched) setError(validateName(e.target.value));
        }}
        onBlur={() => {
          setTouched(true);
          setError(validateName(value));
        }}
        onKeyDown={(e) => e.key === 'Enter' && valid && next()}
        hint="This is the name shown as on members and requests. Cannot be changed later."
      />

      <Actions>
        <Button onClick={next} disabled={!valid}>
          Next
        </Button>
        <Button variant="ghost" onClick={() => goBackTo('username')}>
          Back
        </Button>
      </Actions>
    </Screen>
  );
}
