import { useEffect } from 'react';
import { SignupProvider, useSignup } from './context/SignupContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { Toaster } from './components/Toaster.jsx';

import { Splash } from './screens/Splash.jsx';
import { Terms } from './screens/Terms.jsx';
import { Location } from './screens/Location.jsx';
import { Feed } from './screens/Feed.jsx';
import { Email } from './screens/Email.jsx';
import { Otp } from './screens/Otp.jsx';
import { Username } from './screens/Username.jsx';
import { Name } from './screens/Name.jsx';
import { Age } from './screens/Age.jsx';
import { Pronouns } from './screens/Pronouns.jsx';
import { Invite } from './screens/Invite.jsx';
import { Success } from './screens/Success.jsx';

const SCREENS = {
  splash: Splash,
  terms: Terms,
  location: Location,
  feed: Feed,
  email: Email,
  otp: Otp,
  username: Username,
  name: Name,
  age: Age,
  pronouns: Pronouns,
  invite: Invite,
  success: Success,
};

function Router() {
  const { screen, back } = useSignup();
  const Screen = SCREENS[screen] ?? Splash;

  // keep the URL hash in step, and let the browser back button walk the wizard
  useEffect(() => {
    if (window.location.hash !== `#${screen}`) {
      window.history.replaceState({ screen }, '', `#${screen}`);
    }
    document.title = `Extroverts — ${screen}`;
  }, [screen]);

  useEffect(() => {
    const onPop = () => back();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [back]);

  return (
    <div>
      {/* key remounts the screen so its enter animation replays */}
      <Screen key={screen} />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <SignupProvider>
        <Router />
        <Toaster />
      </SignupProvider>
    </ToastProvider>
  );
}
