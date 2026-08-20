import { useState } from 'react';
import { Actions, BrandRail, Button, H1, Screen, ScreenHeader, Steps, TextField } from '../components/Primitives.jsx';
import { DobSheet } from '../sheets/DobSheet.jsx';
import { Calendar } from '../components/Icon.jsx';
import { useSignup } from '../context/SignupContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export function Age() {
  const { data, set, go, goBackTo } = useSignup();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  function confirm({ d, m, y, age }) {
    set({ dob: { d, m, y }, age });
    setError('');
    setOpen(false);
    toast.success('Age confirmed', `${age} years of partying experience.`);
  }

  return (
    <Screen
      label="Your age"
      rail={
        <BrandRail kicker="Getting ready">
          Years of
          <br />
          <em>practice</em>.
        </BrandRail>
      }
    >
      <ScreenHeader />
      <Steps current={3} />
      <H1>How many years have you been partying?</H1>

      <TextField
        id="age"
        label="Age"
        readOnly
        placeholder="Tap to pick your date of birth"
        value={data.age != null ? String(data.age) : ''}
        error={error}
        affix={<span className="text-white/55"><Calendar size={21} /></span>}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        hint="We need your age to verify you're eligible and help others know who they're connecting with."
      />

      <Actions>
        <Button
          onClick={() => (data.age == null ? setError('Please enter your date of birth.') : go('pronouns'))}
          disabled={data.age == null}
        >
          Next
        </Button>
        <Button variant="ghost" onClick={() => goBackTo('name')}>
          Back
        </Button>
      </Actions>

      <DobSheet open={open} onClose={() => setOpen(false)} initial={data.dob} onConfirm={confirm} />
    </Screen>
  );
}
