import { createContext, useCallback, useContext, useMemo, useReducer, useRef, useState } from 'react';

/**
 * Single source of truth for the wizard.
 *
 * Everything the user types lives here rather than in each screen, which is
 * what makes BACK non-destructive: unmounting a step never loses its value.
 */

export const WIZARD_STEPS = ['username', 'name', 'age', 'pronouns', 'invite'];

const initialState = {
  acceptedTerms: false,
  location: null,          // 'Bengaluru, KA' | null

  email: '',
  newsletter: false,
  emailVerified: false,
  verifiedEmail: '',

  username: '',
  usernameAvailable: false,
  name: '',
  dob: null,               // { d, m, y }
  age: null,
  pronouns: [],
  invite: '',
  hvts: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case 'set':
      return { ...state, ...action.payload };
    case 'reset':
      return initialState;
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

const SignupContext = createContext(null);

export function SignupProvider({ children }) {
  const [data, dispatch] = useReducer(reducer, initialState);
  const [screen, setScreen] = useState('splash');
  const historyRef = useRef([]);

  const set = useCallback((payload) => dispatch({ type: 'set', payload }), []);
  const reset = useCallback(() => {
    dispatch({ type: 'reset' });
    historyRef.current = [];
    setScreen('splash');
  }, []);

  /** Navigate forward, remembering where we came from. */
  const go = useCallback(
    (next) => {
      setScreen((cur) => {
        if (cur !== next) historyRef.current.push(cur);
        return next;
      });
      window.scrollTo(0, 0);
    },
    []
  );

  /** Navigate back without pushing onto the stack. */
  const back = useCallback((fallback = 'splash') => {
    setScreen(historyRef.current.pop() ?? fallback);
    window.scrollTo(0, 0);
  }, []);

  /** Jump to an explicit screen without recording history (used by BACK buttons). */
  const goBackTo = useCallback((target) => {
    setScreen(target);
    window.scrollTo(0, 0);
  }, []);

  const stepIndex = WIZARD_STEPS.indexOf(screen);

  const value = useMemo(
    () => ({ data, set, reset, screen, go, back, goBackTo, stepIndex }),
    [data, set, reset, screen, go, back, goBackTo, stepIndex]
  );

  return <SignupContext.Provider value={value}>{children}</SignupContext.Provider>;
}

export function useSignup() {
  const ctx = useContext(SignupContext);
  if (!ctx) throw new Error('useSignup must be used inside <SignupProvider>');
  return ctx;
}
